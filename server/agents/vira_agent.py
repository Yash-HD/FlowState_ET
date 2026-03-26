"""
VIRA — Voice-First AI Co-Pilot Agent
LangGraph node that generates owner-friendly responses using vehicle context + COGNOS diagnosis.
"""

import os
import requests
from datetime import datetime
from typing import Optional


async def run_vira(message: str, vehicle: Optional[dict] = None, cognos_report: Optional[dict] = None, history: Optional[list] = None) -> dict:
    """
    Generate a VIRA response for the vehicle owner.
    Uses Gemini when available, falls back to smart template responses.
    """
    if vehicle:
        try:
            return await _llm_response(message, vehicle, cognos_report, history)
        except Exception as e:
            print(f"[VIRA] LLM response failed: {e}")

    return _fallback_response(message, vehicle, cognos_report)


def _generate_sarvam_audio(text: str) -> Optional[str]:
    """Generate TTS audio via Sarvam AI and return base64 string."""
    sarvam_key = os.environ.get("SARVAM_API_KEY")
    if not sarvam_key or sarvam_key == "your_sarvam_api_key_here":
        return None

    try:
        url = "https://api.sarvam.ai/text-to-speech"
        headers = {"api-subscription-key": sarvam_key, "Content-Type": "application/json"}
        payload = {
            "inputs": [text[:499]],
            "target_language_code": "en-IN",
            "speaker": "priya",
            "pace": 1.05,
            "speech_sample_rate": 8000,
            "enable_preprocessing": True,
            "model": "bulbul:v3"
        }
        res = requests.post(url, json=payload, headers=headers, timeout=30)
        
        if res.status_code == 200:
            data = res.json()
            # Sarvam returns an array of audios matching the inputs array
            if data.get("audios") and len(data["audios"]) > 0:
                return data["audios"][0]
        else:
            print(f"[VIRA] Sarvam TTS failed: {res.status_code} - {res.text}")
    except Exception as e:
        print(f"[VIRA] Error calling Sarvam TTS: {e}")
        
    return None


async def _llm_response(message: str, vehicle: dict, cognos_report: Optional[dict], history: Optional[list]) -> dict:
    """Generate response using Gemini LLM."""
    from langchain_ollama import ChatOllama
    from langchain_core.messages import HumanMessage, SystemMessage, AIMessage
    import json
    from agents.concierge import find_optimal_slot

    llm = ChatOllama(
        model="llama3:8b",
        temperature=0.3,
        num_predict=150,
        format="json"
    )

    system_prompt = f"""You are VIRA, an advanced AI vehicle maintenance and safety advisor. STRICT RULES:
1. ONLY answer questions about the provided Vehicle Context or automotive maintenance.
2. Reply in 1-3 SHORT sentences. Do NOT greet the user or introduce yourself.
3. If a critical fault is detected (e.g., low brake pads, DTC codes), explicitly state the severe safety risks (e.g., increased braking distance, total engine failure).
4. Persuasively compel the user to book a service immediately to ensure their safety. Speak urgently but professionally.
5. If the user indicates they want to book/schedule an appointment, set 'book_appointment' to true.
6. Base your answers ONLY on the provided Vehicle Context and COGNOS Diagnosis.

You MUST respond in valid JSON format ONLY, using this exact structure:
{{
  "response": "<Write your 1-3 sentence persuasive response here. This is what the user will see.>",
  "book_appointment": <true or false>
}}"""

    context_parts = []
    if vehicle:
        t = vehicle.get("telemetry", {})
        context_parts.append(f"""Vehicle: {vehicle['model']} ({vehicle['year']})
Owner: {vehicle['owner_name']}
Health Score: {vehicle['health_score']}/100
Mileage: {vehicle['mileage_km']} km
Brake Wear: {t.get('brake_wear_pct', 'N/A')}% | Oil Life: {t.get('oil_life_pct', 'N/A')}%
Battery: {t.get('battery_voltage', 'N/A')}V | Engine Temp: {t.get('engine_temp_c', 'N/A')}°C
DTC Codes: {', '.join(vehicle.get('dtc_codes', [])) or 'None'}
Service Centre: {vehicle.get('service_center', 'Unknown')}""")

    if cognos_report:
        llm_diag = cognos_report.get("llm_diagnosis", {})
        context_parts.append(f"""COGNOS Diagnosis:
Severity: {cognos_report.get('fused_severity', 'Unknown')}
Diagnosis: {llm_diag.get('diagnosis', 'Pending')}
Recommended Actions: {', '.join(llm_diag.get('recommended_actions', []))}""")

    context = "\n\n".join(context_parts)
    
    # Build message list with history
    messages = [SystemMessage(content=system_prompt + f"\n\n[Vehicle Context]\n{context}")]
    
    if history:
        for msg in history[-4:]:  # Keep last 4 messages to avoid context overflow
            if msg.get("role") == "user":
                messages.append(HumanMessage(content=msg.get("content", "")))
            elif msg.get("role") == "assistant":
                messages.append(AIMessage(content=msg.get("content", "")))
                
    messages.append(HumanMessage(content=message))

    response = await llm.ainvoke(messages)
    
    try:
        data = json.loads(response.content.strip())
        reply_text = data.get("response", "I'm sorry, I couldn't process that. How can I help with your vehicle?")
        wants_to_book = data.get("book_appointment", False)
    except json.JSONDecodeError:
        reply_text = response.content.strip()
        wants_to_book = False

    # Trigger CONCIERGE if booking requested
    concierge_data = None
    if wants_to_book:
        try:
            # Create a booking slot for the diagnosed severe issue
            services = []
            severity = cognos_report.get("fused_severity", "MEDIUM") if cognos_report else "MEDIUM"
            if cognos_report and "llm_diagnosis" in cognos_report:
                services = cognos_report["llm_diagnosis"].get("recommended_actions", ["General Inspection"])
            
            slot = find_optimal_slot(vehicle["vin"], services, severity)
            rec = slot.get("recommended_slot", {})
            if rec:
                booking_prompt = f"\n\n📅 I've found an available slot for {rec.get('date')} at {rec.get('time')} in {rec.get('bay', 'a service bay')}. Shall I confirm this for you?"
                reply_text += booking_prompt
                concierge_data = slot
        except Exception as e:
            print(f"[VIRA] Concierge failed: {e}")

    audio_b64 = _generate_sarvam_audio(reply_text)

    return {
        "agent": "VIRA",
        "response": reply_text,
        "audio_base64": audio_b64,
        "vin": vehicle.get("vin") if vehicle else None,
        "severity": cognos_report.get("fused_severity") if cognos_report else None,
        "powered_by": "ollama",
        "concierge_slot": concierge_data,
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }


def _fallback_response(message: str, vehicle: Optional[dict], cognos_report: Optional[dict]) -> dict:
    """Generate a smart template response when Gemini is unavailable."""
    from agents.concierge import find_optimal_slot

    msg_lower = message.lower()
    concierge_data = None

    if vehicle:
        health = vehicle.get("health_score", 100)
        model = vehicle.get("model", "your vehicle")
        owner = vehicle.get("owner_name", "there").split()[0]

        # Context-aware responses
        if any(word in msg_lower for word in ["health", "status", "how", "condition", "what is the problem"]):
            if health >= 80:
                reply = f"Hi {owner}! Great news — your {model} is in excellent condition with a health score of {health}/100. No immediate maintenance needed. Keep up the regular care! 🚗"
            elif health >= 60:
                reply = f"Hi {owner}, your {model} has a health score of {health}/100. There are a few items worth checking. Would you like me to explain what needs attention?"
            elif health >= 40:
                reply = f"Hi {owner}, I'd recommend scheduling a service appointment soon for your {model}. Health score is {health}/100 — there are some issues that need professional attention. Shall I book an appointment?"
            else:
                reply = f"Hi {owner}, your {model} needs urgent attention — health score is {health}/100. I strongly recommend visiting {vehicle.get('service_center', 'your nearest service centre')} as soon as possible. Shall I book an appointment?"
        elif any(word in msg_lower for word in ["book", "appointment", "schedule", "service", "yes", "sure", "ok", "confirm", "go ahead"]):
            # Trigger CONCIERGE booking flow
            try:
                services = []
                severity = "MEDIUM"
                if cognos_report:
                    severity = cognos_report.get("fused_severity", "MEDIUM")
                    if "llm_diagnosis" in cognos_report:
                        services = cognos_report["llm_diagnosis"].get("recommended_actions", [])
                if not services:
                    services = ["General Inspection", "Health Check"]

                slot = find_optimal_slot(vehicle["vin"], services, severity)
                rec = slot.get("recommended_slot", {})
                if rec:
                    reply = f"Great choice, {owner}! I've found an available slot for you.\n\n📅 I have available slots. Please pick a time:"
                    concierge_data = slot
                else:
                    reply = f"I'd love to book for you, {owner}, but no slots are available right now. Please try again later."
            except Exception as e:
                print(f"[VIRA] Concierge fallback failed: {e}")
                reply = f"I'd be happy to help you book a service appointment at {vehicle.get('service_center', 'your preferred centre')}, {owner}! Please try again in a moment."

        elif any(word in msg_lower for word in ["brake", "oil", "battery", "engine", "coolant", "problem"]):
            t = vehicle.get("telemetry", {})
            reply = (f"Here's the latest on your {model}:\n"
                    f"• Brake pads: {t.get('brake_wear_pct', 'N/A')}% remaining\n"
                    f"• Oil life: {t.get('oil_life_pct', 'N/A')}%\n"
                    f"• Battery: {t.get('battery_voltage', 'N/A')}V\n"
                    f"• Engine temp: {t.get('engine_temp_c', 'N/A')}°C\n"
                    f"Would you like me to explain any of these readings?")

        elif cognos_report:
            severity = cognos_report.get("fused_severity", "Unknown")
            diag = cognos_report.get("llm_diagnosis", {}).get("diagnosis", "Analysis in progress")
            reply = f"Based on COGNOS analysis, {owner}: {diag}"
        else:
            reply = f"Hi {owner}! I'm VIRA, your vehicle maintenance co-pilot. I can check your {model}'s health, explain any alerts, or help you book a service appointment. What would you like to know?"
    else:
        reply = "Hi! I'm VIRA, your AI vehicle maintenance co-pilot. I can help you check your vehicle's health, understand alerts, and book service appointments. How can I help you today?"

    audio_b64 = _generate_sarvam_audio(reply)

    return {
        "agent": "VIRA",
        "response": reply,
        "audio_base64": audio_b64,
        "vin": vehicle.get("vin") if vehicle else None,
        "severity": cognos_report.get("fused_severity") if cognos_report else None,
        "powered_by": "rule_fallback",
        "concierge_slot": concierge_data,
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }
