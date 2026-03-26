import asyncio
import json
from unittest.mock import AsyncMock, patch
from collections import namedtuple

Response = namedtuple('Response', ['content'])

async def main():
    from agents.manual_agent import run_manual_agent
    
    with patch("agents.manual_agent.ChatOllama") as MockChatOllama:
        mock_instance = MockChatOllama.return_value
        # Mock ainvoke to return a fake JSON response
        mock_instance.ainvoke = AsyncMock(return_value=Response('{"response": "Tire pressure is 35 PSI."}'))
        
        try:
            res = await run_manual_agent("What is the tire pressure?", [])
            print("SUCCESS:")
            print(res)
        except Exception as e:
            print("ERROR:")
            print(e)
            import traceback
            traceback.print_exc()

if __name__ == "__main__":
    asyncio.run(main())
