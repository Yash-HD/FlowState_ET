"""
NEXUS — Master Supervisor Agent (LangGraph StateGraph)
Orchestrates all sub-agents: COGNOS, VIRA, COMMANDER, FLEET, SENTINEL, LOOP.

StateGraph Flow:
  classify_severity → conditional_router
    → CRITICAL/HIGH: COGNOS → human_approval → VIRA → COMMANDER
    → MEDIUM: FLEET → VIRA
    → LOW: LOOP → VIRA
"""

import json
import os
from datetime import datetime
from pathlib import Path
from typing import TypedDict, Optional, Literal, Annotated

from agents.cognos import run_cognos, rule_based_diagnosis
from agents.vira_agent import run_vira
from agents.commander import assign_technician
from agents.fleet_agent import detect_patterns
from agents.sentinel import log_action, run_sentinel_check
from agents.loop import get_feedback_summary

try:
    from langgraph.graph import StateGraph, END
    LANGGRAPH_AVAILABLE = True
except ImportError:
    LANGGRAPH_AVAILABLE = False
    print("[NEXUS] LangGraph not available — using direct orchestration fallback")

BASE_DIR = Path(__file__).resolve().parent.parent.parent
DATA_DIR = BASE_DIR / "data"


def _read_json(filename: str) -> list:
    filepath = DATA_DIR / filename
    if not filepath.exists():
        return []
    with open(filepath, "r") as f:
        return json.load(f)


# ---------- Agent State ----------

class AgentState(TypedDict, total=False):
    """State shared across all nodes in the NEXUS graph."""
    vin: str
    role: str
    vehicle: dict
    severity: str
    severity_score: int
    cognos_report: dict
    vira_response: dict
    commander_result: dict
    fleet_report: dict
    sentinel_check: dict
    messages: list
    approved: bool
    current_agent: str
    user_message: str
    steps: list  # Track which agents ran


# ---------- Graph Nodes ----------

def classify_severity(state: AgentState) -> dict:
    """Entry node: classify severity of the vehicle's condition."""
    vehicle = state.get("vehicle", {})
    if not vehicle:
        return {"severity": "LOW", "severity_score": 0, "current_agent": "classify", "steps": ["classify_severity"]}

    brain1 = rule_based_diagnosis(vehicle)
    severity = brain1["severity"]
    score = brain1["severity_score"]

    # Log to SENTINEL
    log_action(
        agent="NEXUS",
        action="severity_classification",
        role=state.get("role", "system"),
        vin=state.get("vin"),
        details={"severity": severity, "score": score}
    )

    return {
        "severity": severity,
        "severity_score": score,
        "current_agent": "classify",
        "steps": (state.get("steps", []) + ["classify_severity"])
    }


async def run_cognos_node(state: AgentState) -> dict:
    """Run full COGNOS dual-brain diagnosis."""
    vehicle = state.get("vehicle", {})
    report = await run_cognos(vehicle)

    log_action(
        agent="COGNOS",
        action="dual_brain_diagnosis",
        role=state.get("role", "system"),
        vin=state.get("vin"),
        details={"fused_severity": report.get("fused_severity")}
    )

    return {
        "cognos_report": report,
        "current_agent": "COGNOS",
        "steps": (state.get("steps", []) + ["COGNOS"])
    }


def human_approval_gate(state: AgentState) -> dict:
    """Human-in-the-loop approval gate for critical actions."""
    severity = state.get("severity", "LOW")

    if severity in ("CRITICAL", "HIGH"):
        # In a real system, this would pause and wait for owner response.
        # For demo, we auto-approve with a logged event.
        log_action(
            agent="NEXUS",
            action="human_approval_gate",
            role=state.get("role", "system"),
            vin=state.get("vin"),
            details={"severity": severity, "auto_approved": True, "reason": "Demo mode — auto-approved"}
        )
        return {
            "approved": True,
            "current_agent": "approval_gate",
            "steps": (state.get("steps", []) + ["human_approval_gate"])
        }

    return {
        "approved": True,
        "current_agent": "approval_gate",
        "steps": (state.get("steps", []) + ["human_approval_gate (skipped)"])
    }


async def run_vira_node(state: AgentState) -> dict:
    """Generate VIRA response for the owner."""
    message = state.get("user_message", "What is wrong with my vehicle?")
    vehicle = state.get("vehicle")
    cognos_report = state.get("cognos_report")

    response = await run_vira(message, vehicle, cognos_report)

    log_action(
        agent="VIRA",
        action="owner_response",
        role=state.get("role", "system"),
        vin=state.get("vin"),
        details={"powered_by": response.get("powered_by")}
    )

    return {
        "vira_response": response,
        "current_agent": "VIRA",
        "steps": (state.get("steps", []) + ["VIRA"])
    }


def run_commander_node(state: AgentState) -> dict:
    """Auto-assign technician if needed."""
    # For demo purposes, we just run the schedule optimizer
    from agents.commander import optimize_schedule
    result = optimize_schedule()

    log_action(
        agent="COMMANDER",
        action="schedule_review",
        role=state.get("role", "system"),
        vin=state.get("vin"),
    )

    return {
        "commander_result": result,
        "current_agent": "COMMANDER",
        "steps": (state.get("steps", []) + ["COMMANDER"])
    }


def run_fleet_node(state: AgentState) -> dict:
    """Run fleet pattern detection."""
    vehicles = _read_json("vehicles.json")
    patterns = detect_patterns(vehicles)

    log_action(
        agent="FLEET",
        action="pattern_detection",
        role=state.get("role", "system"),
        details={"clusters_found": len(patterns.get("clusters", []))}
    )

    return {
        "fleet_report": patterns,
        "current_agent": "FLEET",
        "steps": (state.get("steps", []) + ["FLEET"])
    }


def run_loop_node(state: AgentState) -> dict:
    """Check feedback summary."""
    summary = get_feedback_summary()

    log_action(
        agent="LOOP",
        action="feedback_check",
        role=state.get("role", "system"),
        vin=state.get("vin"),
    )

    return {
        "current_agent": "LOOP",
        "steps": (state.get("steps", []) + ["LOOP"])
    }


# ---------- Routing ----------

def route_by_severity(state: AgentState) -> str:
    """Route to the appropriate sub-agent based on severity."""
    severity = state.get("severity", "LOW")
    if severity in ("CRITICAL", "HIGH"):
        return "cognos"
    elif severity == "MEDIUM":
        return "fleet"
    else:
        return "loop"


# ---------- Build the Graph ----------

def build_nexus_graph():
    """Build and compile the NEXUS LangGraph StateGraph."""
    if not LANGGRAPH_AVAILABLE:
        return None

    graph = StateGraph(AgentState)

    # Add nodes
    graph.add_node("classify", classify_severity)
    graph.add_node("cognos", run_cognos_node)
    graph.add_node("approval_gate", human_approval_gate)
    graph.add_node("vira", run_vira_node)
    graph.add_node("commander", run_commander_node)
    graph.add_node("fleet", run_fleet_node)
    graph.add_node("loop", run_loop_node)

    # Set entry point
    graph.set_entry_point("classify")

    # Conditional routing from classify
    graph.add_conditional_edges(
        "classify",
        route_by_severity,
        {
            "cognos": "cognos",
            "fleet": "fleet",
            "loop": "loop",
        }
    )

    # Critical/High path: cognos → approval → vira → commander
    graph.add_edge("cognos", "approval_gate")
    graph.add_edge("approval_gate", "vira")
    graph.add_edge("vira", "commander")
    graph.add_edge("commander", END)

    # Medium path: fleet → vira → end
    graph.add_edge("fleet", "vira")

    # Low path: loop → vira → end
    graph.add_edge("loop", "vira")

    return graph.compile()


# ---------- Direct Orchestration Fallback ----------

async def run_nexus_direct(vin: str, role: str = "owner", user_message: str = "What is wrong with my vehicle?") -> dict:
    """Run the full agent pipeline without LangGraph (direct orchestration)."""
    # Load vehicle
    vehicles = _read_json("vehicles.json")
    vehicle = next((v for v in vehicles if v["vin"] == vin), None)

    if not vehicle:
        return {"error": f"Vehicle {vin} not found", "agent": "NEXUS"}

    # 1. SENTINEL check
    sentinel = run_sentinel_check(role, "nexus_run", "vehicles", vin)
    if not sentinel["allowed"]:
        return {"error": "Access denied by SENTINEL", "agent": "SENTINEL", "role": role}

    # 2. Classify severity
    brain1 = rule_based_diagnosis(vehicle)
    severity = brain1["severity"]
    steps = ["classify_severity"]

    # 3. Route by severity
    result = {
        "agent": "NEXUS",
        "vin": vin,
        "severity": severity,
        "severity_score": brain1["severity_score"],
        "steps": steps,
    }

    if severity in ("CRITICAL", "HIGH"):
        # Full diagnostic pipeline
        cognos_report = await run_cognos(vehicle)
        steps.append("COGNOS")

        # Human approval (auto in demo)
        log_action("NEXUS", "human_approval_gate", role, vin=vin, details={"auto_approved": True})
        steps.append("human_approval_gate")

        # VIRA response
        vira_resp = await run_vira(user_message, vehicle, cognos_report)
        steps.append("VIRA")

        # COMMANDER
        from agents.commander import optimize_schedule
        cmd = optimize_schedule()
        steps.append("COMMANDER")

        result.update({
            "cognos_report": cognos_report,
            "vira_response": vira_resp,
            "commander_result": cmd,
        })

    elif severity == "MEDIUM":
        # Fleet analysis + VIRA
        patterns = detect_patterns(vehicles)
        steps.append("FLEET")

        vira_resp = await run_vira(user_message, vehicle, None)
        steps.append("VIRA")

        result.update({
            "fleet_report": patterns,
            "vira_response": vira_resp,
        })

    else:
        # Low — loop + VIRA
        summary = get_feedback_summary()
        steps.append("LOOP")

        vira_resp = await run_vira(user_message, vehicle, None)
        steps.append("VIRA")

        result.update({
            "feedback_summary": summary,
            "vira_response": vira_resp,
        })

    result["steps"] = steps
    result["timestamp"] = datetime.utcnow().isoformat() + "Z"

    log_action("NEXUS", "pipeline_complete", role, vin=vin, details={"steps": steps, "severity": severity})

    return result


# ---------- Main Entry Point ----------

async def run_nexus(vin: str, role: str = "owner", user_message: str = "What is wrong with my vehicle?") -> dict:
    """
    Execute the NEXUS agent pipeline.
    Uses LangGraph StateGraph if available, otherwise falls back to direct orchestration.
    """
    graph = build_nexus_graph()

    if graph:
        try:
            # Load vehicle
            vehicles = _read_json("vehicles.json")
            vehicle = next((v for v in vehicles if v["vin"] == vin), None)
            if not vehicle:
                return {"error": f"Vehicle {vin} not found", "agent": "NEXUS"}

            # SENTINEL check first
            sentinel = run_sentinel_check(role, "nexus_run", "vehicles", vin)
            if not sentinel["allowed"]:
                return {"error": "Access denied by SENTINEL", "agent": "SENTINEL", "role": role}

            initial_state: AgentState = {
                "vin": vin,
                "role": role,
                "vehicle": vehicle,
                "user_message": user_message,
                "steps": [],
                "approved": False,
            }

            # Run the graph
            final_state = await graph.ainvoke(initial_state)

            return {
                "agent": "NEXUS",
                "vin": vin,
                "severity": final_state.get("severity"),
                "severity_score": final_state.get("severity_score"),
                "cognos_report": final_state.get("cognos_report"),
                "vira_response": final_state.get("vira_response"),
                "commander_result": final_state.get("commander_result"),
                "fleet_report": final_state.get("fleet_report"),
                "steps": final_state.get("steps", []),
                "graph_mode": "langgraph",
                "timestamp": datetime.utcnow().isoformat() + "Z"
            }
        except Exception as e:
            print(f"[NEXUS] LangGraph execution failed: {e}, falling back to direct orchestration")

    # Fallback
    return await run_nexus_direct(vin, role, user_message)
