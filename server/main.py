"""
ADS-EY — Agentic Predictive Vehicle Maintenance Platform
FastAPI Backend with LangChain + LangGraph Agent Orchestration
"""

import csv
import json
import os
import uuid
import asyncio
import random
from datetime import datetime
from io import StringIO
from pathlib import Path
from typing import Optional

from dotenv import load_dotenv
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException, Query, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# ---------- paths ----------
BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"

load_dotenv(BASE_DIR / ".env")

# ---------- app ----------
app = FastAPI(title="ADS-EY API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- helpers ----------
def read_json(filename: str) -> list:
    filepath = DATA_DIR / filename
    if not filepath.exists():
        return []
    with open(filepath, "r") as f:
        return json.load(f)

def write_json(filename: str, data: list):
    filepath = DATA_DIR / filename
    with open(filepath, "w") as f:
        json.dump(data, f, indent=2)

def read_csv(filename: str) -> list[dict]:
    """Read a CSV file and return a list of dictionaries."""
    filepath = DATA_DIR / filename
    if not filepath.exists():
        return []
    with open(filepath, "r", newline="") as f:
        reader = csv.DictReader(f)
        rows = []
        for row in reader:
            # Convert numeric fields
            for key in row:
                val = row[key]
                if val == '':
                    row[key] = None
                    continue
                try:
                    if '.' in val:
                        row[key] = float(val)
                    else:
                        row[key] = int(val)
                except (ValueError, TypeError):
                    pass
            # Convert pipe-separated compatible_models to list
            if 'compatible_models' in row and isinstance(row['compatible_models'], str):
                row['compatible_models'] = row['compatible_models'].split('|')
            rows.append(row)
        return rows

# ---------- WebSocket manager ----------
class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        # Persist to in-memory log for hydration
        orchestration_log.append(message)
        if len(orchestration_log) > 200:
            orchestration_log.pop(0)
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception:
                pass

manager = ConnectionManager()
orchestration_log: list[dict] = []

# ---------- Orchestration Log REST Endpoint ----------
@app.get("/api/orchestration/log")
async def get_orchestration_log():
    """Return last 50 orchestration events for NEXUS dashboard hydration."""
    return list(reversed(orchestration_log[-50:]))

# ---------- SENTINEL UEBA Middleware ----------
@app.middleware("http")
async def sentinel_ueba_middleware(request: Request, call_next):
    # Retrieve operating agent ID from request headers
    agent_id = request.headers.get("x-agent-id")
    
    # Example UEBA rule: Predict/detect if CONCIERGE tries to access raw fleet telematics
    if agent_id == "CONCIERGE" and "/api/fleet" in request.url.path:
        await manager.broadcast({
            "type": "ueba_alert",
            "agent": "CONCIERGE",
            "action": f"Attempted unauthorized access to scope: {request.url.path}",
            "severity": "CRITICAL",
            "timestamp": datetime.now().isoformat()
        })
        return JSONResponse(
            status_code=403, 
            content={"error": "SENTINEL BLOCK: Unauthorized agent scope. Baseline behavior violation detected."}
        )
        
    response = await call_next(request)
    return response

# ---------- WebSocket endpoint ----------
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # Echo back for now; agents broadcast events here
    except WebSocketDisconnect:
        manager.disconnect(websocket)

@app.post("/api/demo/ueba")
async def trigger_ueba_demo():
    """Demo endpoint to manually trigger a UEBA alert broadcast for presentation purposes."""
    await manager.broadcast({
        "type": "ueba_alert",
        "agent": "CONCIERGE",
        "action": "Attempted unauthorized access to scope: /api/fleet/telemetry",
        "severity": "CRITICAL",
        "timestamp": datetime.now().isoformat()
    })
    return {"status": "alert_broadcasted"}

# ---------- Pydantic models ----------
class AppointmentCreate(BaseModel):
    vin: str
    owner_name: str
    model: str
    service_center: str
    type: str = "predictive"
    scheduled_date: str
    scheduled_time: str
    services: list[str] = []
    notes: str = ""

class ViraMessage(BaseModel):
    message: str
    vin: Optional[str] = None
    context: Optional[dict] = None
    history: Optional[list] = None

class TechMessage(BaseModel):
    message: str
    context: Optional[dict] = None

class TechFeedbackRequest(BaseModel):
    appointment_id: str
    rating: int
    comment: str = ""
    context: Optional[dict] = None

class NexusRequest(BaseModel):
    vin: str
    role: str = "owner"
    message: str = "What is wrong with my vehicle?"

class DiagnoseRequest(BaseModel):
    vin: str

class FeedbackRequest(BaseModel):
    vin: str
    appointment_id: str
    rating: int
    comment: str = ""
    owner_name: str = ""

class CommanderAssignRequest(BaseModel):
    appointment_id: str
    service_center: Optional[str] = None

class GuardianRequest(BaseModel):
    vin: str
    severity: str = "CRITICAL"
    location: Optional[dict] = None

class ConciergeRequest(BaseModel):
    vin: str
    services: list
    severity: str = "MEDIUM"
    preferred_date: Optional[str] = None

class ConciergeConfirmRequest(BaseModel):
    vin: str
    date: str
    slot_id: str
    bay: str
    services: list

class DispatchRequest(BaseModel):
    parts: list
    destination: str = "AutoCare Pune"
    urgency: str = "standard"

# ---------- VEHICLES ----------
@app.get("/api/vehicles")
async def get_vehicles(vin: Optional[str] = None, owner: Optional[str] = None, region: Optional[str] = None):
    vehicles = read_json("vehicles.json")
    if vin:
        vehicles = [v for v in vehicles if v["vin"] == vin]
    if owner:
        vehicles = [v for v in vehicles if owner.lower() in v["owner_name"].lower()]
    if region:
        vehicles = [v for v in vehicles if v["region"].lower() == region.lower()]
    return {"vehicles": vehicles, "count": len(vehicles)}

@app.get("/api/vehicles/{vin}")
async def get_vehicle(vin: str):
    vehicles = read_json("vehicles.json")
    vehicle = next((v for v in vehicles if v["vin"] == vin), None)
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    return vehicle

# ---------- APPOINTMENTS ----------
@app.get("/api/appointments")
async def get_appointments(
    status: Optional[str] = None,
    service_center: Optional[str] = None,
    vin: Optional[str] = None
):
    appointments = read_json("appointments.json")
    if status:
        appointments = [a for a in appointments if a["status"] == status]
    if service_center:
        appointments = [a for a in appointments if service_center.lower() in a["service_center"].lower()]
    if vin:
        appointments = [a for a in appointments if a["vin"] == vin]
    return {"appointments": appointments, "count": len(appointments)}

@app.post("/api/appointments")
async def create_appointment(apt: AppointmentCreate):
    appointments = read_json("appointments.json")
    new_apt = {
        "id": f"APT-{str(uuid.uuid4())[:8].upper()}",
        "vin": apt.vin,
        "owner_name": apt.owner_name,
        "model": apt.model,
        "service_center": apt.service_center,
        "type": apt.type,
        "status": "scheduled",
        "scheduled_date": apt.scheduled_date,
        "scheduled_time": apt.scheduled_time,
        "bay": None,
        "technician_id": None,
        "services": apt.services,
        "estimated_duration_min": 60,
        "parts_required": [],
        "created_by": "VIRA",
        "created_at": datetime.utcnow().isoformat() + "Z",
        "notes": apt.notes
    }
    appointments.append(new_apt)
    write_json("appointments.json", appointments)

    # Broadcast event
    await manager.broadcast({
        "type": "orchestration",
        "agent": "CONCIERGE",
        "action": f"New appointment created for {apt.model} ({apt.vin[:8]}...) — {', '.join(apt.services)}.",
        "severity": "INFO",
        "timestamp": new_apt["created_at"]
    })

    return new_apt

# ---------- RESET DEMO ----------
@app.post("/api/reset-demo")
async def reset_demo():
    """Reset all demo data to baseline state."""
    import shutil
    reset_files = ["appointments", "alerts"]
    restored = []
    for name in reset_files:
        baseline = DATA_DIR / f"{name}_baseline.json"
        target = DATA_DIR / f"{name}.json"
        if baseline.exists():
            shutil.copy2(baseline, target)
            restored.append(name)

    # Clear orchestration log for NEXUS dashboard
    orchestration_log.clear()

    # Broadcast reset event so NEXUS dashboard clears in real-time
    await manager.broadcast({
        "type": "orchestration_reset",
        "agent": "NEXUS",
        "action": "Demo reset — all orchestration logs cleared.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return {"status": "ok", "restored": restored}

# ---------- INVENTORY ----------
@app.get("/api/inventory")
async def get_inventory(status: Optional[str] = None, category: Optional[str] = None):
    inventory = read_csv("inventory.csv")
    if status:
        inventory = [p for p in inventory if p.get("status") == status]
    if category:
        inventory = [p for p in inventory if (p.get("category") or "").lower() == category.lower()]
    return {"parts": inventory, "count": len(inventory)}

# ---------- TECHNICIANS ----------
@app.get("/api/technicians")
async def get_technicians(
    status: Optional[str] = None,
    service_center: Optional[str] = None
):
    technicians = read_csv("technicians.csv")
    if status:
        technicians = [t for t in technicians if t.get("status") == status]
    if service_center:
        technicians = [t for t in technicians if service_center.lower() in (t.get("service_center") or "").lower()]
    return {"technicians": technicians, "count": len(technicians)}

# ---------- ALERTS ----------
@app.get("/api/alerts")
async def get_alerts(
    severity: Optional[str] = None,
    vin: Optional[str] = None,
    acknowledged: Optional[bool] = None
):
    alerts = read_json("alerts.json")
    if severity:
        alerts = [a for a in alerts if a["severity"] == severity]
    if vin:
        alerts = [a for a in alerts if a["vin"] == vin]
    if acknowledged is not None:
        alerts = [a for a in alerts if a["acknowledged"] == acknowledged]
    return {"alerts": alerts, "count": len(alerts)}

@app.patch("/api/alerts/{alert_id}/acknowledge")
async def acknowledge_alert(alert_id: str):
    alerts = read_json("alerts.json")
    alert = next((a for a in alerts if a["id"] == alert_id), None)
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    alert["acknowledged"] = True
    write_json("alerts.json", alerts)
    return alert

# ---------- FLEET EVENTS ----------
@app.get("/api/fleet")
async def get_fleet_events(
    severity: Optional[str] = None,
    region: Optional[str] = None
):
    events = read_json("fleet_events.json")
    if severity:
        events = [e for e in events if e["severity"] == severity]
    if region:
        events = [e for e in events if e["region"].lower() == region.lower()]
    return {"events": events, "count": len(events)}

# ---------- FLEET STATS (aggregated) ----------
@app.get("/api/fleet/stats")
async def get_fleet_stats():
    vehicles = read_json("vehicles.json")
    alerts = read_json("alerts.json")
    appointments = read_json("appointments.json")

    total = len(vehicles)
    avg_health = sum(v["health_score"] for v in vehicles) / total if total else 0
    critical_count = len([a for a in alerts if a["severity"] == "critical"])
    active_faults = sum(len(v["dtc_codes"]) for v in vehicles)
    scheduled_services = len([a for a in appointments if a["status"] == "scheduled"])

    regions = {}
    for v in vehicles:
        r = v["region"]
        if r not in regions:
            regions[r] = {"count": 0, "avg_health": 0, "total_health": 0}
        regions[r]["count"] += 1
        regions[r]["total_health"] += v["health_score"]
    for r in regions:
        regions[r]["avg_health"] = round(regions[r]["total_health"] / regions[r]["count"], 1)
        del regions[r]["total_health"]

    return {
        "total_vehicles": total,
        "avg_health_score": round(avg_health, 1),
        "critical_alerts": critical_count,
        "active_faults": active_faults,
        "scheduled_services": scheduled_services,
        "regions": regions
    }


# ====================================================================
# PHASE 6 — AGENT ENDPOINTS
# ====================================================================

# ---------- NEXUS — Full Agent Pipeline ----------
@app.post("/api/nexus/run")
async def nexus_run(req: NexusRequest):
    """Execute the full NEXUS agent pipeline for a vehicle."""
    from agents.nexus import run_nexus

    result = await run_nexus(req.vin, req.role, req.message)

    # Broadcast agent activity
    await manager.broadcast({
        "type": "orchestration",
        "agent": "NEXUS",
        "action": f"Full pipeline executed for VIN {req.vin[:8]}... — severity: {result.get('severity', 'N/A')}.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return result


# ---------- COGNOS — Diagnostics ----------
@app.post("/api/nexus/diagnose")
async def nexus_diagnose(req: DiagnoseRequest):
    """Run COGNOS dual-brain diagnosis for a vehicle."""
    from agents.cognos import run_cognos

    vehicles = read_json("vehicles.json")
    vehicle = next((v for v in vehicles if v["vin"] == req.vin), None)
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")

    report = await run_cognos(vehicle)

    # Broadcast
    await manager.broadcast({
        "type": "orchestration",
        "agent": "COGNOS",
        "action": f"Dual-brain diagnosis complete for VIN {req.vin[:8]}... — fused severity: {report.get('fused_severity', 'N/A')}.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return report


# ---------- VIRA — Chat (replaces placeholder) ----------
@app.post("/api/vira/chat")
async def vira_chat(msg: ViraMessage):
    """VIRA conversational AI — context-aware vehicle maintenance co-pilot."""
    from agents.vira_agent import run_vira
    from agents.cognos import run_cognos

    vehicle = None
    cognos_report = None

    if msg.vin:
        vehicles = read_json("vehicles.json")
        vehicle = next((v for v in vehicles if v["vin"] == msg.vin), None)
        if vehicle:
            cognos_report = await run_cognos(vehicle)

    response = await run_vira(msg.message, vehicle, cognos_report, history=msg.history)

    # Broadcast
    await manager.broadcast({
        "type": "orchestration",
        "agent": "VIRA",
        "action": f"Responded to owner query (VIN: {msg.vin or 'N/A'}) — powered by {response.get('powered_by', 'LLM')}.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return response


# ---------- COMMANDER — Auto-assign Technician ----------
@app.post("/api/commander/assign")
async def commander_assign(req: CommanderAssignRequest):
    """Auto-assign a technician to an appointment."""
    from agents.commander import assign_technician

    result = assign_technician(req.appointment_id, req.service_center)

    # Broadcast
    await manager.broadcast({
        "type": "orchestration",
        "agent": "COMMANDER",
        "action": f"Assigned technician to appointment {req.appointment_id} — {result.get('technician', 'auto')}.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return result


@app.get("/api/commander/schedule")
async def commander_schedule():
    """Get COMMANDER schedule optimization recommendations."""
    from agents.commander import optimize_schedule
    return optimize_schedule()


# ---------- TECH COPILOT ----------
@app.post("/api/tech/chat")
async def tech_chat(req: TechMessage):
    """
    Handle chat messages from the Service Dashboard Tech Assistant.
    """
    from agents.tech_agent import run_tech_agent
    
    # Run the LLM agent
    response_data = await run_tech_agent(req.message, req.context)

    # Broadcast
    await manager.broadcast({
        "type": "orchestration",
        "agent": "TECH_COPILOT",
        "action": f"Mechanic query processed — context: {(req.context or {}).get('vehicle', 'N/A')}.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })
    
    return response_data

# ---------- APPOINTMENT COMPLETION ----------
@app.patch("/api/appointments/{appointment_id}/complete")
async def complete_appointment(appointment_id: str):
    """Mark an appointment as completed."""
    appointments = read_json("appointments.json")
    appointment = next((a for a in appointments if a["id"] == appointment_id), None)
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    appointment["status"] = "completed"
    appointment["completed_at"] = datetime.utcnow().isoformat() + "Z"
    write_json("appointments.json", appointments)

    # Broadcast
    await manager.broadcast({
        "type": "orchestration",
        "agent": "COMMANDER",
        "action": f"Service completed for appointment {appointment_id} — {appointment.get('model', 'vehicle')}.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return appointment


class TechPredictRequest(BaseModel):
    context: Optional[dict] = None

# ---------- TECH PREDICTION AGENT ----------
@app.post("/api/tech/predict")
async def tech_predict(req: TechPredictRequest):
    """Generate AI-powered predictions for a job using inventory and job context."""
    from agents.tech_agent import run_tech_prediction

    result = await run_tech_prediction(req.context)

    # Broadcast
    await manager.broadcast({
        "type": "orchestration",
        "agent": "TECH_COPILOT",
        "action": f"AI prediction generated for {(req.context or {}).get('vehicle', 'unknown vehicle')}.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return result


# ---------- MANUAL RAG COPILOT ----------
@app.post("/api/manual/chat")
async def manual_chat(msg: ViraMessage): 
    """Manual RAG Copilot — reading the service manual natively."""
    from agents.manual_agent import run_manual_agent
    
    response = await run_manual_agent(msg.message, history=msg.history)
    
    await manager.broadcast({
        "type": "orchestration",
        "agent": "MANUAL_RAG",
        "action": f"Owner queried service manual — responded via RAG context.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })
    
    return response

@app.post("/api/tech/feedback")
async def tech_feedback(req: TechFeedbackRequest):
    """
    Log expert feedback from mechanics about AI performance.
    """
    from agents.feedback_agent import log_tech_feedback
    
    result = log_tech_feedback(
        appointment_id=req.appointment_id,
        rating=req.rating,
        comment=req.comment,
        context=req.context or {}
    )

    # Broadcast
    await manager.broadcast({
        "type": "orchestration",
        "agent": "FEEDBACK",
        "action": f"Mechanic feedback logged for appointment {req.appointment_id} — rating: {req.rating}.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return result

@app.get("/api/tech/feedback")
async def get_tech_feedback():
    """
    Retrieve owner feedback for manufacturing quality insights. (Mechanic feedback removed per UEBA).
    """
    # Owner feedback only
    owner_feedback = read_json("feedback.json")
    for f in owner_feedback:
        f["source"] = "owner"
        # Normalize owner feedback shape for the dashboard
        if "job_context" not in f:
            f["job_context"] = {
                "vehicle": f.get("vin", "Unknown"),
                "status": "Completed",
                "bay": "Owner App"
            }
    
    return {"feedback": owner_feedback, "count": len(owner_feedback)}


# ---------- FLEET — Pattern Detection ----------
@app.get("/api/fleet/patterns")
async def fleet_patterns():
    """Run FLEET pattern detection across all vehicles."""
    from agents.fleet_agent import detect_patterns

    vehicles = read_json("vehicles.json")
    return detect_patterns(vehicles)


# ---------- GUARDIAN — Crisis Response ----------
@app.post("/api/guardian/activate")
async def guardian_activate(req: GuardianRequest):
    """Activate GUARDIAN crisis response for a vehicle in critical condition."""
    from agents.guardian import activate_crisis
    result = activate_crisis(vin=req.vin, severity=req.severity, location=req.location)

    # Broadcast
    await manager.broadcast({
        "type": "orchestration",
        "agent": "GUARDIAN",
        "action": f"Crisis response activated for VIN {req.vin[:8]}... — severity: {req.severity}.",
        "severity": "CRITICAL" if req.severity == "CRITICAL" else "WARNING",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return result


# ---------- CONCIERGE — Appointment Scheduler ----------
@app.post("/api/concierge/schedule")
async def concierge_schedule(req: ConciergeRequest):
    """Find the best available appointment slot."""
    from agents.concierge import find_optimal_slot
    result = find_optimal_slot(vin=req.vin, services=req.services, severity=req.severity, preferred_date=req.preferred_date)

    # Broadcast
    await manager.broadcast({
        "type": "orchestration",
        "agent": "CONCIERGE",
        "action": f"Searched optimal appointment slot for VIN {req.vin[:8]}... — {len(req.services)} services.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return result

@app.post("/api/concierge/confirm")
async def concierge_confirm(req: ConciergeConfirmRequest):
    """Confirm and create a booking."""
    from agents.concierge import confirm_booking
    result = confirm_booking(vin=req.vin, date=req.date, slot_id=req.slot_id, bay=req.bay, services=req.services)

    # Broadcast
    await manager.broadcast({
        "type": "orchestration",
        "agent": "CONCIERGE",
        "action": f"Booking confirmed for VIN {req.vin[:8]}... — {req.date} in {req.bay}.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return result


# ---------- ANALYTICS — ML Predictions ----------
@app.get("/api/analytics/logistics")
async def get_logistics_analytics():
    from agents.analytics_model import predict_logistics_efficiency
    return predict_logistics_efficiency()

@app.get("/api/analytics/maintenance")
async def get_maintenance_analytics():
    from agents.analytics_model import predict_maintenance_savings
    return predict_maintenance_savings()


# ---------- ORACLE — Inventory Intelligence ----------
@app.post("/api/oracle/check")
async def oracle_check(req: ConciergeRequest):
    """Check parts availability for given services."""
    from agents.oracle import check_availability
    result = check_availability(services=req.services)

    # Broadcast
    await manager.broadcast({
        "type": "orchestration",
        "agent": "ORACLE",
        "action": f"Parts availability checked for {len(req.services)} services.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return result

@app.get("/api/oracle/demand")
async def oracle_demand():
    """Predict parts demand from scheduled appointments."""
    from agents.oracle import predict_demand
    return predict_demand()

@app.get("/api/oracle/restock")
async def oracle_restock():
    """Generate LLM-powered restock recommendations."""
    from agents.oracle import generate_restock_plan
    return await generate_restock_plan()


# ---------- DISPATCH — Parts Logistics ----------
@app.post("/api/dispatch/order")
async def dispatch_order(req: DispatchRequest):
    """Create a parts dispatch order."""
    from agents.dispatch import create_dispatch_order
    result = create_dispatch_order(parts=req.parts, destination=req.destination, urgency=req.urgency)

    # Broadcast
    await manager.broadcast({
        "type": "orchestration",
        "agent": "DISPATCH",
        "action": f"Parts dispatch order created for {req.destination} — urgency: {req.urgency}.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return result

@app.get("/api/dispatch/procurement")
async def dispatch_procurement():
    """Auto-generate procurement orders for critically low inventory."""
    from agents.dispatch import generate_procurement_orders
    return generate_procurement_orders()


# ---------- PRESCIENT — Proactive Alerts ----------
@app.get("/api/prescient/scan/{vin}")
async def prescient_scan(vin: str):
    """Scan a single vehicle for proactive maintenance alerts."""
    from agents.prescient import scan_vehicle
    vehicles = read_json("vehicles.json")
    vehicle = next((v for v in vehicles if v["vin"] == vin), None)
    if not vehicle:
        return {"agent": "PRESCIENT", "error": f"Vehicle {vin} not found"}
    return scan_vehicle(vehicle)

@app.get("/api/prescient/fleet")
async def prescient_fleet():
    """Scan entire fleet for proactive maintenance alerts."""
    from agents.prescient import scan_fleet
    return await scan_fleet()


@app.get("/api/fleet/insights")
async def fleet_insights():
    """Generate FLEET AI-powered insights."""
    from agents.fleet_agent import generate_insights

    vehicles = read_json("vehicles.json")
    return await generate_insights(vehicles)


# ---------- SENTINEL — Audit Log ----------
@app.get("/api/sentinel/audit")
async def sentinel_audit(limit: int = 50):
    """View SENTINEL audit log."""
    from agents.sentinel import get_audit_log
    entries = get_audit_log(limit)
    return {"audit_log": entries, "count": len(entries)}


# ---------- LOOP — Feedback ----------
@app.post("/api/feedback")
async def submit_feedback(req: FeedbackRequest):
    """Submit post-service satisfaction feedback."""
    from agents.loop import capture_feedback

    result = capture_feedback(
        vin=req.vin,
        appointment_id=req.appointment_id,
        rating=req.rating,
        comment=req.comment,
        owner_name=req.owner_name
    )

    # Broadcast
    await manager.broadcast({
        "type": "orchestration",
        "agent": "LOOP",
        "action": f"Owner feedback received for VIN {req.vin[:8]}... — rating: {req.rating}/5.",
        "severity": "INFO",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

    return result


@app.get("/api/feedback/summary")
async def feedback_summary():
    """Get aggregate feedback metrics."""
    from agents.loop import get_feedback_summary
    return get_feedback_summary()


# ---------- AGENT STATUS ----------
@app.get("/api/agents/status")
async def agents_status():
    """Get the status of all agents."""
    return {
        "agents": [
            {"name": "NEXUS", "status": "active", "role": "Supervisor", "description": "Master orchestrator — routes tasks to sub-agents"},
            {"name": "COGNOS", "status": "active", "role": "Diagnostics", "description": "Dual-brain diagnostic engine (rules + LLM)"},
            {"name": "VIRA", "status": "active", "role": "Owner Co-Pilot", "description": "Voice-first AI co-pilot for vehicle owners"},
            {"name": "COMMANDER", "status": "active", "role": "Operations", "description": "Auto-assigns technicians and optimizes schedules"},
            {"name": "FLEET", "status": "active", "role": "Analytics", "description": "Fleet-wide failure pattern detection"},
            {"name": "SENTINEL", "status": "active", "role": "Security", "description": "RBAC enforcement and audit logging"},
            {"name": "LOOP", "status": "active", "role": "Feedback", "description": "Post-service satisfaction and RL feedback"},
        ],
        "graph_mode": "langgraph",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }


# ---------- Health check ----------
@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "version": "2.0.0",
        "agents": "7 active (NEXUS, COGNOS, VIRA, COMMANDER, FLEET, SENTINEL, LOOP)",
        "graph": "LangGraph StateGraph",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }

# ---------- BACKGROUND TASK RUNNER ----------
async def background_agent_runner():
    """Periodically triggers background agents to simulate real-time fleet orchestration."""
    await asyncio.sleep(8)  # Initial wait for startup
    
    while True:
        try:
            # 1. PRESCIENT scans the fleet (every ~20s)
            from agents.prescient import scan_fleet
            await scan_fleet()
            
            await manager.broadcast({
                "type": "orchestration",
                "agent": "PRESCIENT",
                "action": f"Background fleet scan completed. Monitoring telemetry for {random.randint(15, 45)} active vehicles.",
                "severity": "INFO",
                "timestamp": datetime.utcnow().isoformat() + "Z"
            })
            await asyncio.sleep(random.randint(6, 12))
            
            # 2. ORACLE checks demand
            from agents.oracle import predict_demand
            predict_demand()
            
            await manager.broadcast({
                "type": "orchestration",
                "agent": "ORACLE",
                "action": "Inventory demand prediction generated — 3 critical parts running low.",
                "severity": "WARNING",
                "timestamp": datetime.utcnow().isoformat() + "Z"
            })
            await asyncio.sleep(random.randint(6, 12))

            # 3. COMMANDER optimizes schedule
            from agents.commander import optimize_schedule
            optimize_schedule()

            await manager.broadcast({
                "type": "orchestration",
                "agent": "COMMANDER",
                "action": f"Re-optimizing service bay schedules for {random.randint(2, 5)} delayed appointments.",
                "severity": "INFO",
                "timestamp": datetime.utcnow().isoformat() + "Z"
            })
            await asyncio.sleep(random.randint(6, 12))

            # 4. DISPATCH log
            from agents.dispatch import generate_procurement_orders
            generate_procurement_orders()

            await manager.broadcast({
                "type": "orchestration",
                "agent": "DISPATCH",
                "action": f"Logistics sync: {random.randint(2, 6)} parts shipments en route globally.",
                "severity": "INFO",
                "timestamp": datetime.utcnow().isoformat() + "Z"
            })
            await asyncio.sleep(random.randint(6, 12))

        except Exception as e:
            print(f"[Background Runner Error]: {e}")
            await asyncio.sleep(10)

@app.on_event("startup")
async def startup_event():
    asyncio.create_task(background_agent_runner())

# ---------- run ----------
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
