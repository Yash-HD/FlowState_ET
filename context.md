# ADS-EY Project Context

This document provides a comprehensive overview of the **Agentic Predictive Vehicle Maintenance Platform (ADS-EY)**, covering completed phases, technical architecture, and recent critical updates.

## 🚀 Project Vision
An end-to-end smart mobility platform integrating a vehicle owner co-pilot (VIRA), service center orchestration (OPS), and manufacturer fleet intelligence.

---

## 🛠 Technical Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite, TailwindCSS v4, Framer Motion, React Router v7 |
| **Backend** | Python FastAPI, Uvicorn, LangGraph, LangChain |
| **AI Models** | **Local Ollama (`llama3:8b`)** — (VIRA, COGNOS, FLEET agents) |
| **Voice** | Web Speech API (STT), **Sarvam AI (`bulbul:v3`)** (TTS) |
| **Auth** | Clerk Authentication (Production-ready) |
| **Real-time** | FastAPI WebSockets |

---

## 📅 Completed Phases

### Phase 1-6: Core Foundation
- **Owner Dashboard (VIRA)**: Real-time telemetry, health score (62/100), and AI chat.
- **Service Center (OPS)**: Appointment scheduling, inventory management, and technician tracking.
- **Manufacturer (FLEET)**: India-wide fleet overview, supply chain analytics, and predictive quality alerts.
- **LangGraph Integration**: NEXUS orchestration agent connecting all sub-agents (COGNOS, FLEET, COMMANDER, etc.).

### Phase 7: Polish & Demo Ready
- **Animations**: Fluid page transitions using `Framer Motion`.
- **Robustness**: Global `ErrorBoundary` and `LoadingSkeleton` systems.
- **Documentation**: Comprehensive `README.md`, `DEMO.md`, and `agents.md`.

---

## 🔧 Recent Critical Fixes & Integrations

### 1. Local Ollama Migration (Local-First AI)
- **Status**: Completed.
- **Details**: Migrated all AI agents (VIRA, COGNOS, FLEET) from Google Gemini to **local Ollama** using the `llama3:8b` model.
- **Motivation**: Privacy, zero-cost inference, and offline capability.
- **Optimization**: Implemented `format="json"` for COGNOS/FLEET and refined system prompts to enforce concise, actionable responses.

### 2. Sarvam AI Text-to-Speech Integration
- **Status**: Completed.
- **Details**: Replaced ElevenLabs with **Sarvam AI** for the VIRA voice-first co-pilot.
- **Implementation**: Utilizes the `bulbul:v3` model with the `priya` speaker for high-quality Indian-contextual voice synthesis. 
- **Flow**: Backend generates base64 audio → Frontend (`ViraPanel.tsx`) plays it natively via browser Audio API.

### 3. Clerk Authentication Integration
- **Status**: Completed.
- **Details**: Replaced demo mode buttons with a secure, two-step authentication flow (Sign-In → Role Selection).

### 4. In-Service Technician Assistant & Copilot
- **Status**: Completed.
- **Details**: Built a dedicated **TechAssistantPanel** that slides out when clicking an active bay job.
- **AI Backend**: Uses a specialized `tech_agent.py` (Llama 3.2:1b) for technical torque specs, diagnostic procedures, and bulleted repair steps.
- **Voice**: Integrated Sarvam AI's male voice (`arjun`) to provide a distinct personas for the technician vs. the owner.

### 5. Dynamic Technician Assignment
- **Status**: Completed.
- **Details**: Implemented expertise-matching logic that automatically assigns technicians to incoming Bay 04 bookings based on vehicle model and requested services.

### 6. Dual AI Layout Configuration
- **Status**: Completed.
- **Details**: The Service Dashboard now features two distinct AI entry points: Job-specific Copilot and Global VIRA.

### 7. Technical Prediction System
- **Status**: Completed.
- **Details**: Integrated a proactive diagnostic layer that provides "Copilot Predictions" (Likely Problem, Recommended Solution, Est. Time) as soon as an In-Progress job is selected.

### 8. Mechanic Expert Feedback Loop
- **Status**: Completed.
- **Details**: Implemented a "Human-in-the-Loop" feedback system where mechanics can rate AI predictions for completed jobs. Feedback is logged via `feedback_agent.py` for future model refinement and accuracy tracking.

---

## 🔑 Environment Configuration (.env)
The project now relies on a root `.env` file for:
- `SARVAM_API_KEY`: Powers voice synthesis for VIRA and Tech Copilot.
- `CLERK_*_KEY`: Manages legacy user authentication.
- **Note**: `GEMINI_API_KEY` is currently secondary to the Local Ollama default backend.

---
*Last Updated: February 22, 2026 (23:05 IST)*
