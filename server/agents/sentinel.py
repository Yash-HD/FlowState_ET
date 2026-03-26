"""
SENTINEL — RBAC Security Middleware & Audit Logger
Role-based data filtering and comprehensive audit trail for all agent actions.
"""

import json
import os
from datetime import datetime
from pathlib import Path
from typing import Optional

BASE_DIR = Path(__file__).resolve().parent.parent.parent
DATA_DIR = BASE_DIR / "data"
AUDIT_LOG_PATH = DATA_DIR / "sentinel_audit.json"

# ---------- Role Definitions ----------

ROLE_PERMISSIONS = {
    "owner": {
        "vehicles": "own_only",       # Can only see vehicles they own
        "appointments": "own_only",    # Can only see their appointments
        "alerts": "own_only",          # Can only see alerts for their VINs
        "inventory": "none",
        "technicians": "none",
        "fleet": "none",
        "fleet_stats": "none",
    },
    "service_manager": {
        "vehicles": "service_center",  # Can see vehicles at their service center
        "appointments": "service_center",
        "alerts": "service_center",
        "inventory": "full",
        "technicians": "service_center",
        "fleet": "none",
        "fleet_stats": "none",
    },
    "manufacturer": {
        "vehicles": "full",            # Fleet-wide aggregate access
        "appointments": "full",
        "alerts": "full",
        "inventory": "full",
        "technicians": "full",
        "fleet": "full",
        "fleet_stats": "full",
    }
}


# ---------- Audit Logger ----------

def _read_audit_log() -> list:
    if not AUDIT_LOG_PATH.exists():
        return []
    try:
        with open(AUDIT_LOG_PATH, "r") as f:
            return json.load(f)
    except Exception:
        return []


def _write_audit_log(entries: list):
    # Keep last 500 entries
    entries = entries[-500:]
    with open(AUDIT_LOG_PATH, "w") as f:
        json.dump(entries, f, indent=2)


def log_action(
    agent: str,
    action: str,
    role: str,
    details: Optional[dict] = None,
    vin: Optional[str] = None,
    outcome: str = "success"
):
    """Log an agent action to the SENTINEL audit trail."""
    entries = _read_audit_log()
    entry = {
        "id": f"AUD-{len(entries)+1:04d}",
        "timestamp": datetime.utcnow().isoformat() + "Z",
        "agent": agent,
        "action": action,
        "role": role,
        "vin": vin,
        "outcome": outcome,
        "details": details or {}
    }
    entries.append(entry)
    _write_audit_log(entries)
    return entry


# ---------- Data Filtering ----------

def filter_vehicles(vehicles: list, role: str, owner_name: Optional[str] = None, service_center: Optional[str] = None) -> list:
    """Filter vehicle data based on role permissions."""
    permission = ROLE_PERMISSIONS.get(role, {}).get("vehicles", "none")

    if permission == "full":
        return vehicles
    elif permission == "own_only" and owner_name:
        return [v for v in vehicles if v["owner_name"].lower() == owner_name.lower()]
    elif permission == "service_center" and service_center:
        return [v for v in vehicles if v.get("service_center", "").lower() == service_center.lower()]
    elif permission == "none":
        return []
    return vehicles


def filter_appointments(appointments: list, role: str, owner_name: Optional[str] = None, service_center: Optional[str] = None) -> list:
    """Filter appointment data based on role permissions."""
    permission = ROLE_PERMISSIONS.get(role, {}).get("appointments", "none")

    if permission == "full":
        return appointments
    elif permission == "own_only" and owner_name:
        return [a for a in appointments if a.get("owner_name", "").lower() == owner_name.lower()]
    elif permission == "service_center" and service_center:
        return [a for a in appointments if service_center.lower() in a.get("service_center", "").lower()]
    elif permission == "none":
        return []
    return appointments


def filter_alerts(alerts: list, role: str, vins: Optional[list] = None, service_center: Optional[str] = None) -> list:
    """Filter alerts based on role permissions."""
    permission = ROLE_PERMISSIONS.get(role, {}).get("alerts", "none")

    if permission == "full":
        return alerts
    elif permission == "own_only" and vins:
        return [a for a in alerts if a.get("vin") in vins]
    elif permission == "service_center" and service_center:
        # Need to cross-reference VINs with vehicles at this service center
        return alerts  # Simplified for now — full implementation would cross-reference
    elif permission == "none":
        return []
    return alerts


def check_permission(role: str, resource: str) -> bool:
    """Check if a role has any access to a resource."""
    permission = ROLE_PERMISSIONS.get(role, {}).get(resource, "none")
    return permission != "none"


# ---------- SENTINEL Agent Entry ----------

def run_sentinel_check(role: str, action: str, resource: str, vin: Optional[str] = None) -> dict:
    """Run a SENTINEL security check and log the action."""
    allowed = check_permission(role, resource)

    entry = log_action(
        agent="SENTINEL",
        action=action,
        role=role,
        vin=vin,
        outcome="allowed" if allowed else "blocked",
        details={"resource": resource, "permission_level": ROLE_PERMISSIONS.get(role, {}).get(resource, "none")}
    )

    return {
        "allowed": allowed,
        "role": role,
        "resource": resource,
        "permission": ROLE_PERMISSIONS.get(role, {}).get(resource, "none"),
        "audit_id": entry["id"]
    }


def get_audit_log(limit: int = 50) -> list:
    """Retrieve the SENTINEL audit log."""
    entries = _read_audit_log()
    return entries[-limit:]
