# Prognos-AI

An end-to-end **multi-agent AI platform** for predictive vehicle maintenance — connecting vehicle owners, service centres, and manufacturers through 13 autonomous agents orchestrated by a central AI brain.

## The Problem

Vehicle maintenance today is entirely reactive. Owners ignore warnings they don't understand, service centres schedule by fixed intervals instead of actual vehicle condition, and manufacturers discover defects weeks late. This leads to **3–5× higher costs**, unexpected breakdowns, and preventable safety hazards.

Prognos-AI shifts the paradigm to **proactive, AI-driven maintenance** — predicting failures before they happen and autonomously orchestrating the entire repair journey.

---

## Features

- **Predictive Diagnostics** — Dual-brain engine (rule-based + LLM) detects failures up to 18 days before they occur
- **Voice-First Co-Pilot** — Natural-language AI assistant that explains issues and books service via voice
- **Auto-Scheduling & Assignment** — Severity-aware appointment booking with automatic technician and bay assignment
- **Real-Time Inventory Intelligence** — Predicts stockouts, maps parts to upcoming jobs, generates restock alerts
- **Fleet-Wide Pattern Detection** — ML clustering identifies failure trends across regions before they escalate
- **Crisis Response** — Locates nearest service centres and provides emergency safe-stop instructions in seconds
- **Proactive Alerts** — Predicts days-to-failure per component and sends advance warnings
- **In-Bay Mechanic Assistant** — Delivers diagnostic predictions, torque specs, and repair steps via chat and voice
- **Parts Logistics** — Routes parts from warehouses based on urgency with auto-generated procurement orders
- **Self-Improving Feedback Loop** — Captures post-service satisfaction and adjusts system sensitivity via reinforcement learning
- **Enterprise Security** — Role-based access control with immutable audit trail for every agent action
- **Three Role-Based Dashboards** — Owner (mobile), Service Centre (desktop), Manufacturer (analytics)

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript, Vite 6, TailwindCSS v4, Framer Motion, React Router v7 |
| Backend | Python 3.11+, FastAPI, Uvicorn, WebSockets |
| AI Orchestration | LangGraph, LangChain, Google Gemini, Ollama (llama3:8b) |
| Voice | Web Speech API (STT), Sarvam AI (TTS) |
| Auth | Clerk (role-based routing) |
| Data | JSON flat-file store, CSV seed data, Pandas |

---

## Architecture & System Flow

```
┌──────────────────────────────────────────────────────────────────────┐
│                          AUTH LAYER (Clerk)                          │
│                    Login → Role Detection → Routing                  │
├───────────┬───────────────────┬───────────────────┬──────────────────┤
│   Owner   │  Service Center   │   Manufacturer    │                  │
│   /owner  │  /service         │   /manufacturer   │                  │
├───────────┴───────────────────┴───────────────────┤   FastAPI        │
│              React 19 SPA (Vite + TS)             │   (Python)       │
│              TailwindCSS v4 · Framer Motion       │                  │
│                                                   │   LangChain +    │
│             ──── /api/* proxy ───────────────────► │   LangGraph      │
│             ◄─── WebSocket events ──────────────── │                  │
│                                                   │   13 Agent       │
│                                                   │   Nodes          │
└───────────────────────────────────────────────────┴──────────────────┘
```

**End-to-End Flow:**

```
Telemetry Event
  → NEXUS classifies severity (CRITICAL / HIGH / MEDIUM / LOW)
    → COGNOS runs dual-brain diagnosis (rules + LLM)
      → VIRA notifies owner via voice with plain-language explanation
        → Owner approves → CONCIERGE books slot
          → ORACLE confirms parts in stock
            → COMMANDER assigns technician + bay
              → Service completed
                → LOOP captures feedback → adjusts NEXUS sensitivity
```

---

## The 13 AI Agents

| # | Agent | Role | Powered By |
|---|-------|------|------------|
| 1 | **NEXUS** | Master Supervisor — classifies severity, orchestrates sub-agents via LangGraph StateGraph | LangGraph + Conditional Routing |
| 2 | **COGNOS** | Dual-Brain Diagnostics — rule-based telemetry analysis fused with LLM diagnosis | Ollama (llama3:8b) + Threshold Rules |
| 3 | **VIRA** | Voice-First Co-Pilot — translates technical diagnostics into actionable owner conversations | Ollama + Sarvam AI TTS + Web Speech API |
| 4 | **COMMANDER** | Operations Planner — auto-assigns technicians by specialization, optimizes bay utilization | Python Optimization Logic |
| 5 | **CONCIERGE** | Appointment Scheduler — severity-aware slot booking with bay-matrix optimization | Slot-Bay Matrix Engine |
| 6 | **ORACLE** | Inventory Intelligence — monitors parts stock, predicts stockouts, generates restock recommendations | Demand Forecasting + Ollama |
| 7 | **FLEET** | Pattern Analytics — detects failure clusters across the fleet using ML clustering | Ollama + ML Clustering |
| 8 | **SENTINEL** | Security & RBAC — enforces role-based access control with immutable JSON audit logs | Python Middleware |
| 9 | **LOOP** | Reinforcement Feedback — captures post-service satisfaction and adjusts dispatch sensitivity | Statistical Weighting |
| 10 | **GUARDIAN** | Crisis Response — locates nearest service centres, provides emergency safe-stop instructions | Geolocation + Rule Engine |
| 11 | **DISPATCH** | Parts Logistics — routes parts from warehouses to service centres based on urgency | Warehouse Routing |
| 12 | **PRESCIENT** | Proactive Alerts — predicts days-to-failure for each component, generates advance warnings | Degradation Trend Analysis + Ollama |
| 13 | **TECH COPILOT** | Mechanic Assistant — delivers diagnostic predictions, torque specs, and repair steps via chat & voice | Ollama (llama3.2:1b) + Sarvam AI TTS |

---

## License

MIT
