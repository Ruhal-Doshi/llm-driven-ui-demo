import { useState } from 'react'
import ChatInterface from './components/ChatInterface'
import './App.css'

function App() {
  const [activeStrategy, setActiveStrategy] = useState('markdown')

  return (
    <div className="App">
      <header className="App-header">
        <h1>🤖 LLM-Driven UI Demo</h1>
        <p>Two strategies for rendering dynamic UI components</p>
      </header>

      <div className="strategy-tabs">
        <button 
          className={`tab ${activeStrategy === 'markdown' ? 'active' : ''}`}
          onClick={() => setActiveStrategy('markdown')}
        >
          Strategy 1: Markdown + JSON
        </button>
        <button 
          className={`tab ${activeStrategy === 'json' ? 'active' : ''}`}
          onClick={() => setActiveStrategy('json')}
        >
          Strategy 2: JSON Blocks
        </button>
      </div>

      <div className="strategy-description">
        {activeStrategy === 'markdown' ? (
          <p>
            📝 <strong>Markdown + JSON:</strong> LLM streams markdown text with embedded JSON code blocks 
            that define components. Natural for conversational responses.
          </p>
        ) : (
          <p>
            🔷 <strong>JSON Blocks:</strong> LLM streams newline-delimited JSON objects. 
            Each object specifies either text or a component with props. More structured.
          </p>
        )}
      </div>

      <ChatInterface strategy={activeStrategy} />
    </div>
  )
}

export default App
