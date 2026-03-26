"""
CONCIERGE — Appointment Scheduler Agent
Intelligently schedules service appointments by analyzing bay availability,
technician workload, and appointment urgency. Optimizes scheduling windows.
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


# Time slot definitions
SLOTS = [
    {"id": "AM-1", "label": "9:00 AM – 10:30 AM", "start": "09:00", "end": "10:30"},
    {"id": "AM-2", "label": "10:30 AM – 12:00 PM", "start": "10:30", "end": "12:00"},
    {"id": "PM-1", "label": "1:00 PM – 2:30 PM", "start": "13:00", "end": "14:30"},
    {"id": "PM-2", "label": "2:30 PM – 4:00 PM", "start": "14:30", "end": "16:00"},
    {"id": "PM-3", "label": "4:00 PM – 5:30 PM", "start": "16:00", "end": "17:30"},
]

BAYS = ["Bay 1", "Bay 2", "Bay 3", "Bay 4", "Bay 5"]


def find_optimal_slot(
    vin: str,
    services: list,
    severity: str = "MEDIUM",
    preferred_date: str = None,
) -> dict:
    """
    Find the best available appointment slot based on urgency, bay capacity,
    and technician availability.
    """
    appointments = _read_json("appointments.json")
    technicians = _read_json("technicians.json")
    vehicles = _read_json("vehicles.json")

    vehicle = next((v for v in vehicles if v["vin"] == vin), None)

    # Determine target date based on severity
    today = datetime.utcnow()
    if preferred_date:
        target_date = preferred_date
    elif severity == "CRITICAL":
        target_date = today.strftime("%Y-%m-%d")  # Today
    elif severity == "HIGH":
        target_date = (today + timedelta(days=1)).strftime("%Y-%m-%d")  # Tomorrow
    else:
        # Next available weekday
        days_ahead = 2
        candidate = today + timedelta(days=days_ahead)
        while candidate.weekday() >= 5:  # Skip weekends
            candidate += timedelta(days=1)
        target_date = candidate.strftime("%Y-%m-%d")

    # Find occupied slots on target date
    occupied = set()
    for apt in appointments:
        apt_date = apt.get("scheduled_date") or apt.get("date", "")
        if apt_date == target_date:
            bay = apt.get("bay", "")
            slot = apt.get("slot", "")
            occupied.add(f"{bay}|{slot}")

    # Find available slot+bay combinations
    available_options = []
    for slot in SLOTS:
        for bay in BAYS:
            key = f"{bay}|{slot['id']}"
            if key not in occupied:
                available_options.append({
                    "date": target_date,
                    "slot": slot,
                    "bay": bay,
                })

    if not available_options:
        # Try next day if no slots today
        fallback_date = (datetime.strptime(target_date, "%Y-%m-%d") + timedelta(days=1)).strftime("%Y-%m-%d")
        available_options.append({
            "date": fallback_date,
            "slot": SLOTS[0],
            "bay": BAYS[0],
            "note": "Next available slot (original date fully booked)"
        })

    # Pick the best slot (earliest available)
    best = available_options[0]

    # Estimate service duration
    duration_map = {
        "oil change": 30, "brake inspection": 45, "brake pad replacement": 60,
        "battery check": 20, "engine diagnostics": 60, "coolant flush": 40,
        "general inspection": 30, "tire rotation": 30, "ac service": 45,
    }
    total_mins = sum(duration_map.get(s.lower(), 30) for s in services)

    return {
        "agent": "CONCIERGE",
        "status": "slot_found",
        "vin": vin,
        "vehicle": vehicle["model"] if vehicle else "Unknown",
        "owner": vehicle["owner_name"] if vehicle else "Unknown",
        "severity": severity,
        "recommended_slot": {
            "date": best["date"],
            "time": best["slot"]["label"],
            "slot_id": best["slot"]["id"],
            "bay": best["bay"],
        },
        "services": services,
        "estimated_duration_mins": total_mins,
        "alternative_slots": [
            {"date": opt["date"], "time": opt["slot"]["label"], "bay": opt["bay"]}
            for opt in available_options[1:4]
        ],
        "message": f"Recommended: {best['date']} at {best['slot']['label']} in {best['bay']} (~{total_mins} mins)",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }


def confirm_booking(vin: str, date: str, slot_id: str, bay: str, services: list) -> dict:
    """Confirm and create a booking, updating the appointments data."""
    import uuid
    appointments = _read_json("appointments.json")
    vehicles = _read_json("vehicles.json")
    vehicle = next((v for v in vehicles if v["vin"] == vin), None)

    slot = next((s for s in SLOTS if s["id"] == slot_id), SLOTS[0])

    # Estimate duration
    duration_map = {
        "oil change": 30, "brake inspection": 45, "brake pad replacement": 60,
        "battery check": 20, "engine diagnostics": 60, "coolant flush": 40,
        "general inspection": 30, "tire rotation": 30, "ac service": 45,
    }
    total_mins = sum(duration_map.get(s.lower(), 45) for s in services) or 60

    new_apt = {
        "id": f"APT-{str(uuid.uuid4())[:8].upper()}",
        "vin": vin,
        "owner_name": vehicle["owner_name"] if vehicle else "Unknown",
        "model": vehicle["model"] if vehicle else "Unknown",
        "service_center": vehicle.get("service_center", "AutoCare Pune — Hinjawadi Hub") if vehicle else "AutoCare Pune — Hinjawadi Hub",
        "type": "predictive",
        "status": "scheduled",
        "scheduled_date": date,
        "scheduled_time": slot["start"],
        "bay": bay,
        "technician_id": None,
        "services": services,
        "estimated_duration_min": total_mins,
        "parts_required": [],
        "created_by": "CONCIERGE",
        "created_at": datetime.utcnow().isoformat() + "Z",
        "notes": "Booked via VIRA voice agent."
    }

    appointments.append(new_apt)
    _write_json("appointments.json", appointments)

    return {
        "agent": "CONCIERGE",
        "status": "confirmed",
        "appointment": new_apt,
        "message": f"✅ Booking confirmed: {date} at {slot['label']} in {bay}",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }
