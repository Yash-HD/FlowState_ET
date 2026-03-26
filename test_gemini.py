import os
import asyncio
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage
from dotenv import load_dotenv

load_dotenv()

async def test_gemini():
    api_key = os.getenv("GEMINI_API_KEY")
    print(f"Testing Gemini API key: {api_key[:10]}...")
    
    try:
        llm = ChatGoogleGenerativeAI(
            model="gemini-2.0-flash",
            google_api_key=api_key,
            temperature=0.7,
        )
        print("Invoking Gemini...")
        response = await llm.ainvoke([HumanMessage(content="Describe the color blue in one sentence.")])
        print("Response received:")
        print(response.content)
    except Exception as e:
        print(f"Error occurred: {e}")

if __name__ == "__main__":
    asyncio.run(test_gemini())
