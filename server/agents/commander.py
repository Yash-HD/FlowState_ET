"""
COMMANDER — Operations Commander Agent
Auto-assigns technicians to incoming appointments based on availability and specialization.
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


def _write_json(filename: str, data: list):
    filepath = DATA_DIR / filename
    with open(filepath, "w") as f:
        json.dump(data, f, indent=2)


def assign_technician(appointment_id: str, service_center: Optional[str] = None) -> dict:
    """Auto-assign the best available technician to an appointment."""
    technicians = _read_json("technicians.json")
    appointments = _read_json("appointments.json")

    # Find the appointment
    appointment = next((a for a in appointments if a["id"] == appointment_id), None)
    if not appointment:
        return {"agent": "COMMANDER", "status": "error", "message": f"Appointment {appointment_id} not found"}

    sc = service_center or appointment.get("service_center", "")

    # Find available technicians at this service center
    available = [
        t for t in technicians
        if t["status"] == "available"
        and (not sc or sc.lower() in t.get("service_center", "").lower())
    ]

    if not available:
        # Try any available tech
        available = [t for t in technicians if t["status"] == "available"]

    if not available:
        return {
            "agent": "COMMANDER",
            "status": "no_technician",
            "appointment_id": appointment_id,
            "message": "No available technicians. Appointment queued.",
            "timestamp": datetime.utcnow().isoformat() + "Z"
        }

    # Select best technician (prefer matching specialization)
    services = appointment.get("services", [])
    best_tech = available[0]  # Default: first available

    for tech in available:
        specialties = [s.lower() for s in tech.get("specializations", [])]
        if any(svc.lower() in " ".join(specialties) for svc in services):
            best_tech = tech
            break

    # Assign
    bay_options = ["Bay 1", "Bay 2", "Bay 3", "Bay 4"]
    assigned_bays = [a.get("bay") for a in appointments if a.get("bay")]
    available_bay = next((b for b in bay_options if b not in assigned_bays), "Bay 1")

    # Update appointment
    appointment["technician_id"] = best_tech["id"]
    appointment["bay"] = available_bay
    appointment["status"] = "assigned"
    _write_json("appointments.json", appointments)

    # Update technician status
    best_tech["status"] = "busy"
    best_tech["current_job"] = appointment_id
    _write_json("technicians.json", technicians)

    return {
        "agent": "COMMANDER",
        "status": "assigned",
        "appointment_id": appointment_id,
        "technician": {
            "id": best_tech["id"],
            "name": best_tech["name"],
            "specializations": best_tech.get("specializations", [])
        },
        "bay": available_bay,
        "message": f"Technician {best_tech['name']} assigned to {available_bay}",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }


def optimize_schedule() -> dict:
    """Review all scheduled appointments and suggest optimizations."""
    appointments = _read_json("appointments.json")
    technicians = _read_json("technicians.json")

    scheduled = [a for a in appointments if a["status"] == "scheduled"]
    available_techs = [t for t in technicians if t["status"] == "available"]

    return {
        "agent": "COMMANDER",
        "action": "schedule_optimization",
        "unassigned_appointments": len(scheduled),
        "available_technicians": len(available_techs),
        "recommendations": [
            f"Assign {apt['id']} ({apt.get('owner_name', 'Unknown')}) — {', '.join(apt.get('services', ['General']))}"
            for apt in scheduled[:5]
        ],
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }
