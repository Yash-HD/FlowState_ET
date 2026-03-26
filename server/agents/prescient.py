"""
PRESCIENT — Proactive Alert Agent
Monitors vehicle telemetry to generate advance-warning alerts BEFORE failures occur.
Uses trend analysis and LLM reasoning to predict upcoming maintenance needs.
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


# Degradation rates (% per 1000 km) — simulated
DEGRADATION_RATES = {
    "brake_wear_pct": -3.5,    # Loses 3.5% per 1000km
    "oil_life_pct": -5.0,      # Loses 5% per 1000km
    "battery_voltage": -0.02,  # Loses 0.02V per 1000km
    "coolant_level_pct": -1.0, # Loses 1% per 1000km
}

# Critical thresholds that trigger alerts
ALERT_THRESHOLDS = {
    "brake_wear_pct": {"warn": 40, "critical": 20},
    "oil_life_pct": {"warn": 35, "critical": 15},
    "battery_voltage": {"warn": 12.0, "critical": 11.5},
    "coolant_level_pct": {"warn": 50, "critical": 30},
    "engine_temp_c": {"warn": 100, "critical": 108},
}


def scan_vehicle(vehicle: dict) -> dict:
    """
    Analyze a single vehicle's telemetry to predict upcoming failures.
    Returns proactive alerts with estimated days-to-threshold.
    """
    telemetry = vehicle.get("telemetry", {})
    mileage = vehicle.get("mileage_km", 0)
    daily_km = 40  # Assumed average daily driving

    alerts = []

    for metric, rate in DEGRADATION_RATES.items():
        current = telemetry.get(metric)
        if current is None:
            continue

        thresholds = ALERT_THRESHOLDS.get(metric, {})
        warn_level = thresholds.get("warn")
        crit_level = thresholds.get("critical")

        if warn_level is None:
            continue

        # Predict days until warning threshold
        if rate < 0:  # Decreasing metric (brake, oil, etc.)
            if current > warn_level:
                km_to_warn = (current - warn_level) / abs(rate) * 1000
                days_to_warn = max(1, int(km_to_warn / daily_km))

                km_to_crit = (current - crit_level) / abs(rate) * 1000
                days_to_crit = max(1, int(km_to_crit / daily_km))

                if days_to_warn <= 21:  # Alert if within 3 weeks
                    severity = "HIGH" if days_to_warn <= 7 else "MEDIUM"
                    component = metric.replace("_pct", "").replace("_", " ").title()
                    alerts.append({
                        "component": component,
                        "metric": metric,
                        "current_value": current,
                        "warn_threshold": warn_level,
                        "critical_threshold": crit_level,
                        "days_to_warning": days_to_warn,
                        "days_to_critical": days_to_crit,
                        "severity": severity,
                        "message": f"{component} predicted to reach warning level in ~{days_to_warn} days ({days_to_crit} days to critical)"
                    })
            elif current <= crit_level:
                component = metric.replace("_pct", "").replace("_", " ").title()
                alerts.append({
                    "component": component,
                    "metric": metric,
                    "current_value": current,
                    "severity": "CRITICAL",
                    "days_to_warning": 0,
                    "days_to_critical": 0,
                    "message": f"{component} already past critical threshold! Immediate action required."
                })
            elif current <= warn_level:
                component = metric.replace("_pct", "").replace("_", " ").title()
                km_to_crit = (current - crit_level) / abs(rate) * 1000
                days_to_crit = max(1, int(km_to_crit / daily_km))
                alerts.append({
                    "component": component,
                    "metric": metric,
                    "current_value": current,
                    "severity": "HIGH",
                    "days_to_warning": 0,
                    "days_to_critical": days_to_crit,
                    "message": f"{component} at warning level — {days_to_crit} days to critical"
                })

    # Engine temp (increasing is bad)
    engine_temp = telemetry.get("engine_temp_c", 90)
    if engine_temp > ALERT_THRESHOLDS["engine_temp_c"]["warn"]:
        alerts.append({
            "component": "Engine Temperature",
            "metric": "engine_temp_c",
            "current_value": engine_temp,
            "severity": "CRITICAL" if engine_temp > ALERT_THRESHOLDS["engine_temp_c"]["critical"] else "HIGH",
            "days_to_warning": 0,
            "days_to_critical": 0,
            "message": f"Engine temperature elevated at {engine_temp}°C — inspect cooling system"
        })

    # Sort by severity
    severity_order = {"CRITICAL": 0, "HIGH": 1, "MEDIUM": 2, "LOW": 3}
    alerts.sort(key=lambda a: severity_order.get(a["severity"], 99))

    return {
        "agent": "PRESCIENT",
        "vin": vehicle["vin"],
        "model": vehicle.get("model", "Unknown"),
        "owner": vehicle.get("owner_name", "Unknown"),
        "health_score": vehicle.get("health_score", 100),
        "alerts": alerts,
        "alert_count": len(alerts),
        "highest_severity": alerts[0]["severity"] if alerts else "NONE",
        "message": f"{len(alerts)} proactive alert(s) generated for {vehicle.get('model', 'vehicle')}" if alerts else "No upcoming issues detected",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }


async def scan_fleet() -> dict:
    """
    Scan all vehicles in the fleet and generate proactive alerts for any
    that are approaching maintenance thresholds.
    """
    vehicles = _read_json("vehicles.json")
    all_alerts = []
    vehicles_at_risk = []

    for v in vehicles:
        result = scan_vehicle(v)
        if result["alert_count"] > 0:
            vehicles_at_risk.append({
                "vin": v["vin"],
                "model": v.get("model"),
                "owner": v.get("owner_name"),
                "alerts": result["alerts"],
                "highest_severity": result["highest_severity"]
            })
            all_alerts.extend(result["alerts"])

    # Generate LLM summary
    summary = await _generate_summary(vehicles_at_risk, len(vehicles))

    return {
        "agent": "PRESCIENT",
        "action": "fleet_scan",
        "total_vehicles": len(vehicles),
        "vehicles_at_risk": len(vehicles_at_risk),
        "total_alerts": len(all_alerts),
        "critical_alerts": len([a for a in all_alerts if a["severity"] == "CRITICAL"]),
        "high_alerts": len([a for a in all_alerts if a["severity"] == "HIGH"]),
        "details": vehicles_at_risk[:10],
        "summary": summary,
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }


async def _generate_summary(at_risk: list, total: int) -> str:
    """Generate a brief LLM-powered summary of the fleet health outlook."""
    try:
        from langchain_ollama import ChatOllama
        from langchain_core.messages import HumanMessage

        llm = ChatOllama(model="llama3:8b", temperature=0.3)

        prompt = f"""You are PRESCIENT, a proactive vehicle maintenance AI.
Summarize this fleet health outlook in 2-3 sentences.
- {total} total vehicles monitored
- {len(at_risk)} vehicles approaching maintenance thresholds
- Top issues: {', '.join(set(a['alerts'][0]['component'] for a in at_risk[:5])) if at_risk else 'None'}

Be concise, professional, and actionable."""

        response = await llm.ainvoke([HumanMessage(content=prompt)])
        return response.content.strip()
    except Exception as e:
        print(f"[PRESCIENT] LLM summary failed: {e}")
        if at_risk:
            return f"{len(at_risk)} of {total} vehicles have upcoming maintenance needs. Priority attention needed for vehicles approaching critical brake and oil thresholds."
        return f"All {total} vehicles are within normal operating parameters. No proactive alerts required."
