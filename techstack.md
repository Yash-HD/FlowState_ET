# 🛠️ ADS-EY — Tech Stack

---

## Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.x | UI framework |
| **TypeScript** | ~5.8 | Type safety |
| **Vite** | 6.x | Build tool & dev server |
| **React Router** | v7 | Client-side routing (SPA) |
| **TailwindCSS** | v4 | Utility-first styling with `@theme` tokens |
| **Framer Motion** | 12.x | Page transitions, micro-animations |
| **Lucide React** | 0.546+ | Icon library (owner dashboard) |
| **Google Material Symbols** | CDN | Icon library (service & manufacturer dashboards) |
| **clsx** | 2.x | Conditional classname utility |

---

## Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| **FastAPI** | 0.110+ | Python REST API server (as per EY brief) |
| **Python** | 3.11+ | Runtime |
| **Uvicorn** | latest | ASGI server for FastAPI |
| **WebSocket (FastAPI)** | built-in | Real-time agent event broadcasting |
| **Pydantic** | v2 | Request/response validation & data models |
| **JSON files** | — | Flat-file data store (no DB needed for MVP) |
| **pandas** | latest | CSV parsing & data manipulation |

---

## Agent Orchestration (LangChain + LangGraph)

| Technology | Version | Purpose |
|------------|---------|---------|
| **LangChain** | latest | LLM framework — prompts, chains, tool calling |
| **LangGraph** | latest | Multi-agent state machine orchestration |
| **Google Gemini** | via `langchain-google-genai` | LLM backbone for all agent intelligence |

> This matches the brief: *"LangGraph state machine handles 12 agents simultaneously, with human approval gates for irreversible actions"*

---

## AI Agents (12 Agents via LangGraph)

| Agent | LangGraph Node | Purpose |
|-------|---------------|---------|
| **NEXUS** | Supervisor / Router | Master orchestrator — LLM-powered severity classification & sub-agent dispatch |
| **COGNOS** | Tool-calling node | Dual-brain diagnostics: rule-based scoring + Gemini natural language diagnosis |
| **VIRA** | Conversational node | Owner AI co-pilot — real conversational AI with voice I/O |
| **GUARDIAN** | Tool-calling node | Crisis response — intelligent nearest centre + emergency recommendations |
| **SENTINEL** | Middleware / Guard | RBAC — role-based data filtering at API level |
| **COMMANDER** | Tool-calling node | Intelligent technician + bay auto-assignment |
| **CONCIERGE** | Tool-calling node | Schedule optimizer for service bays |
| **ORACLE** | Tool-calling node | Inventory monitoring + reorder intelligence |
| **FLEET** | Tool-calling node | Fleet-wide pattern detection + anomaly insights |
| **DISPATCH** | Tool-calling node | Predictive parts procurement |
| **PRESCIENT** | Tool-calling node | Proactive medium-severity advance notices |
| **LOOP** | Feedback node | Post-service satisfaction → threshold adjustment via RL |

> All agents are **LangGraph nodes** orchestrated by **NEXUS** (supervisor pattern). Uses `langchain-google-genai` for Gemini calls.

---

## Voice Layer

| Technology | Purpose |
|------------|--------|
| **Web Speech API** | Browser-native Speech-to-Text (STT) — free, no API key |
| **ElevenLabs API** | High-quality Text-to-Speech (TTS) — VIRA voice output |
| **Gemini via LangChain** | Conversational AI backbone for VIRA responses |

> Voice flow: User speaks → Web Speech API → text → LangGraph VIRA node → Gemini → response text → ElevenLabs TTS → audio playback

---

## Authentication

| Technology | Version | Purpose |
|------------|---------|---------|
| **Clerk** | @clerk/clerk-react | Auth provider — login, signup, role-based access |
| **Role-based routing** | Custom | 3 roles: `owner`, `service_manager`, `manufacturer` |

---

## Data Layer

| File | Contents |
|------|----------|
| `vehicles_sample.csv` | 10 vehicles with telemetry columns |
| `vehicles.json` | Parsed vehicle + telemetry data |
| `appointments.json` | Service appointments (booked, in-progress, completed) |
| `inventory.json` | Parts catalog with stock levels |
| `technicians.json` | Tech profiles, status, current jobs |
| `alerts.json` | AI-generated vehicle alerts |
| `fleet_events.json` | Fleet-wide fault patterns for manufacturer view |

---

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#0d7ff2` | Primary blue accent |
| `--color-background-dark` | `#0f1115` | App background |
| `--color-surface-dark` | `#181b21` | Card / panel surface |
| `--color-accent-danger` | `#ef4444` | Critical alerts |
| `--color-accent-warning` | `#f59e0b` | Warning states |
| `--color-accent-success` | `#10b981` | Healthy / completed |
| `--font-display` | Space Grotesk | Headings, numbers |
| `--font-body` / `--font-sans` | Inter / Noto Sans | Body text |
| `.glass-panel` | Glass morphism utility | Card containers |

---

## Dev Tooling

| Tool | Purpose |
|------|---------|
| **npm** | Frontend package management |
| **pip / uv** | Python package management |
| **concurrently** | Run frontend + backend in parallel |
| **python-dotenv** | Environment variable management |

---

## Key Design Decisions

1. **Monorepo over micro-frontends** — Simpler for a demo, shared data layer, single deploy
2. **JSON flat files over PostgreSQL** — Zero setup, easily seedable, sufficient for 10-vehicle demo
3. **Python FastAPI over Express.js** — Matches EY brief exactly. Better LangChain/LangGraph ecosystem support.
4. **LangGraph over plain LLM calls** — State machine orchestration with human-in-the-loop approval gates. Key differentiator in the brief.
5. **Real Gemini LLM over canned responses** — Agents use real LLM calls for intelligent, contextual responses
6. **Clerk over custom auth** — Production-grade auth with minimal code. Easy role management.
7. **Single Vite SPA** — All 3 dashboards share one React app with role-based routing
8. **TailwindCSS v4 @theme** — Native CSS theming, no config file needed
9. **Web Speech API + ElevenLabs** — Free browser STT + premium TTS = working voice agent
