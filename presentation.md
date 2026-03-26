---
marp: true
theme: default
class: lead
backgroundColor: #0a0d12
color: #e2e8f0
---

# 🚀 Prognos-AI
**Next-Generation Multi-Agent AI Ecosystem for Predictive Vehicle Maintenance**

*Transforming automotive care through autonomous agents, real-time telematics, and voice-first interactions.*

---

## ⚠️ The Problem

1. **Reactive Maintenance:** Owners only visit service centers *after* a breakdown occurs.
2. **Poor Communication:** Technical jargon confuses vehicle owners, leading to unaddressed critical repairs (e.g., brake failure).
3. **Operational Inefficiency:** Service centers struggle with inventory mismatch and sub-optimal scheduling.
4. **Disjointed Systems:** Telemetry data, customer service, scheduling, and inventory exist in isolated silos.

---

## 💡 The Solution: Prognos-AI Ecosystem

A fully integrated, multi-agent AI platform connecting vehicle owners, service centers, technicians, and supply chains in real-time.

**Our Multi-Agent Architecture:**
- **VIRA:** Voice-First Interactive Reliability Assistant (Owner Facing)
- **COGNOS:** Cognitive Analytics & Diagnostic Engine (Data/Analytics)
- **ORION:** Operational Resource & Inventory Optimizer (Service Center)
- **NEXUS:** Central Orchestrator & UEBA Monitor (System Super-Admin)

---

## 🌟 1. Vehicle Owner Experience (The VIRA Agent)

**The ultimate co-pilot for vehicle owners.**

* **Major Features:**
  * **Voice-First AI Conversations:** Talk to the vehicle directly. Uses Sarvam AI (TTS) and Web Speech API (STT) for natural, low-latency audio conversations.
  * **Concierge Auto-Booking:** If a fault is detected, VIRA autonomously negotiates a service slot and books the appointment on behalf of the user.
  * **Actionable Telematics:** Owners view real-time health scores, brake wear, oil life, and battery voltage.
* **Minor Features:**
  * Context-aware prompt injection (retains history of previous 4 turns).
  * Fast rule-based fallbacks (reads direct telemetry data if AI is slow).
  * Smooth, glassmorphism UI with native audio unlocking.

---

## 🛠️ 2. COGNOS: Predictive Diagnostics

**The brain behind the operation.**

* **Major Features:**
  * **Telemetry Ingestion:** Continuously reads simulated live data from vehicles (CAN Bus equivalent).
  * **LLM-Powered Diagnostics:** Translates raw DTC (Diagnostic Trouble Codes) and sensor data into human-readable severity assessments.
  * **Predictive Maintenance:** Flags components *before* they fail based on wear patterns.
* **Minor Features:**
  * Assigns standardized severity scores (CRITICAL, HIGH, MEDIUM, LOW) to synchronize downstream agents.

---

## 🏢 3. Service Center & Technician Portals (ORION Agent)

**Optimizing the shop floor autonomously.**

* **Major Features:**
  * **ORION Agent Integration:** Automatically reads upcoming bookings and pre-allocates physical inventory (e.g., reserving brake pads for an incoming car).
  * **Technician Dashboard:** Techs receive AI-summarized job cards (COGNOS analysis) rather than reading raw logs. 
  * **Fleet Overview:** Service center managers see a birds-eye view of all registered cars, active alerts, and shop floor capacity.
* **Minor Features:**
  * Inventory threshold alerts (auto-flags low stock).
  * Technician feedback loop to improve future AI diagnoses.

---

## 🌐 4. NEXUS Command: The Orchestration Layer

**Trust, Safety, and Global Visibility.**

* **Major Features:**
  * **Live Event Stream:** Real-time WebSockets push every single action taken by any agent (VIRA, ORION, COGNOS) to the Nexus board instantly.
  * **UEBA (User & Entity Behavior Analytics):** Monitors inter-agent communications for safety. Scores actions (PASS, FLAG, BLOCK) preventing an AI from making unauthorized changes or hallucinating data.
  * **Constellation View:** Visual representation of which nodes (agents) are actively communicating and firing.
* **Minor Features:**
  * Real-time WebSocket connection handling and glowing pulse animations on active agents.

---

## 🔐 5. Security & Infrastructure

**Production-Ready Foundations.**

* **Clerk Authentication:** Enterprise-grade secure login supporting Multi-Factor Auth (MFA). Role-based access control (RBAC) securely routes Owners, Techs, and Admins to their respective dashboards.
* **Modern Stack:** React + TypeScript (Vite), Tailwind CSS (sleek Dark Mode styling), Express/Node.js backend, Langchain AI integrations.
* **Resilience:** Try/catch error boundary designs, seamless API degradation, and robust prompt structure strictly limiting AI agent outputs to JSON to prevent string-parsing crashes.

---

## 🎯 Value Proposition & Business Impact

* **For the User:** Zero friction. A car that tells you exactly what is wrong and books its own doctor's appointment.
* **For the Service Center:** Higher throughput, zero inventory shortages, and technicians focused on fixing rather than diagnosing.
* **For the Enterprise (OEMs):** Granular telemetry visibility, increased brand loyalty, and predictive insights into fleet-wide manufacturing defects.

---

# ✨ Thank You!
**Prognos-AI: Driving the future of autonomous maintenance.**
