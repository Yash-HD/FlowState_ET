import asyncio
from agents.manual_agent import run_manual_agent

async def main():
    res = await run_manual_agent("What is the recommended tire pressure?")
    print(res)

if __name__ == "__main__":
    asyncio.run(main())
