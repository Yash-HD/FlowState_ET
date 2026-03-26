# 🏗️ ADS-EY — Project Build Plan

## Overview

Build a **unified monorepo** that merges three existing dashboard prototypes into a single, fully-functional platform with:
- **Clerk-based authentication** (login / role routing)
- **Python FastAPI backend** with LangChain + LangGraph multi-agent orchestration
- **12 AI agents** as LangGraph nodes, powered by **Google Gemini**
- **Working VIRA voice agent** with STT + LLM + TTS
- A **shared JSON data layer** (seeded from a 10-vehicle sample CSV)
- **Connected, data-driven dashboards** reading/writing from the same data source

---

## Phase 1 — Foundation & Monorepo Setup
> **Goal:** Project structure, data layer, Python backend skeleton, React frontend skeleton

| # | Task | Details |
|---|------|---------|
| 1.1 | **Create project structure** | `/server` (Python FastAPI), `/src` (React frontend), `/data` (JSON + CSV) |
| 1.2 | **Setup FastAPI backend** | `server/main.py` with Uvicorn, CORS, route registration |
| 1.3 | **Setup Vite + React frontend** | Single `package.json` merging deps from all 3 dashboards. React Router for all routes. |
| 1.4 | **Merge CSS design tokens** | Unify `index.css` from all 3 dashboards into one coherent token set |
| 1.5 | **Create sample vehicle CSV** | 10 vehicles: VIN, model, owner, brake_wear, oil_life, battery_voltage, engine_temp, DTC codes, mileage, health_score |
| 1.6 | **Build JSON data store** | `data/`: `vehicles.json`, `appointments.json`, `inventory.json`, `technicians.json`, `alerts.json`, `fleet_events.json` — seeded from CSV |
| 1.7 | **Build FastAPI REST endpoints** | `/api/vehicles`, `/api/appointments`, `/api/inventory`, `/api/alerts`, `/api/fleet`, `/api/technicians` |
| 1.8 | **Vite proxy to FastAPI** | `vite.config.ts` proxies `/api/*` to `localhost:8000` |

**Deliverable:** Running monorepo — FastAPI serving data, React rendering "Hello World", both connected via proxy.

---

## Phase 2 — Authentication & Role-Based Routing
> **Goal:** Clerk login → route to correct dashboard based on role

| # | Task | Details |
|---|------|---------|
| 2.1 | **Integrate Clerk Auth** | `@clerk/clerk-react` with sign-in, sign-up, protected routes |
| 2.2 | **Role-based routing** | 3 roles: `owner`, `service_manager`, `manufacturer`. After login, redirect to correct dashboard. |
| 2.3 | **Login page UI** | Premium dark login page matching the existing design language. Role selection (demo mode). |
| 2.4 | **Auth context & guards** | `useAuth` hook, `<ProtectedRoute>` component, role-based navigation |

**Deliverable:** Login → role detection → correct dashboard loads. Unauthorized routes blocked.

---

## Phase 3 — Owner Dashboard (VIRA Co-Pilot)
> **Goal:** Fully working owner-facing mobile-view dashboard with live data + voice agent

| # | Task | Details |
|---|------|---------|
| 3.1 | **Port existing screens** | Home, MyCar, Service, Profile — from `vira-owner-co-pilot/` |
| 3.2 | **Connect to FastAPI** | Health score, alerts, service history from live data |
| 3.3 | **VIRA Agent (Real LLM + Voice)** | "Speak to VIRA" opens a chat/voice panel. **LangGraph VIRA node → Gemini LLM** generates contextual responses. **Web Speech API** for STT, **ElevenLabs** for TTS. Full voice conversation loop. |
| 3.4 | **Booking flow** | "Book Saturday Morning" → POST to `/api/appointments` → visible in Service Center dashboard |
| 3.5 | **Alert system** | COGNOS agent generates alerts based on vehicle telemetry thresholds. Displayed as alert cards. |
| 3.6 | **GUARDIAN crisis** | If any vehicle sensor hits CRITICAL, LangGraph dispatches GUARDIAN → emergency panel with nearest service centres |

**Deliverable:** Owner can see vehicle health, get AI alerts, speak to VIRA, book service, view history.

---

## Phase 4 — Service Center Dashboard (Ops Commander)
> **Goal:** Fully working service center dashboard with live data

| # | Task | Details |
|---|------|---------|
| 4.1 | **Port existing pages** | Dashboard, Schedule, Inventory, Technicians — from `service-ops-commander/` |
| 4.2 | **Connect to FastAPI** | Live bay ops, appointments, inventory, technician status from data store |
| 4.3 | **Operations Commander agent** | LangGraph node — auto-assigns technicians to incoming VIRA bookings; updates bay timeline |
| 4.4 | **Inventory Oracle agent** | LangGraph node — checks parts availability against scheduled jobs; flags low-stock items |
| 4.5 | **Concierge Scheduler agent** | LangGraph node — optimizes bay schedule; handles incoming VIRA urgent queue |
| 4.6 | **Real-time feed** | WebSocket Agent Activity Log shows live actions: bookings confirmed, schedule optimizations, parts alerts |

**Deliverable:** Service center manager sees appointments, assigns techs, manages inventory, all synced with owner bookings.

---

## Phase 5 — Manufacturer Dashboard (Fleet Intelligence)
> **Goal:** Fully working manufacturer analytics dashboard

| # | Task | Details |
|---|------|---------|
| 5.1 | **Port existing pages** | FleetDashboard, SupplyChainDashboard — from `manu_dashboard/` |
| 5.2 | **Connect to FastAPI** | Fleet health, active faults, CAPA status from aggregated vehicle data |
| 5.3 | **Fleet Intelligence agent** | LangGraph node — detects failure patterns across fleet. Generates heatmap clusters + Gemini insights. |
| 5.4 | **Parts Dispatch agent** | LangGraph node — predictive procurement orders based on service appointment trends |
| 5.5 | **CAPA workflow** | RCA → CAPA creation → deployment tracking (LangGraph stateful workflow) |
| 5.6 | **Cost analysis** | Maintenance cost chart from appointment data: planned savings vs reactive costs |

**Deliverable:** Manufacturer quality engineer sees fleet overview, predictive insights, CAPA status, supply chain.

---

## Phase 6 — LangGraph Agent Orchestration (NEXUS + SENTINEL)
> **Goal:** Central AI brain connecting all dashboards via LangGraph state machine

| # | Task | Details |
|---|------|---------|
| 6.1 | **LangGraph state machine** | Define the full multi-agent graph: NEXUS supervisor → conditional routing → sub-agent nodes |
| 6.2 | **NEXUS Master Agent** | **LangGraph supervisor** + **Gemini LLM** — telemetry → severity classification → dispatches sub-agents with reasoning |
| 6.3 | **COGNOS Dual-Brain** | LangGraph node — rule-based scoring + **Gemini** natural language diagnosis and severity reasoning |
| 6.4 | **SENTINEL Security** | FastAPI middleware — role-based data filtering: owners see only their vehicle, service sees their centre, manufacturer sees fleet aggregate |
| 6.5 | **Human approval gates** | LangGraph `interrupt_before` — owner must approve bookings, manufacturer must approve CAPA actions |
| 6.6 | **Loyalty Loop** | LangGraph feedback node — post-service satisfaction capture → feeds back into alert thresholds |
| 6.7 | **WebSocket agent event bus** | FastAPI WebSocket broadcasting agent state transitions to all dashboards in real-time |

**Deliverable:** End-to-end journey: telemetry event → LangGraph → alert → booking → service → feedback loop.

---

## Phase 7 — Polish, Testing & Demo-Ready
> **Goal:** Production-quality demo

| # | Task | Details |
|---|------|---------|
| 7.1 | **E2E demo flow** | Script: login as Rahul → see alert → book service → switch to Priya → see booking → switch to Arjun → see fleet pattern |
| 7.2 | **Responsive design** | Owner = mobile viewport, Service/Manu = desktop |
| 7.3 | **Animations & transitions** | Framer Motion page transitions, orb animations, smooth data loads |
| 7.4 | **Error handling** | Loading states, empty states, error boundaries |
| 7.5 | **README.md** | Setup instructions, demo walkthrough, architecture diagram |

**Deliverable:** Demo-ready platform showcasing the full predictive maintenance journey.

---

## Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                        CLERK AUTH LAYER                         │
│                   Login → Role Detection → Routing              │
├──────────┬──────────────────┬──────────────────┬────────────────┤
│  Owner   │  Service Center  │  Manufacturer    │                │
│  /owner  │  /service        │  /manufacturer   │                │
├──────────┴──────────────────┴──────────────────┤    FastAPI     │
│               React SPA (Vite + TS)            │   (Python)    │
│               TailwindCSS v4                   │               │
│               React Router v7                  │  LangChain +  │
│               Framer Motion                    │  LangGraph    │
│               Web Speech API                   │               │
│               ElevenLabs TTS                   │  12 Agent     │
│                                                │  Nodes        │
│            ──── /api/* proxy ──────────────────>│               │
│            <─── WebSocket events ──────────────│  Gemini LLM   │
└────────────────────────────────────────────────┴────────────────┘
┌──────────────────────────────────────────────────────────────────┐
│  LangGraph State Machine (NEXUS Supervisor)                     │
│  ┌─────────┐ ┌────────┐ ┌──────────┐ ┌──────────┐ ┌─────────┐ │
│  │ COGNOS  │ │ VIRA   │ │ GUARDIAN │ │COMMANDER│ │ ORACLE  │ │
│  └─────────┘ └────────┘ └──────────┘ └──────────┘ └─────────┘ │
│  ┌─────────┐ ┌────────┐ ┌──────────┐ ┌──────────┐ ┌─────────┐ │
│  │CONCIERGE│ │ FLEET  │ │ DISPATCH │ │PRESCIENT│ │  LOOP   │ │
│  └─────────┘ └────────┘ └──────────┘ └──────────┘ └─────────┘ │
│                    ┌──────────┐                                 │
│                    │ SENTINEL │ (RBAC Guard)                    │
│                    └──────────┘                                 │
└──────────────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────────────┐
│  DATA: vehicles.json │ appointments.json │ inventory.json       │
│        alerts.json   │ technicians.json  │ fleet_events.json    │
│        (seeded from vehicles_sample.csv — 10 vehicles)          │
└──────────────────────────────────────────────────────────────────┘
```

---

## Build Order

```
Phase 1 → Phase 2 → Phase 3 → Phase 4 → Phase 5 → Phase 6 → Phase 7
Foundation   Auth     Owner     Service    Manu      LangGraph  Polish
```

Each phase is self-contained and testable before moving to the next.
