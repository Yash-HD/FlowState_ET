# ADS-EY — Demo Flow Script

> A step-by-step demo walkthrough showcasing the full predictive maintenance journey across all three dashboards.

---

## Pre-Demo Checklist

1. Run `npm run dev` — confirm both frontend (`:3000`) and backend (`:8000`) are up
2. Open `http://localhost:3000` in Chrome
3. Ensure the terminal shows `7 agents active` on the health endpoint

---

## Act 1: Vehicle Owner — Rahul Sharma 🚗

**Login as:** `owner` (Rahul Sharma — VIN001MAHXUV700A)

### What to Show

1. **Home Screen** — Health score (62%), telemetry gauges (oil life, brake wear, battery, engine temp)
2. **Critical Alert** — COGNOS AI detected brake pad wear at 32% with cylinder misfire (P0301)
3. **Book Service** — Click "Book Saturday Morning" → appointment created → confirmation toast
4. **Speak to VIRA** — Tap the floating "Speak to VIRA" button → voice/text interaction
   - Ask: *"What's wrong with my car?"*
   - VIRA responds with COGNOS-powered diagnosis
5. **My Car** tab — VIN, mileage, tire pressures, owner details
6. **Service** tab — Service history, upcoming appointments

### Key Talking Points
- COGNOS dual-brain: rule engine + Gemini LLM fusion
- VIRA voice agent: context-aware, pulls from real telemetry
- One-tap booking flows through to Service Center

---

## Act 2: Service Center Manager — Priya Menon 🔧

**Switch to:** `service_manager` (use the role switcher at bottom-left)

### What to Show

1. **Dashboard** — KPI cards (today's jobs, tech utilization, bay capacity), live appointment timeline
2. **Schedule** tab — Gantt-style schedule grid, VIRA Queue sidebar with incoming appointments
   - Point out: Rahul's booking appears here automatically
3. **Inventory** tab — Parts list with stock levels, critical alerts (Radiator Assembly at 2 units)
4. **Technicians** tab — Skills matrix, availability, current jobs

### Key Talking Points
- COMMANDER agent auto-assigns technicians based on skills and availability
- VIRA Queue shows incoming owner bookings in real-time
- Inventory Oracle flags low-stock parts before they run out

---

## Act 3: Manufacturer — Arjun Patel 🏭

**Switch to:** `manufacturer`

### What to Show

1. **Fleet Overview** — India map with regional health tints (North = worst), city markers with pulse
2. **KPI Bar** — Total vehicles, active faults, fleet health, CAPA status
3. **Predictive Intelligence** panel — Fleet events with severity indicators
4. **CAPA Tracker** — Recall candidates, deployment percentages
5. **Supply Chain** tab — Parts demand by region, supplier performance

### Key Talking Points
- FLEET agent detects failure patterns (brake wear cluster in North region)
- India map visualizes geographic concentration of issues
- Manufacturer sees patterns before they become recalls

---

## Act 4: Agent Orchestration Demo (Terminal) 🤖

Open a second terminal and run these commands:

```bash
# 1. Full NEXUS Pipeline — watch all agents fire in sequence
curl -s -X POST http://localhost:8000/api/nexus/run \
  -H "Content-Type: application/json" \
  -d '{"vin":"VIN004MAHSCOR01C","role":"owner","message":"Is my car safe to drive?"}' \
  | python3 -m json.tool

# Show: classify_severity → COGNOS → human_approval_gate → VIRA → COMMANDER

# 2. COGNOS Dual-Brain Diagnosis
curl -s -X POST http://localhost:8000/api/nexus/diagnose \
  -H "Content-Type: application/json" \
  -d '{"vin":"VIN001MAHXUV700A"}' | python3 -m json.tool

# 3. Fleet Pattern Detection
curl -s http://localhost:8000/api/fleet/patterns | python3 -m json.tool

# 4. SENTINEL Audit Trail
curl -s http://localhost:8000/api/sentinel/audit | python3 -m json.tool

# 5. Agent Status
curl -s http://localhost:8000/api/agents/status | python3 -m json.tool
```

### Key Talking Points
- LangGraph StateGraph routes by severity (CRITICAL → full pipeline, LOW → feedback loop)
- Human-in-the-loop approval gates for critical actions
- SENTINEL logs every agent action for audit compliance
- All 7 agents work in concert — no single point of failure

---

## Closing Summary

| Feature | Demo Proof |
|---------|-----------|
| Predictive maintenance | COGNOS detects brake failure 2 weeks early |
| Voice-first UX | VIRA conversation with real vehicle context |
| Cross-dashboard sync | Owner booking → Service Center queue |
| Fleet intelligence | Pattern detection across 10 vehicles |
| Agent orchestration | NEXUS pipeline: 5 agents in sequence |
| Audit compliance | SENTINEL logs every action |

---

*Total demo time: ~8 minutes*
