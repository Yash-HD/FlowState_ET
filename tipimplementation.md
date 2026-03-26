# Mentor Tips Implementation Plan

This document outlines the exact technical steps we are taking to implement the advanced showcase features requested for the final presentation.

## 1. Persuasive & Human-Like Voice Conversations
**Goal:** VIRA should aggressively prioritize safety and persuade users to book critical services by explaining the consequences clearly.
**Implementation:**
- **File:** `server/agents/vira_agent.py`
- Modify the `SYSTEM_PROMPT` to instruct VIRA to act as a persuasive safety advisor. 
- Example rule addition: "If a critical fault like brake degradation is detected, explicitly mention the safety risks (e.g., increased braking distance) and firmly suggest locking in an immediate priority slot."

## 2. Master Agent Orchestration (Visibility)
**Goal:** Prove to the judges that the agents are actually talking to each other rather than just running a single script.
**Implementation:**
- **Files:** `server/main.py`, new `src/components/shared/AgentNetworkLog.tsx`
- We will broadcast "internal thoughts" and inter-agent handoffs over the WebSocket. 
- Example: When VIRA books an appointment, the backend broadcasts: `[MASTER] Routing intent to CONCIERGE... [ORACLE] Verifying parts... [COMMANDER] Assigning Bay 04`. 
- We will add a dark-mode "Agent Network Terminal" overlay or widget to the dashboards that streams these logs live during the demo.

## 3. UEBA Security (User and Entity Behavior Analytics)
**Goal:** Demonstrate enterprise-grade AI governance by having a Sentinel middleware detect rogue agent behavior.
**Implementation:**
- **File:** `server/main.py` (SENTINEL Middleware)
- We will build a dummy blocked route or simulate an anomaly. For the demo, we will create a fake "Rogue Agent Trace" where a scheduling agent tries to access PII or raw telematics.
- SENTINEL will intercept this, emit a `403 Forbidden` over the WebSocket, and trigger a flashing **UEBA Anomaly Detected** banner on the Manufacturer/Admin screen.

## 4. RCA & CAPA Feedback Loops to Manufacturing
**Goal:** Show how mechanic/vehicle data flows backward to supply chain & engineering for product improvement.
**Implementation:**
- **Files:** `server/agents/insights_agent.py` (New), `src/screens/manufacturer/SupplyChainDashboardPage.tsx`
- We will create a script that reads the `appointments.json` notes (e.g., the recurring brake failures) and generates a CAPA (Corrective and Preventive Action) JSON object.
- On the Supply Chain Dashboard, we will render an "Automated RCA/CAPA Reports" section. It will flag the "Ceramic Brake Pad BP-CER-X7" supplier for elevated defect rates and recommend an automated supply chain hold.

## Execution Order
1. Update VIRA's System Prompt (Persuasiveness)
2. Build the RCA/CAPA UI on Supply Chain Dashboard
3. Build the Agent Network & UEBA display
4. Wire up SENTINEL routing in the backend
