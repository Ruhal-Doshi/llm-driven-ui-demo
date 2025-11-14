from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
import json
import asyncio
from typing import AsyncGenerator
import os

app = FastAPI(title="LLM-Driven UI Backend")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load component definitions
def load_component_definitions():
    components_path = os.path.join(os.path.dirname(__file__), "..", "components.json")
    with open(components_path, "r") as f:
        return json.load(f)

COMPONENTS = load_component_definitions()


async def generate_llm_response(message: str) -> AsyncGenerator[str, None]:
    """
    Strategy 1: Simulates LLM streaming response with markdown and embedded JSON components.
    In production, this would call an actual LLM API (OpenAI, Anthropic, etc.)
    """
    
    # Example response with markdown and component
    response_parts = [
        "Let me help you with that.\n\n",
        "Here's a weather card for you:\n\n",
        "```json\n",
        json.dumps({
            "component": "WeatherCard",
            "props": {
                "temperature": 72,
                "condition": "Sunny",
                "location": "San Francisco",
                "humidity": 65
            }
        }, indent=2),
        "\n```\n\n",
        "The weather looks great today! Here's more information:\n\n",
        "```json\n",
        json.dumps({
            "component": "InfoCard",
            "props": {
                "title": "Weather Tip",
                "content": "Perfect day for outdoor activities!",
                "type": "info"
            }
        }, indent=2),
        "\n```\n\n",
        "Is there anything else you'd like to know?"
    ]
    
    for part in response_parts:
        await asyncio.sleep(0.1)  # Simulate streaming delay
        yield part


async def generate_json_blocks(message: str) -> AsyncGenerator[str, None]:
    """
    Strategy 2: Simulates LLM streaming response as JSON array blocks.
    Each block is a separate JSON object that gets streamed one at a time.
    """
    
    # Example response as JSON blocks
    blocks = [
        {
            "type": "text",
            "content": "Here is the stock information you requested: "
        },
        {
            "type": "component",
            "name": "StockChart",
            "props": {
                "ticker": "TSLA",
                "timeRange": "1Y",
                "currentPrice": 242.84,
                "change": +5.23,
                "changePercent": +2.2
            }
        },
        {
            "type": "text",
            "content": "As you can see, the 1-year trend has been volatile. "
        },
        {
            "type": "component",
            "name": "InfoCard",
            "props": {
                "title": "Market Analysis",
                "content": "Tesla stock has shown strong momentum in recent months with increased delivery numbers.",
                "type": "success"
            }
        },
        {
            "type": "text",
            "content": "\n\nWould you like more detailed analysis?"
        }
    ]
    
    for block in blocks:
        await asyncio.sleep(0.2)  # Simulate streaming delay
        yield json.dumps(block) + "\n"


@app.get("/")
async def root():
    return {"message": "LLM-Driven UI Backend", "status": "running"}


@app.get("/components")
async def get_components():
    """Return available component definitions"""
    return COMPONENTS


@app.get("/chat/stream")
async def chat_stream(message: str = "Hello"):
    """Strategy 1: Stream LLM response as markdown with embedded JSON components"""
    return StreamingResponse(
        generate_llm_response(message),
        media_type="text/plain",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no"
        }
    )


@app.get("/chat/stream-json")
async def chat_stream_json(message: str = "Hello"):
    """Strategy 2: Stream LLM response as JSON array blocks"""
    return StreamingResponse(
        generate_json_blocks(message),
        media_type="application/x-ndjson",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no"
        }
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
