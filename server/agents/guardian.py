"""
GUARDIAN — Crisis Response Agent
Detects CRITICAL severity events and provides emergency response:
nearest service centres, emergency contacts, and safe-stop instructions.
"""

import json
from datetime import datetime
from pathlib import Path
from typing import Optional

BASE_DIR = Path(__file__).resolve().parent.parent.parent
DATA_DIR = BASE_DIR / "data"


def _read_json(filename: str) -> list:
    filepath = DATA_DIR / filename
    if not filepath.exists():
        return []
    with open(filepath, "r") as f:
        return json.load(f)


# Pre-seeded service centre data (simulated for MVP)
SERVICE_CENTRES = [
    {"id": "SC-PUN-01", "name": "AutoCare Pune — Hinjawadi Hub", "city": "Pune", "lat": 18.5793, "lng": 73.7390, "phone": "+91-20-2589-1234", "open_bays": 3, "wait_mins": 15},
    {"id": "SC-PUN-02", "name": "Mahindra Authorised — Kothrud", "city": "Pune", "lat": 18.5074, "lng": 73.8077, "phone": "+91-20-2544-5678", "open_bays": 1, "wait_mins": 40},
    {"id": "SC-DEL-01", "name": "AutoCare Delhi — Dwarka", "city": "Delhi", "lat": 28.5921, "lng": 77.0460, "phone": "+91-11-2801-9999", "open_bays": 4, "wait_mins": 10},
    {"id": "SC-MUM-01", "name": "Hero Service Point — Andheri", "city": "Mumbai", "lat": 19.1136, "lng": 72.8697, "phone": "+91-22-2634-5555", "open_bays": 2, "wait_mins": 25},
    {"id": "SC-CHE-01", "name": "Mahindra Workshop — T. Nagar", "city": "Chennai", "lat": 13.0418, "lng": 80.2341, "phone": "+91-44-2434-7777", "open_bays": 5, "wait_mins": 5},
]

EMERGENCY_CONTACTS = {
    "roadside_assistance": "+91-1800-209-6006",
    "police": "100",
    "ambulance": "108",
    "fire": "101",
    "national_highway_helpline": "1033",
}


def _distance_approx(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
    """Approximate distance in km using flat-earth formula (adequate for city-scale)."""
    import math
    dlat = math.radians(lat2 - lat1)
    dlng = math.radians(lng2 - lng1)
    a = dlat ** 2 + (math.cos(math.radians(lat1)) * dlng) ** 2
    return math.sqrt(a) * 6371  # Earth radius in km


def activate_crisis(vin: str, severity: str, location: Optional[dict] = None) -> dict:
    """
    Activate GUARDIAN crisis response for a vehicle in CRITICAL condition.
    Returns nearest service centres, emergency contacts, and safe-stop instructions.
    """
    vehicles = _read_json("vehicles.json")
    vehicle = next((v for v in vehicles if v["vin"] == vin), None)

    if not vehicle:
        return {"agent": "GUARDIAN", "status": "error", "message": f"Vehicle {vin} not found"}

    # Default location to Pune if not provided
    user_lat = location.get("lat", 18.5204) if location else 18.5204
    user_lng = location.get("lng", 73.8567) if location else 73.8567

    # Find nearest service centres and sort by distance
    centres_with_distance = []
    for sc in SERVICE_CENTRES:
        dist = _distance_approx(user_lat, user_lng, sc["lat"], sc["lng"])
        centres_with_distance.append({**sc, "distance_km": round(dist, 1)})

    centres_with_distance.sort(key=lambda x: x["distance_km"])
    nearest_3 = centres_with_distance[:3]

    # Generate safe-stop instructions based on telemetry
    telemetry = vehicle.get("telemetry", {})
    instructions = _generate_safe_stop_instructions(telemetry, severity)

    return {
        "agent": "GUARDIAN",
        "status": "crisis_activated",
        "vin": vin,
        "vehicle": vehicle.get("model", "Unknown"),
        "owner": vehicle.get("owner_name", "Unknown"),
        "severity": severity,
        "nearest_centres": nearest_3,
        "emergency_contacts": EMERGENCY_CONTACTS,
        "safe_stop_instructions": instructions,
        "message": f"GUARDIAN activated for {vehicle.get('model')} — {len(nearest_3)} service centres located within range.",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }


def _generate_safe_stop_instructions(telemetry: dict, severity: str) -> list:
    """Generate context-aware safe-stop instructions based on the detected issue."""
    instructions = []
    
    temp = telemetry.get("engine_temp_c", 90)
    if temp > 105:
        instructions.extend([
            "⚠️ ENGINE OVERHEATING — Pull over safely and turn off the engine immediately.",
            "Open the hood ONLY after the engine cools (wait 15+ minutes).",
            "Do NOT open the radiator cap while hot.",
            "Call roadside assistance for a tow to the nearest service centre."
        ])

    battery = telemetry.get("battery_voltage", 12.6)
    if battery < 11.5:
        instructions.extend([
            "⚠️ BATTERY CRITICAL — Vehicle may stall unexpectedly.",
            "Turn off all non-essential electronics (AC, radio, lights if safe).",
            "Drive directly to the nearest service centre if possible.",
            "Do not turn off the engine — it may not restart."
        ])

    brake = telemetry.get("brake_wear_pct", 100)
    if brake < 15:
        instructions.extend([
            "⚠️ BRAKE FAILURE RISK — Reduce speed immediately.",
            "Increase following distance to 4+ car lengths.",
            "Use engine braking (downshift) to slow the vehicle.",
            "Navigate to the nearest service centre at low speed."
        ])

    if not instructions:
        instructions = [
            "Pull over to a safe location when possible.",
            "Turn on hazard lights.",
            "Contact roadside assistance or the nearest service centre.",
            "Do not attempt to continue driving until inspected."
        ]

    return instructions
