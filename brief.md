# Product Brief: EY × Mahindra & Hero MotoCorp — Agentic Predictive Vehicle Maintenance Platform

---

## Executive Summary

India's automotive sector is experiencing a silent crisis: vehicle owners react to failures instead of preventing them, service centres operate on gutfeeling schedules instead of data, and manufacturers have no live window into how their fleet is actually performing in the field.

This platform changes that. It is a **multi-agent AI system** — 12 purpose-built agents — orchestrated by a central AI brain (NEXUS) that monitors vehicle health in real time, predicts failures before they happen, and drives a seamless end-to-end journey from first fault signal to repaired and back on the road.

The differentiator is not just intelligence — it is **voice-first, language-native engagement** through VIRA, a multilingual AI co-pilot embedded in the vehicle. It is not just prediction — it is a **dual-brain diagnostic engine** (COGNOS) that fuses XGBoost ML with manufacturer rulebooks to deliver both predictive and preventative maintenance schedules. And it is not just analytics — it is a **self-improving system** through a reinforcement learning feedback loop that gets smarter with every service journey completed.

**Built for EY's 2026 Automotive AI Competition, in partnership with Mahindra & Mahindra and Hero MotoCorp.**

---

## Core Vision

### Problem Statement

Vehicle maintenance in India is almost entirely reactive. Owners ignore or fail to understand dashboard warnings. Service centres schedule jobs based on fixed intervals, not actual vehicle condition. Manufacturers release product quality advisories months after a fault pattern has spread across thousands of vehicles in the field.

This causes three compounding failures:
1. **Owners** face unexpected breakdowns, expensive emergency repairs, and safety risks
2. **Service Centres** experience unpredictable demand, wrong parts on hand, and wasted technician time
3. **Manufacturers** lack real-time fleet intelligence to catch quality defects early and issue timely corrective actions

### Problem Impact

- Reactive maintenance costs **3-5× more** than planned preventative maintenance
- Unexpected breakdowns are a top cause of road accidents linked to vehicle failure
- Warranty claims for Mahindra and Hero MotoCorp reach crore-scale figures annually from faults that intelligent monitoring could have caught weeks earlier
- Hindi and Marathi-speaking owners (majority of Mahindra/Hero customers) are underserved by English-only digital service interfaces

### Why Existing Solutions Fall Short

| Existing Approach | Gap |
|------------------|-----|
| OBD-II dashboard alerts | Reactive, not predictive — alerts appear after fault, not before |
| Fixed service interval reminders | Rule-based only, ignores actual sensor condition |
| Manufacturer fleet reports | Retrospective (weeks-old data), no real-time pattern detection |
| Current service centre apps | No intelligence — just booking calendars with no diagnostic link |
| Telematics platforms | Data collected but no action layer; no owner conversation interface |

None of these approaches close the **full loop**: from prediction → owner engagement → booking → parts preparation → service completion → learning.

### Proposed Solution

A **12-agent AI platform** orchestrated by NEXUS (the Master Agent) that:

1. **Monitors** live vehicle telemetry (temperature, brake wear, oil levels, battery voltage, DTCs)
2. **Predicts** part failures via XGBoost ML tuned on tabular sensor data (COGNOS — Brain 1)
3. **Cross-references** predictions against manufacturer service rule books (COGNOS — Brain 2)
4. **Classifies severity** (Critical / High / Medium / Monitor) and dispatches the right agents
5. **Engages owners** through VIRA — a voice-first multilingual AI co-pilot in their preferred language
6. **Books appointments** through the Concierge Scheduler, coordinated by Operations Commander
7. **Ensures parts availability** through Inventory Oracle and Parts Dispatch Coordinator
8. **Responds to crises** through GUARDIAN — locating help centres and surfacing emergency contacts in seconds
9. **Secures all data flows** through SENTINEL — enforcing role-based UEBA with a zero-transfer policy
10. **Learns from every journey** through the Loyalty Loop's reinforcement learning feedback to NEXUS

### Key Differentiators

| Differentiator | Description |
|----------------|-------------|
| 🎙️ **Voice-first multilingual AI** | VIRA speaks Hindi, English, Marathi — designed for Rahul, not Silicon Valley |
| 🔬 **Dual-brain diagnostics** | ML prediction + rulebook cross-reference = higher confidence, explainable results |
| 🧠 **Orchestrated multi-agent system** | LangGraph state machine handles 12 agents simultaneously, with human approval gates for irreversible actions |
| 🛡️ **Built-in UEBA security** | SENTINEL enforces role-based data siloing — Owner ≠ Service Centre ≠ Manufacturer data |
| 🔄 **Self-improving RL loop** | Dispatch decisions improve over time as satisfaction data feeds back into NEXUS |
| 🚨 **Live crisis response** | GUARDIAN activated within seconds of Critical event, not minutes |
| 🌐 **Manufacturer fleet intelligence** | Fleet-wide anonymised heatmaps and RCA/CAPA for quality engineers — in real-time |

---

## Target Users

### Primary Users

#### 🚗 Persona 1: Rahul — The Daily Commuter Owner
**Profile:** 34-year-old professional, drives his Mahindra XUV for daily commute (60 km/day). Non-technical, Hindi-English bilingual. Busy schedule, often ignores warning lights because he doesn't know what they mean and can't afford to lose the car during the week.

**Problem Experience:**
- Receives cryptic dashboard alerts he doesn't understand
- Call to service centre puts him on hold; booking requires knowing which service to request
- Discovered a serious brake issue only when a mechanic spotted it during an unrelated visit
- Emotionally: anxious about unexpected costs, guilty about ignoring the alerts

**What success looks like for Rahul:**
> "VIRA told me my brake pads needed attention in three weeks, helped me book Saturday morning at my usual service centre, and confirmed when the part was in stock. I didn't have to think about it."

**Primary engagement agent:** VIRA, Prescient Guardian, Concierge Scheduler

---

#### 🔧 Persona 2: Priya — The Service Centre Operations Manager
**Profile:** 29-year-old, manages booking, roster, and inventory at a Mahindra-authorised service centre in Pune. Technically capable, under pressure to reduce walk-in overflow and improve appointment utilisation.

**Problem Experience:**
- Customers arrive without appointments for urgent issues, disrupting the day
- Parts stockouts discovered only when a technician starts the job
- No advance intelligence on what issues the next week's appointments will bring
- Emotional: constant firefighting, never feeling in control of the floor

**What success looks like for Priya:**
> "The dashboard shows me Monday's appointments, the parts pre-ordered for each, which tech is assigned, and any INCOMING slots that still need assignment. I can plan Sunday night instead of scrambling Monday morning."

**Primary engagement agent:** Operations Commander, Inventory Oracle

---

#### 🏭 Persona 3: Arjun — The Manufacturer Quality Engineer
**Profile:** 41-year-old quality engineer at Hero MotoCorp HQ in Delhi. Tracks warranty claims, monitors field defect rates, and initiates CAPA processes.  Has access to aggregate data but the data is always weeks old.

**Problem Experience:**
- Learns about a batch defect from warranty claims — three weeks after customers started complaining
- No real-time signal from the field; relies on dealership reports that arrive monthly
- CAPA processes are reactive, not predictive

**What success looks like for Arjun:**
> "Fleet Intelligence showed me a brake pad failure cluster emerging in coastal cities — 6 vehicles in 12 days, same model, same supplier batch. We caught it before it hit 50 vehicles. RCA + CAPA raised before the first warranty claim."

**Primary engagement agent:** Fleet Intelligence

---

### Secondary Users

| Role | Engagement |
|------|-----------|
| **Platform Admins / EY Judges** | NEXUS dashboards, SENTINEL audit logs, system health views |
| **Emergency responders** | Crisis event context from GUARDIAN (location, vehicle details) |

---

### User Journey — Rahul's Predictive Maintenance Journey

```
Telemetry → NEXUS classifies HIGH severity (brake wear 72%)
         → Dispatches COGNOS (diagnosis: 18 days to failure, rulebook: DUE_SOON)
         → Dispatches VIRA: voice call in Hindi, plain-language explanation, slot options
         → Rahul approves Tuesday 9am, Pune Service Centre
         → Concierge Scheduler confirms slot → NEXUS alerts Operations Commander
         → Inventory Oracle confirms brake pads in stock
         → Operations Commander assigns Tech Santosh + Bay 2
         → Service complete → NEXUS triggers Loyalty Loop
         → VIRA captures satisfaction, RL update to NEXUS dispatch policy
```

---

## Success Metrics

### User Success

| User | Key Outcome Metric | Target |
|------|-------------------|--------|
| Rahul (Owner) | Owner approves maintenance booking through VIRA | ≥ 70% of HIGH/CRITICAL alerts result in confirmed bookings |
| Rahul (Owner) | Awareness of issue before breakdown | 0 surprise breakdowns for active platform users |
| Priya (Ops Manager) | Parts availability at appointment time | ≥ 95% of appointments have parts confirmed before service day |
| Arjun (Engineer) | Time to identify emerging fleet pattern | Pattern detected within 7 days (vs. current 30+ days) |

### Business Objectives

1. **Demonstrate EY evaluation dominance**: Score ≥ 85/100 across Technical Design (40%), Innovation (30%), and Business Impact (30%)
2. **Prove commercial readiness**: End-to-end demo of Critical event → GUARDIAN → booking → resolution in < 5 minutes real-time
3. **Manufacturer ROI narrative**: Show CAPA triggered before warranty claim filed — quantify avoidable warranty cost
4. **Owner trust**: Demonstrate that Rahul successfully books and completes a service in a live voice interaction without a single screen touch

### Key Performance Indicators

| KPI | Measurement | Target |
|-----|-------------|--------|
| Diagnostic prediction accuracy | ML model precision on brake/battery/engine failure | ≥ 80% precision @ 21-day window |
| Owner engagement rate | % alerts converted to bookings via VIRA | ≥ 65% |
| End-to-end journey time | Alert → booked appointment (confirmed) | < 10 minutes |
| Crisis response time | CRITICAL event → GUARDIAN options displayed | < 5 seconds |
| Fleet pattern detection | Days from first fault to pattern alert | ≤ 7 days |
| Satisfaction score | Post-service rating (1-5 via Loyalty Loop) | ≥ 4.0 average |
| SENTINEL clean rate | % sessions with zero data boundary violations | 100% |

### Evaluation-Aligned Metrics (EY Competition)

| Criterion | Weight | Primary Evidence |
|-----------|--------|-----------------|
| Technical Design | 40% | LangGraph agent architecture, XGBoost accuracy, SENTINEL UEBA implementation |
| Innovation | 30% | VIRA voice-first in Hindi, crisis simulation, dual-brain diagnostic fusion |
| Business Impact | 30% | Fleet heatmap demo, CAPA ROI narrative, owner engagement funnel |

---

## MVP Scope

### Core Features (Demo-Ready Priority)

| # | Feature | Agents | Priority |
|---|---------|--------|----------|
| 1 | Real-time telemetry ingestion & severity classification | NEXUS | 🔴 P0 |
| 2 | Dual-brain diagnostic engine (ML + rulebook) | COGNOS | 🔴 P0 |
| 3 | Voice owner alert + approval gate in English/Hindi | VIRA | 🔴 P0 |
| 4 | Service appointment booking flow | Concierge Scheduler | 🔴 P0 |
| 5 | Crisis response — nearest centre + emergency contacts | GUARDIAN | 🔴 P0 |
| 6 | UEBA audit log + role boundary enforcement | SENTINEL | 🔴 P0 |
| 7 | Service centre appointment dashboard | Operations Commander | 🟠 P1 |
| 8 | Inventory availability check per appointment | Inventory Oracle | 🟠 P1 |
| 9 | Fleet heatmap + pattern detection | Fleet Intelligence | 🟠 P1 |
| 10 | Post-service feedback + RL loop | Loyalty Loop | 🟡 P2 |
| 11 | Parts pre-order from manufacturer warehouse | Parts Dispatch | 🟡 P2 |
| 12 | Proactive Medium-severity advance notice calls | Prescient Guardian | 🟡 P2 |

### Out of Scope for MVP

- Live vehicle OBD-II hardware integration (mock telematics API used for demo)
- Multi-centre geographic routing beyond demo city (Pune)
- Actual payment processing for parts orders
- Full mobile app (Next.js web dashboard only for MVP)
- Production ElevenLabs TTS billing (demo API key usage)
- Real-time GPS tracking (simulated lat/lng for GUARDIAN demo)

### MVP Success Criteria

This MVP is considered successful when it can:

1. ✅ Accept a mock telemetry event and classify severity within 2 seconds
2. ✅ Produce a COGNOS dual-brain diagnosis report with fusion severity and feature importance
3. ✅ VIRA deliver a voice alert and collect an owner booking approval in under 60 seconds
4. ✅ GUARDIAN respond to a Critical event with 3 nearest service centres within 5 seconds
5. ✅ SENTINEL audit log show zero cross-role data violations for the full demo journey
6. ✅ Operations Commander show pre-seeded appointment + inventory dashboard to Priya persona

### Future Vision (Phase 2 — Post-Competition)

| Capability | Description |
|------------|-------------|
| **Live OBD-II integration** | Direct vehicle sensor stream via Bluetooth / cellular dongle |
| **WhatsApp & SMS channel** | Extend VIRA conversations to WhatsApp for non-app users |
| **City-scale GUARDIAN routing** | Real-time geolocation across full Mahindra / Hero service network |
| **Fleet manufacturer SaaS** | Arjun's Fleet Intelligence as a standalone subscription analytics product |
| **Insurance integration** | Predictive health score shared with vehicle insurer for dynamic premium |
| **RL model in production** | Loyalty Loop data trained on real service outcomes for live dispatch optimisation |
| **Marathi full-stack rollout** | Complete language parity with ElevenLabs Marathi voice model |

---

## Technical Architecture Summary

| Layer | Technology |
|-------|-----------|
| Orchestration | LangGraph state machine |
| Backend | FastAPI (Python) |
| LLM | GPT-4o / Gemini |
| ML Prediction | XGBoost + scikit-learn |
| Frontend | Next.js dashboard |
| Voice (TTS) | ElevenLabs API |
| Real-time events | WebSockets |
| Database | PostgreSQL |

**12 Agents:**
NEXUS (orchestrator), VIRA (owner voice), COGNOS (diagnostics), GUARDIAN (crisis), SENTINEL (security), COMMANDER (operations), CONCIERGE (scheduling), ORACLE (inventory), FLEET (manufacturer analytics), DISPATCH (parts logistics), PRESCIENT (proactive alerts), LOOP (feedback + RL)

