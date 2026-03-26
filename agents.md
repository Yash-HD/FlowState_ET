# ADS-EY Agents Overview

The ADS-EY predictive maintenance platform is orchestrated by a network of **13 specialized AI agents**. This document outlines the functionality, technological stack, operational status, and a sample output for each agent in the system.

---

## 🧠 1. NEXUS (Master Supervisor)
- **Functionality**: The central brain and orchestrator. It receives incoming telemetry and user requests, classifies the issue severity, and dynamically routes the task through a defined pipeline of sub-agents based on the vehicle's needs.
- **Powered By**: LangGraph (StateGraph orchestration) & Conditional Python Rules
- **Status**: 🟢 **Functional**
- **Preview Output**:
  ```json
  {
    "agent": "NEXUS",
    "vin": "VIN001MAHXUV700A",
    "severity": "HIGH",
    "steps": ["classify_severity", "COGNOS", "human_approval_gate", "VIRA", "COMMANDER"],
    "graph_mode": "langgraph"
  }
  ```

---

## 🩺 2. COGNOS (Diagnostic Engine)
- **Functionality**: A dual-brain diagnostic engine. It first runs a fast, deterministic rule-based analysis on vehicle telemetry (checking brakes, oil, battery, DTC codes). It then passes this data to an LLM to generate a natural-language diagnostic summary and a fused severity score.
- **Powered By**: Local Ollama (`llama3:8b`) + Deterministic Threshold Rules
- **Status**: 🟢 **Functional**
- **Preview Output**:
  ```json
  {
    "agent": "COGNOS",
    "fused_severity": "HIGH",
    "llm_diagnosis": {
      "severity": "HIGH",
      "diagnosis": "The Mahindra XUV700 is experiencing a cylinder 1 misfire (P0301) and low catalyst system efficiency (P0420).",
      "recommended_actions": ["Inspect and potentially replace ignition coil/spark plug on cylinder 1", "Check catalytic converter health"],
      "brain": "gemini_llm"
    }
  }
  ```

---

## 🎙️ 3. VIRA (Voice-First Co-Pilot)
- **Functionality**: A natural-language AI co-pilot designed to speak to vehicle owners. It takes the highly technical output from COGNOS and translates it into warm, concise, and actionable advice for the user, capable of answering maintenance questions.
- **Powered By**: Vapi (Voice Integration) + Local Ollama (`llama3:8b`) + LangChain Prompt Templates (with rule-based fallback if LLM is offline)
- **Status**: 🟢 **Functional**
- **Preview Output**:
  ```json
  {
    "agent": "VIRA",
    "response": "Hey Rahul! I've got some important information about your Mahindra XUV700. The engine is experiencing a misfire and needs attention. Shall I help you schedule an appointment at AutoCare Delhi?",
    "powered_by": "ollama",
    "severity": "HIGH"
  }
  ```

---

## ⚙️ 4. COMMANDER (Operations Planner)
- **Functionality**: Handles logistics and scheduling. Automatically assigns the best available technician to an incoming service appointment based on the technician's specialization and current workload, while also optimizing service bay utilization.
- **Powered By**: Python Logistics & Optimization Algorithms (Rule-based)
- **Status**: 🟢 **Functional**
- **Preview Output**:
  ```json
  {
    "agent": "COMMANDER",
    "status": "assigned",
    "appointment_id": "APT-A1B2C3D4",
    "technician": {
      "id": "TECH-102",
      "name": "David Kumar",
      "specializations": ["Engine Diagnostics", "Transmission"]
    },
    "bay": "Bay 1",
    "message": "Technician David Kumar assigned to Bay 1"
  }
  ```

---

## 🌐 5. FLEET (Pattern Analytics)
- **Functionality**: Monitors the entire network of vehicles to detect macro-level failure patterns (e.g., identifying a specific batch of batteries failing in extreme heat). Generates predictive insights from these clusters using AI.
- **Powered By**: Local Ollama (`llama3:8b`) + Machine Learning Clustering Logic
- **Status**: 🟢 **Functional**
- **Preview Output**:
  ```json
  {
    "agent": "FLEET",
    "insights": [
      {
        "insight": "Multiple cooling system failures detected in the North region exceeding 40°C.",
        "priority": "HIGH",
        "action": "Issue proactive cooling system check alerts to all vehicles in the North region."
      }
    ],
    "powered_by": "ollama"
  }
  ```

---

## 🛡️ 6. SENTINEL (Security & RBAC)
- **Functionality**: The security middleware. Intercepts every action taken by the system and enforces Role-Based Access Control (RBAC). Ensures users like 'owner' can only see their own vehicles, while 'manufacturer' can see fleet-wide aggregates. Keeps an immutable JSON audit log.
- **Powered By**: Python Security Middleware & File-based Audit Logging
- **Status**: 🟢 **Functional**
- **Preview Output**:
  ```json
  {
    "id": "AUD-0012",
    "agent": "SENTINEL",
    "action": "nexus_run",
    "role": "owner",
    "outcome": "allowed",
    "details": {
      "resource": "vehicles",
      "permission_level": "own_only"
    }
  }
  ```

---

## ♻️ 7. LOOP (Reinforcement Feedback)
- **Functionality**: Closes the operational loop by capturing post-service satisfaction ratings from users. It analyzes this feedback and computes "dispatch weight adjustments" so the NEXUS orchestration pipeline learns and adapts its sensitivity over time based on real human satisfaction.
- **Powered By**: Statistical Weighting Algorithms
- **Status**: 🟢 **Functional**
- **Preview Output**:
  ```json
  {
    "agent": "LOOP",
    "action": "feedback_captured",
    "feedback": {
      "rating": 5,
      "comment": "Fast and easy exactly as VIRA promised."
    },
    "dispatch_weight_update": {
      "adjustment": -0.1,
      "reason": "High satisfaction — reduce alert sensitivity slightly"
    }
  }
  ```

---

## 🚨 8. GUARDIAN (Crisis Response)
- **Functionality**: Activated when a vehicle reaches CRITICAL severity. Locates the 3 nearest service centres, provides emergency contacts (roadside assistance, police, ambulance), and generates context-specific safe-stop instructions based on the active telemetry fault (overheating, brake failure, battery failure).
- **Powered By**: Geolocation Distance Algorithms + Context-Aware Rule Engine
- **Status**: 🟢 **Functional**
- **Endpoint**: `POST /api/guardian/activate`
- **Preview Output**:
  ```json
  {
    "agent": "GUARDIAN",
    "status": "crisis_activated",
    "vin": "VIN001MAHXUV700A",
    "vehicle": "Mahindra XUV700",
    "nearest_centres": [
      {"name": "Mahindra Authorised — Kothrud", "distance_km": 5.4, "wait_mins": 40},
      {"name": "AutoCare Pune — Hinjawadi Hub", "distance_km": 14.0, "wait_mins": 15}
    ],
    "safe_stop_instructions": ["Pull over safely...", "Turn on hazard lights..."]
  }
  ```

---

## 📅 9. CONCIERGE (Appointment Scheduler)
- **Functionality**: Intelligently schedules service appointments by analyzing bay availability, technician workload, service duration, and severity urgency. CRITICAL jobs are scheduled same-day, HIGH for next-day, MEDIUM for next available weekday. Supports both slot recommendation and booking confirmation.
- **Powered By**: Slot-Bay Matrix Optimization + Duration Estimation Engine
- **Status**: 🟢 **Functional**
- **Endpoints**: `POST /api/concierge/schedule`, `POST /api/concierge/confirm`
- **Preview Output**:
  ```json
  {
    "agent": "CONCIERGE",
    "status": "slot_found",
    "recommended_slot": {
      "date": "2026-02-23",
      "time": "9:00 AM – 10:30 AM",
      "bay": "Bay 1"
    },
    "estimated_duration_mins": 60,
    "alternative_slots": [{"date": "2026-02-23", "time": "9:00 AM", "bay": "Bay 2"}]
  }
  ```

---

## 📦 10. ORACLE (Inventory Intelligence)
- **Functionality**: Monitors parts inventory, maps services to required SKUs, predicts stock-outs based on upcoming appointment demand, and generates LLM-powered restock recommendations. Ensures parts are confirmed before a technician starts a job.
- **Powered By**: Service-Parts Matrix + Demand Forecasting + Local Ollama (`llama3:8b`)
- **Status**: 🟢 **Functional**
- **Endpoints**: `POST /api/oracle/check`, `GET /api/oracle/demand`, `GET /api/oracle/restock`
- **Preview Output**:
  ```json
  {
    "agent": "ORACLE",
    "action": "demand_forecast",
    "at_risk_parts": [
      {"sku": "BRK-FP-001", "name": "Front Brake Pads", "current_stock": 3, "demand": 5, "status": "STOCKOUT_RISK"}
    ],
    "message": "1 part(s) at risk of stock-out based on upcoming demand"
  }
  ```

---

## 🚚 11. DISPATCH (Parts Logistics)
- **Functionality**: Coordinates parts dispatch from manufacturer warehouses to service centres. Selects the optimal warehouse based on urgency and lead time. Auto-generates procurement orders for critically low inventory, persisting dispatch logs for tracking.
- **Powered By**: Warehouse Routing & Urgency-Based Lead Time Optimization
- **Status**: 🟢 **Functional**
- **Endpoints**: `POST /api/dispatch/order`, `GET /api/dispatch/procurement`
- **Preview Output**:
  ```json
  {
    "agent": "DISPATCH",
    "action": "order_created",
    "dispatch_id": "DSP-2602221828",
    "source_warehouse": "Chakan Manufacturing Hub",
    "destination": "AutoCare Pune",
    "urgency": "urgent",
    "eta": "2026-02-23"
  }
  ```

---

## 🔮 12. PRESCIENT (Proactive Alerts)
- **Functionality**: Uses component degradation rates and daily driving estimates to predict exactly when each vehicle component will hit warning and critical thresholds. Generates advance-notice alerts days or weeks before a failure occurs. Supports per-vehicle scans and full fleet sweeps with LLM-powered summaries.
- **Powered By**: Degradation Trend Analysis + Local Ollama (`llama3:8b`)
- **Status**: 🟢 **Functional**
- **Endpoints**: `GET /api/prescient/scan/{vin}`, `GET /api/prescient/fleet`
- **Preview Output**:
  ```json
  {
    "agent": "PRESCIENT",
    "vin": "VIN001MAHXUV700A",
    "model": "Mahindra XUV700",
    "alerts": [
      {
        "component": "Brake Wear",
        "current_value": 32,
        "days_to_warning": 0,
        "days_to_critical": 85,
        "severity": "HIGH",
        "message": "Brake Wear at warning level — 85 days to critical"
      }
    ],
    "alert_count": 1,
    "highest_severity": "HIGH"
  }
  ```

---

## 🔧 13. TECH_COPILOT (Mechanic Assistant)
- **Functionality**: Provides real-time, context-aware technical assistance to mechanics in the service bay. It analyzes current job context alongside real-time inventory CSV data to generate diagnostic predictions, required parts lists, and step-by-step repair instructions via chat and voice.
- **Powered By**: LangChain (`OllamaLLM`) + Local Ollama (`llama3:8b`) + Sarvam AI (Text-To-Speech) + CSV Data Integration
- **Status**: 🟢 **Functional**
- **Endpoints**: `POST /api/tech/predict`, `POST /api/tech/chat`
- **Preview Output**:
  ```json
  {
    "agent": "Tech Copilot",
    "text": "Torque spec for caliper bracket bolts is 110 Nm. Steps: 1. Clean threads. 2. Apply medium strength threadlocker. 3. Torque to spec.",
    "audio_base64": "UklGRiQAAABXQVZFZm10IBAAAAABAAEA...",
    "powered_by": "ollama (llama3:8b)",
    "timestamp": "2026-02-23T12:00:00Z"
  }
  ```
