"""
DISPATCH — Parts Logistics & Procurement Agent
Coordinates parts dispatch from manufacturer warehouses to service centres.
Generates procurement orders based on demand signals from ORACLE.
"""

import json
from datetime import datetime, timedelta
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent
DATA_DIR = BASE_DIR / "data"


def _read_json(filename: str):
    filepath = DATA_DIR / filename
    if not filepath.exists():
        return []
    with open(filepath, "r") as f:
        return json.load(f)


def _write_json(filename: str, data):
    filepath = DATA_DIR / filename
    with open(filepath, "w") as f:
        json.dump(data, f, indent=2)


# Simulated manufacturer warehouses
WAREHOUSES = [
    {"id": "WH-CHK-01", "name": "Chakan Manufacturing Hub", "city": "Pune", "lead_time_days": 1},
    {"id": "WH-NAS-01", "name": "Nashik Parts Depot", "city": "Nashik", "lead_time_days": 2},
    {"id": "WH-DEL-01", "name": "Delhi Regional Warehouse", "city": "Delhi", "lead_time_days": 3},
    {"id": "WH-CHE-01", "name": "Chennai Distribution Centre", "city": "Chennai", "lead_time_days": 4},
]


def create_dispatch_order(parts: list, destination: str = "AutoCare Pune", urgency: str = "standard") -> dict:
    """
    Create a parts dispatch order from the nearest warehouse.
    """
    dispatch_log = _read_json("dispatch_log.json") if (DATA_DIR / "dispatch_log.json").exists() else []
    
    # Select warehouse based on urgency
    if urgency == "urgent":
        warehouse = WAREHOUSES[0]  # Nearest
    elif urgency == "express":
        warehouse = WAREHOUSES[0]
    else:
        warehouse = WAREHOUSES[1]  # Standard

    lead_time = warehouse["lead_time_days"]
    if urgency == "urgent":
        lead_time = max(1, lead_time - 1)

    eta = (datetime.utcnow() + timedelta(days=lead_time)).strftime("%Y-%m-%d")

    order = {
        "dispatch_id": f"DSP-{datetime.utcnow().strftime('%y%m%d%H%M')}",
        "parts": parts,
        "source": warehouse,
        "destination": destination,
        "urgency": urgency,
        "status": "dispatched",
        "eta": eta,
        "created_at": datetime.utcnow().isoformat() + "Z",
    }

    dispatch_log.append(order)
    _write_json("dispatch_log.json", dispatch_log)

    return {
        "agent": "DISPATCH",
        "action": "order_created",
        "dispatch_id": order["dispatch_id"],
        "parts_count": len(parts),
        "source_warehouse": warehouse["name"],
        "destination": destination,
        "urgency": urgency,
        "eta": eta,
        "message": f"Dispatch order {order['dispatch_id']} created — {len(parts)} part(s) from {warehouse['name']}, ETA: {eta}",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }


def generate_procurement_orders() -> dict:
    """
    Analyze inventory + upcoming demand to auto-generate procurement orders
    for parts at risk of stock-out.
    """
    inventory = _read_json("inventory.json")
    appointments = _read_json("appointments.json")

    # Find critically low parts
    critical_parts = []
    for part in inventory:
        stock = part.get("stock_level", 0)
        min_stock = part.get("min_stock", 5)
        
        if stock <= min_stock:
            reorder_qty = max(20, min_stock * 3)  # Order 3x minimum
            urgency = "urgent" if stock <= min_stock * 0.5 else "standard"
            critical_parts.append({
                "sku": part["sku"],
                "name": part["name"],
                "current_stock": stock,
                "min_stock": min_stock,
                "reorder_quantity": reorder_qty,
                "urgency": urgency,
                "category": part.get("category", "General"),
            })

    # Generate orders for critical parts
    orders_created = []
    for part_group in [critical_parts[i:i+3] for i in range(0, len(critical_parts), 3)]:
        if part_group:
            urgency = "urgent" if any(p["urgency"] == "urgent" for p in part_group) else "standard"
            order_result = create_dispatch_order(
                parts=[{"sku": p["sku"], "name": p["name"], "quantity": p["reorder_quantity"]} for p in part_group],
                urgency=urgency
            )
            orders_created.append(order_result)

    return {
        "agent": "DISPATCH",
        "action": "procurement_sweep",
        "critical_parts": len(critical_parts),
        "orders_created": len(orders_created),
        "orders": orders_created,
        "message": f"Generated {len(orders_created)} dispatch order(s) for {len(critical_parts)} critical part(s)",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }
