import os
from pathlib import Path
from typing import Optional
import json

from langchain_ollama import ChatOllama
from langchain_core.messages import HumanMessage, SystemMessage, AIMessage

# We reuse the Sarvam TTS function from vira_agent
from agents.vira_agent import _generate_sarvam_audio

BASE_DIR = Path(__file__).resolve().parent.parent.parent
DATA_DIR = BASE_DIR / "data"

def _read_manual() -> str:
    """Read the service manual text file into memory."""
    filepath = DATA_DIR / "service_manual.txt"
    if not filepath.exists():
        return "Service Manual not found."
    with open(filepath, "r", encoding="utf-8") as f:
        return f.read()

async def run_manual_agent(message: str, history: Optional[list] = None) -> dict:
    """
    RAG-based agent that strictly queries the provided service manual.
    """
    try:
        manual_content = _read_manual()
        
        llm = ChatOllama(
            model="llama3:8b",
            temperature=0.1  # Low temp for factual RAG
        )
        
        system_prompt = f"""You are the 'My Car' Owner's Manual AI.
You are a highly knowledgeable technical assistant that helps vehicle owners understand their car's maintenance guidelines.

STRICT RULES:
1. You MUST derive your answers EXCLUSIVELY from the provided [SERVICE MANUAL] text.
2. If the user asks a question that is NOT covered by the rules in the [SERVICE MANUAL], you must reply: "I'm sorry, that information is not covered in your vehicle's service manual."
3. Reply in 1-2 SHORT sentences ONLY. Never exceed 2 sentences.
4. Do NOT make up facts, specifications, or intervals.

[SERVICE MANUAL]
{manual_content}"""

        messages = [SystemMessage(content=system_prompt)]
        
        if history:
            for msg in history[-4:]:
                if msg.get("role") == "user":
                    messages.append(HumanMessage(content=msg.get("content", "")))
                elif msg.get("role") == "assistant":
                    messages.append(AIMessage(content=msg.get("content", "")))
                    
        messages.append(HumanMessage(content=message))
        
        response = await llm.ainvoke(messages)
        reply_text = response.content.strip()

        audio_b64 = _generate_sarvam_audio(reply_text)

        from datetime import datetime
        return {
            "agent": "MANUAL",
            "response": reply_text,
            "audio_base64": audio_b64,
            "timestamp": datetime.utcnow().isoformat() + "Z"
        }
    except Exception as e:
        print(f"[MANUAL AGENT] Error: {e}")
        from datetime import datetime
        return {
            "agent": "MANUAL",
            "response": f"Error: {str(e)}",
            "audio_base64": None,
            "timestamp": datetime.utcnow().isoformat() + "Z"
        }
