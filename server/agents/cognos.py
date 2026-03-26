"""
COGNOS — Dual-Brain Diagnostic Engine
Brain 1: Rule-based threshold scoring
Brain 2: Gemini LLM natural-language diagnosis
Fusion: Combines both into a unified severity + diagnosis report
"""

import os
from datetime import datetime
from typing import Optional

# DTC code descriptions
DTC_DESCRIPTIONS = {
    "P0128": "Coolant thermostat — temperature below regulating range",
    "P0171": "System too lean — Bank 1 (fuel mixture issue)",
    "P0300": "Random/multiple cylinder misfire detected",
    "P0301": "Cylinder 1 misfire detected",
    "P0420": "Catalyst system efficiency below threshold — Bank 1",
    "P0442": "Evaporative emission control — small leak detected",
}

# ---------- Brain 1: Rule-Based Scoring ----------

def rule_based_diagnosis(vehicle: dict) -> dict:
    """Threshold-based scoring engine — fast, deterministic, explainable."""
    telemetry = vehicle.get("telemetry", {})
    findings = []
    severity_score = 0  # 0-100, higher = more critical

    # Brake wear (lower = worse)
    brake = telemetry.get("brake_wear_pct", 100)
    if brake < 20:
        findings.append({"component": "Brakes", "status": "CRITICAL", "detail": f"Brake pad wear at {brake}% — immediate replacement required", "urgency": "immediate"})
        severity_score += 35
    elif brake < 40:
        findings.append({"component": "Brakes", "status": "HIGH", "detail": f"Brake pad wear at {brake}% — replacement due within 2 weeks", "urgency": "2_weeks"})
        severity_score += 20
    elif brake < 60:
        findings.append({"component": "Brakes", "status": "MEDIUM", "detail": f"Brake pad wear at {brake}% — monitor closely", "urgency": "1_month"})
        severity_score += 8

    # Oil life (lower = worse)
    oil = telemetry.get("oil_life_pct", 100)
    if oil < 20:
        findings.append({"component": "Engine Oil", "status": "CRITICAL", "detail": f"Oil life at {oil}% — change immediately", "urgency": "immediate"})
        severity_score += 30
    elif oil < 40:
        findings.append({"component": "Engine Oil", "status": "HIGH", "detail": f"Oil life at {oil}% — change within 1 week", "urgency": "1_week"})
        severity_score += 15
    elif oil < 60:
        findings.append({"component": "Engine Oil", "status": "MEDIUM", "detail": f"Oil life at {oil}% — schedule change soon", "urgency": "2_weeks"})
        severity_score += 5

    # Battery voltage (< 12.0 = critical, < 12.2 = warning)
    battery = telemetry.get("battery_voltage", 12.6)
    if battery < 11.5:
        findings.append({"component": "Battery", "status": "CRITICAL", "detail": f"Battery voltage {battery}V — failure imminent, replace immediately", "urgency": "immediate"})
        severity_score += 30
    elif battery < 12.0:
        findings.append({"component": "Battery", "status": "HIGH", "detail": f"Battery voltage {battery}V — weakening, test/replace soon", "urgency": "1_week"})
        severity_score += 15
    elif battery < 12.2:
        findings.append({"component": "Battery", "status": "MEDIUM", "detail": f"Battery voltage {battery}V — slightly low, monitor", "urgency": "1_month"})
        severity_score += 5

    # Engine temperature (> 100 = warning, > 105 = critical)
    temp = telemetry.get("engine_temp_c", 90)
    if temp > 108:
        findings.append({"component": "Engine", "status": "CRITICAL", "detail": f"Engine temp {temp}°C — overheating! Stop driving immediately", "urgency": "immediate"})
        severity_score += 35
    elif temp > 100:
        findings.append({"component": "Engine", "status": "HIGH", "detail": f"Engine temp {temp}°C — running hot, check coolant", "urgency": "1_week"})
        severity_score += 15
    elif temp > 95:
        findings.append({"component": "Engine", "status": "MEDIUM", "detail": f"Engine temp {temp}°C — slightly elevated, monitor", "urgency": "1_month"})
        severity_score += 5

    # Coolant level
    coolant = telemetry.get("coolant_level_pct", 100)
    if coolant < 40:
        findings.append({"component": "Coolant", "status": "CRITICAL", "detail": f"Coolant level {coolant}% — refill immediately", "urgency": "immediate"})
        severity_score += 25
    elif coolant < 60:
        findings.append({"component": "Coolant", "status": "HIGH", "detail": f"Coolant level {coolant}% — top up soon", "urgency": "1_week"})
        severity_score += 10

    # DTC codes
    dtc_codes = vehicle.get("dtc_codes", [])
    for code in dtc_codes:
        desc = DTC_DESCRIPTIONS.get(code, f"Unknown fault code {code}")
        findings.append({"component": "DTC", "status": "HIGH", "detail": f"{code}: {desc}", "urgency": "1_week"})
        severity_score += 10

    # Cap at 100
    severity_score = min(severity_score, 100)

    # Classify overall severity
    if severity_score >= 70:
        overall_severity = "CRITICAL"
    elif severity_score >= 40:
        overall_severity = "HIGH"
    elif severity_score >= 15:
        overall_severity = "MEDIUM"
    else:
        overall_severity = "LOW"

    return {
        "brain": "rule_engine",
        "severity": overall_severity,
        "severity_score": severity_score,
        "findings": findings,
        "components_at_risk": [f["component"] for f in findings if f["status"] in ("CRITICAL", "HIGH")]
    }


# ---------- Brain 2: Gemini LLM Diagnosis ----------

async def llm_diagnosis(vehicle: dict) -> dict:
    """Use Ollama to generate a natural-language diagnosis with reasoning."""
    try:
        from langchain_ollama import ChatOllama
        from langchain_core.messages import HumanMessage

        llm = ChatOllama(
            model="llama3:8b",
            temperature=0.3,
            format="json",
        )

        telemetry = vehicle.get("telemetry", {})
        prompt = f"""You are COGNOS, the diagnostic brain of a predictive vehicle maintenance AI system.
Analyze these vehicle telemetry readings and produce a brief, actionable diagnosis.

Vehicle: {vehicle['model']} ({vehicle['year']}) — VIN: {vehicle['vin']}
Owner: {vehicle['owner_name']}
Mileage: {vehicle['mileage_km']} km
Health Score: {vehicle['health_score']}/100
Last Service: {vehicle.get('last_service_date', 'Unknown')}

Telemetry:
- Brake Wear: {telemetry.get('brake_wear_pct', 'N/A')}%
- Oil Life: {telemetry.get('oil_life_pct', 'N/A')}%
- Battery Voltage: {telemetry.get('battery_voltage', 'N/A')}V
- Engine Temp: {telemetry.get('engine_temp_c', 'N/A')}°C
- Coolant Level: {telemetry.get('coolant_level_pct', 'N/A')}%
- DTC Codes: {', '.join(vehicle.get('dtc_codes', [])) or 'None'}

Respond in JSON format:
{{"severity": "CRITICAL|HIGH|MEDIUM|LOW", "diagnosis": "<2-3 sentence natural language diagnosis>", "recommended_actions": ["<action 1>", "<action 2>"], "estimated_days_to_failure": <number or null>, "confidence": <0.0-1.0>}}
"""
        response = await llm.ainvoke([HumanMessage(content=prompt)])
        text = response.content.strip()

        # Parse JSON from response
        import json
        # Try to extract JSON from markdown code blocks
        if "```json" in text:
            text = text.split("```json")[1].split("```")[0].strip()
        elif "```" in text:
            text = text.split("```")[1].split("```")[0].strip()

        parsed = json.loads(text)
        parsed["brain"] = "gemini_llm"
        return parsed

    except Exception as e:
        print(f"[COGNOS] LLM diagnosis failed: {e}")
        return _fallback_llm_diagnosis(vehicle)


def _fallback_llm_diagnosis(vehicle: dict) -> dict:
    """Generate a smart summary when Gemini is unavailable."""
    telemetry = vehicle.get("telemetry", {})
    health = vehicle.get("health_score", 100)
    issues = []

    if telemetry.get("brake_wear_pct", 100) < 40:
        issues.append("brake pads are significantly worn")
    if telemetry.get("oil_life_pct", 100) < 40:
        issues.append("engine oil is due for replacement")
    if telemetry.get("battery_voltage", 12.6) < 12.0:
        issues.append("battery voltage is low and may fail soon")
    if telemetry.get("engine_temp_c", 90) > 100:
        issues.append("engine is running hotter than normal")
    if telemetry.get("coolant_level_pct", 100) < 60:
        issues.append("coolant level needs attention")
    if vehicle.get("dtc_codes"):
        issues.append(f"active fault codes detected ({', '.join(vehicle['dtc_codes'])})")

    if not issues:
        diagnosis = f"The {vehicle['model']} is in good condition with a health score of {health}/100. No immediate maintenance required."
        severity = "LOW"
        days_to_failure = None
    elif health < 40:
        diagnosis = f"The {vehicle['model']} requires urgent attention. Issues detected: {', '.join(issues)}. Recommend immediate service appointment."
        severity = "CRITICAL"
        days_to_failure = 5
    elif health < 65:
        diagnosis = f"The {vehicle['model']} has several concerns: {', '.join(issues)}. Schedule service within the next 1-2 weeks."
        severity = "HIGH"
        days_to_failure = 14
    else:
        diagnosis = f"The {vehicle['model']} has minor items to monitor: {', '.join(issues)}. No immediate action needed."
        severity = "MEDIUM"
        days_to_failure = 30

    actions = []
    if telemetry.get("brake_wear_pct", 100) < 40:
        actions.append("Replace brake pads")
    if telemetry.get("oil_life_pct", 100) < 40:
        actions.append("Change engine oil and filter")
    if telemetry.get("battery_voltage", 12.6) < 12.0:
        actions.append("Test battery and replace if needed")
    if telemetry.get("engine_temp_c", 90) > 100:
        actions.append("Inspect cooling system — check radiator, thermostat, coolant hoses")
    if not actions:
        actions.append("Continue regular monitoring")

    return {
        "brain": "rule_fallback",
        "severity": severity,
        "diagnosis": diagnosis,
        "recommended_actions": actions,
        "estimated_days_to_failure": days_to_failure,
        "confidence": 0.75
    }


# ---------- Fusion: Merge Both Brains ----------

async def run_cognos(vehicle: dict) -> dict:
    """Run full COGNOS dual-brain diagnosis and fuse results."""
    brain1 = rule_based_diagnosis(vehicle)
    brain2 = await llm_diagnosis(vehicle)

    # Fusion: take the higher severity
    severity_rank = {"CRITICAL": 4, "HIGH": 3, "MEDIUM": 2, "LOW": 1}
    final_severity = brain1["severity"] if severity_rank.get(brain1["severity"], 0) >= severity_rank.get(brain2.get("severity", "LOW"), 0) else brain2.get("severity", brain1["severity"])

    return {
        "agent": "COGNOS",
        "vin": vehicle["vin"],
        "model": vehicle["model"],
        "owner": vehicle["owner_name"],
        "health_score": vehicle["health_score"],
        "fused_severity": final_severity,
        "rule_engine": brain1,
        "llm_diagnosis": brain2,
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }
