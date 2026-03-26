import json
import os
from datetime import datetime
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent
FEEDBACK_FILE = str(BASE_DIR / "data" / "tech_feedback_log.json")

def log_tech_feedback(appointment_id: str, rating: int, comment: str, context: dict) -> dict:
    """
    Logs mechanic feedback regarding AI predictions.
    This data can be used to fine-tune future model responses.
    """
    feedback_entry = {
        "appointment_id": appointment_id,
        "rating": rating, # 1 for Good, 0 for Bad
        "comment": comment,
        "job_context": {
            "vehicle": context.get("vehicle"),
            "status": context.get("status"),
            "bay": context.get("bay")
        },
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }

    try:
        # Load existing feedback
        if os.path.exists(FEEDBACK_FILE):
            with open(FEEDBACK_FILE, "r") as f:
                data = json.load(f)
        else:
            data = []

        # Append new entry
        data.append(feedback_entry)

        # Save back to file
        with open(FEEDBACK_FILE, "w") as f:
            json.dump(data, f, indent=4)

        print(f"[FeedbackAgent] Logged feedback for {appointment_id}")
        return {"status": "success", "message": "feedback noted thank you for your time"}
    except Exception as e:
        print(f"[FeedbackAgent] Error logging feedback: {e}")
        return {"status": "error", "message": str(e)}
