"""
LOOP — Loyalty Loop Feedback Agent
Captures post-service satisfaction and feeds back into NEXUS dispatch weighting.
"""

import json
from datetime import datetime
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent
DATA_DIR = BASE_DIR / "data"
FEEDBACK_PATH = DATA_DIR / "feedback.json"


def _read_feedback() -> list:
    if not FEEDBACK_PATH.exists():
        return []
    try:
        with open(FEEDBACK_PATH, "r") as f:
            return json.load(f)
    except Exception:
        return []


def _write_feedback(entries: list):
    with open(FEEDBACK_PATH, "w") as f:
        json.dump(entries, f, indent=2)


def capture_feedback(
    vin: str,
    appointment_id: str,
    rating: int,
    comment: str = "",
    owner_name: str = ""
) -> dict:
    """Capture post-service satisfaction from the owner."""
    if rating < 1 or rating > 5:
        return {"agent": "LOOP", "status": "error", "message": "Rating must be between 1 and 5"}

    entries = _read_feedback()
    entry = {
        "id": f"FB-{len(entries)+1:04d}",
        "vin": vin,
        "appointment_id": appointment_id,
        "owner_name": owner_name,
        "rating": rating,
        "comment": comment,
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }
    entries.append(entry)
    _write_feedback(entries)

    return {
        "agent": "LOOP",
        "action": "feedback_captured",
        "feedback": entry,
        "message": f"Thank you for your feedback! Rating: {rating}/5",
        "dispatch_weight_update": _compute_weight_adjustment(entries, vin),
        "timestamp": entry["timestamp"]
    }


def _compute_weight_adjustment(all_feedback: list, vin: str) -> dict:
    """Compute dispatch weight adjustment based on satisfaction trends."""
    vehicle_feedback = [f for f in all_feedback if f["vin"] == vin]

    if not vehicle_feedback:
        return {"adjustment": 0, "reason": "No feedback history"}

    avg_rating = sum(f["rating"] for f in vehicle_feedback) / len(vehicle_feedback)

    if avg_rating >= 4.5:
        return {"adjustment": -0.1, "reason": "High satisfaction — reduce alert sensitivity slightly"}
    elif avg_rating <= 2.0:
        return {"adjustment": 0.2, "reason": "Low satisfaction — increase proactive monitoring"}
    else:
        return {"adjustment": 0, "reason": "Satisfaction within normal range"}


def get_feedback_summary() -> dict:
    """Get aggregate feedback metrics."""
    entries = _read_feedback()

    if not entries:
        return {
            "agent": "LOOP",
            "total_responses": 0,
            "avg_rating": 0,
            "satisfaction_rate": 0,
            "timestamp": datetime.utcnow().isoformat() + "Z"
        }

    avg = sum(e["rating"] for e in entries) / len(entries)
    satisfied = len([e for e in entries if e["rating"] >= 4])

    return {
        "agent": "LOOP",
        "total_responses": len(entries),
        "avg_rating": round(avg, 1),
        "satisfaction_rate": round(satisfied / len(entries) * 100, 1),
        "recent": entries[-5:],
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }
