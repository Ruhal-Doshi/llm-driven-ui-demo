# LLM-Driven UI Demo Project

This project demonstrates two different strategies for LLM-driven UI rendering where the backend streams content that gets parsed and rendered as dynamic components in the frontend.

## Architecture

### Backend (Python)
- FastAPI-based REST API
- Two streaming endpoints for different strategies
- Component definitions shared with frontend

### Frontend (React + Vite)
- Vite + React setup
- Dual-strategy implementation with tabbed interface
- Two parsers: one for markdown+JSON, one for JSON blocks
- Renders predefined components based on LLM instructions

## Strategies

### Strategy 1: Markdown + Embedded JSON

The LLM generates markdown with embedded JSON code blocks that specify components.

**Backend Endpoint:** `/chat/stream`

**Example Stream:**
````markdown
Here's your weather information:

```json
{
  "component": "WeatherCard",
  "props": {
    "temperature": 72,
    "condition": "Sunny",
    "location": "San Francisco"
  }
}
```

The weather looks great today!
````

**Advantages:**
- Natural for conversational responses
- Supports rich text formatting via markdown
- Easy to read and debug
- LLM can provide context around components

### Strategy 2: JSON Blocks (Newline-Delimited JSON)

The LLM streams newline-delimited JSON objects. Each object specifies either text or a component.

**Backend Endpoint:** `/chat/stream-json`

**Example Stream:**
```json
{"type": "text", "content": "Here is the stock information you requested: "}
{"type": "component", "name": "StockChart", "props": {"ticker": "TSLA", "timeRange": "1Y"}}
{"type": "text", "content": "As you can see, the 1-year trend has been volatile."}
```

**Advantages:**
- More structured and predictable
- Easier to parse programmatically
- Clear separation between text and components
- Better for complex UI orchestration

## Getting Started

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
python main.py
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Available Components

The demo includes several predefined components:

1. **WeatherCard** - Displays weather information with emoji icons
2. **InfoCard** - Shows info/warning/success/error messages
3. **ChartCard** - Renders bar/line/pie charts
4. **ButtonGroup** - Action buttons
5. **StockChart** - Stock price information with trend chart

All components are defined in `components.json` which is shared between backend and frontend.
