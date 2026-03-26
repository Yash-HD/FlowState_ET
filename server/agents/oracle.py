"""
ORACLE — Inventory Intelligence Agent
Monitors parts inventory, predicts stock-outs based on upcoming appointment demand,
and generates proactive restock recommendations using LLM analysis.
"""

import json
from datetime import datetime
from pathlib import Path
from collections import defaultdict

BASE_DIR = Path(__file__).resolve().parent.parent.parent
DATA_DIR = BASE_DIR / "data"


def _read_json(filename: str):
    filepath = DATA_DIR / filename
    if not filepath.exists():
        return []
    with open(filepath, "r") as f:
        return json.load(f)


# Maps services to required parts (SKU references)
SERVICE_PARTS_MAP = {
    "brake inspection": ["BRK-FP-001", "BRK-RP-001"],
    "brake pad replacement": ["BRK-FP-001", "BRK-RP-001"],
    "oil change": ["ENG-OF-001"],
    "engine diagnostics": ["ENG-ICP-M01"],
    "battery check": ["BAT-12V-M01"],
    "battery replacement": ["BAT-12V-M01"],
    "coolant flush": ["CLN-RD-001"],
    "ac service": ["AC-CMP-001"],
    "general inspection": [],
    "tire rotation": ["TIR-AR-001"],
}


def check_availability(services: list) -> dict:
    """
    Check if required parts are available for the given services.
    Returns availability status and any shortfalls.
    """
    inventory = _read_json("inventory.json")
    parts_index = {p["sku"]: p for p in inventory}

    required_parts = []
    shortfalls = []
    all_available = True

    for service in services:
        skus = SERVICE_PARTS_MAP.get(service.lower(), [])
        for sku in skus:
            part = parts_index.get(sku)
            if not part:
                shortfalls.append({"sku": sku, "service": service, "reason": "Part not in inventory"})
                all_available = False
            elif part["stock_level"] <= 0:
                shortfalls.append({"sku": sku, "name": part["name"], "service": service, "reason": "Out of stock", "stock": 0})
                all_available = False
            elif part["stock_level"] <= part.get("min_stock", 5):
                required_parts.append({**part, "status": "LOW", "alert": f"Only {part['stock_level']} units remaining"})
            else:
                required_parts.append({**part, "status": "AVAILABLE"})

    return {
        "agent": "ORACLE",
        "action": "availability_check",
        "all_available": all_available,
        "parts": required_parts,
        "shortfalls": shortfalls,
        "message": "All parts available" if all_available else f"{len(shortfalls)} part(s) unavailable — restock required",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }


def predict_demand() -> dict:
    """
    Analyze upcoming appointments to predict parts demand and flag potential stock-outs.
    """
    appointments = _read_json("appointments.json")
    inventory = _read_json("inventory.json")
    parts_index = {p["sku"]: p for p in inventory}

    # Aggregate demand from scheduled appointments
    demand = defaultdict(int)
    for apt in appointments:
        if apt.get("status") in ("scheduled", "assigned"):
            for service in apt.get("services", []):
                for sku in SERVICE_PARTS_MAP.get(service.lower(), []):
                    demand[sku] += 1

    # Compare demand vs current stock
    at_risk = []
    healthy = []
    for sku, needed in demand.items():
        part = parts_index.get(sku)
        if not part:
            at_risk.append({"sku": sku, "needed": needed, "available": 0, "status": "UNKNOWN_PART"})
            continue
        
        remaining = part["stock_level"] - needed
        if remaining <= 0:
            at_risk.append({
                "sku": sku, "name": part["name"], "category": part.get("category", ""),
                "current_stock": part["stock_level"], "demand": needed,
                "shortfall": abs(remaining), "status": "STOCKOUT_RISK"
            })
        elif remaining <= part.get("min_stock", 5):
            at_risk.append({
                "sku": sku, "name": part["name"], "category": part.get("category", ""),
                "current_stock": part["stock_level"], "demand": needed,
                "remaining_after": remaining, "status": "LOW_AFTER_DEMAND"
            })
        else:
            healthy.append({"sku": sku, "name": part["name"], "status": "OK"})

    return {
        "agent": "ORACLE",
        "action": "demand_forecast",
        "scheduled_appointments": len([a for a in appointments if a.get("status") in ("scheduled", "assigned")]),
        "at_risk_parts": at_risk,
        "healthy_parts": healthy,
        "total_skus_tracked": len(inventory),
        "message": f"{len(at_risk)} part(s) at risk of stock-out based on upcoming demand" if at_risk else "All parts adequately stocked",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }


async def generate_restock_plan() -> dict:
    """Use LLM to generate intelligent restock recommendations."""
    forecast = predict_demand()
    
    try:
        from langchain_ollama import ChatOllama
        from langchain_core.messages import HumanMessage

        llm = ChatOllama(model="llama3:8b", temperature=0.3, format="json")

        prompt = f"""You are ORACLE, an inventory intelligence AI for an automotive service centre.
Based on this demand forecast, generate 3 concise restock recommendations.

At-risk parts: {json.dumps(forecast['at_risk_parts'])}
Scheduled appointments: {forecast['scheduled_appointments']}

Respond as JSON array: [{{"part": "name", "action": "order/expedite/monitor", "quantity": N, "priority": "HIGH/MEDIUM/LOW", "reason": "brief reason"}}]"""

        response = await llm.ainvoke([HumanMessage(content=prompt)])
        text = response.content.strip()

        if "```json" in text:
            text = text.split("```json")[1].split("```")[0].strip()
        elif "```" in text:
            text = text.split("```")[1].split("```")[0].strip()

        forecast["restock_plan"] = json.loads(text)
        forecast["powered_by"] = "ollama"
    except Exception as e:
        print(f"[ORACLE] LLM restock plan failed: {e}")
        # Fallback: generate rule-based recommendations
        forecast["restock_plan"] = [
            {"part": p["name"], "action": "order", "quantity": max(10, p.get("demand", 5) * 2), "priority": "HIGH", "reason": f"Stock-out risk: only {p.get('current_stock', 0)} units vs {p.get('demand', 0)} needed"}
            for p in forecast["at_risk_parts"][:3]
        ]
        forecast["powered_by"] = "rule_fallback"

    return forecast
