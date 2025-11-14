import { useState, useRef, useEffect } from 'react'
import MessageRenderer from './MessageRenderer'
import JsonBlockRenderer from './JsonBlockRenderer'
import './ChatInterface.css'

const ChatInterface = ({ strategy = 'markdown' }) => {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Clear messages when strategy changes
  useEffect(() => {
    setMessages([])
  }, [strategy])

  const handleSend = async () => {
    if (!input.trim() || isStreaming) return

    const userMessage = input.trim()
    setInput('')
    
    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    
    // Start streaming assistant response
    setIsStreaming(true)
    const assistantMessage = { role: 'assistant', content: '', isStreaming: true, strategy }
    setMessages(prev => [...prev, assistantMessage])

    const endpoint = strategy === 'markdown' 
      ? `/chat/stream?message=${encodeURIComponent(userMessage)}`
      : `/chat/stream-json?message=${encodeURIComponent(userMessage)}`

    try {
      const response = await fetch(`http://localhost:8000${endpoint}`)
      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        
        setMessages(prev => {
          const newMessages = [...prev]
          const lastMessage = newMessages[newMessages.length - 1]
          lastMessage.content += chunk
          return newMessages
        })
      }

      // Mark streaming as complete
      setMessages(prev => {
        const newMessages = [...prev]
        const lastMessage = newMessages[newMessages.length - 1]
        lastMessage.isStreaming = false
        return newMessages
      })
    } catch (error) {
      console.error('Streaming error:', error)
      setMessages(prev => {
        const newMessages = [...prev]
        const lastMessage = newMessages[newMessages.length - 1]
        lastMessage.content = 'Error: Failed to connect to backend. Make sure the backend server is running on port 8000.'
        lastMessage.isStreaming = false
        return newMessages
      })
    } finally {
      setIsStreaming(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="chat-interface">
      <div className="messages-container">
        {messages.map((message, index) => (
          <div key={index} className={`message ${message.role}`}>
            <div className="message-header">
              {message.role === 'user' ? '👤 You' : '🤖 Assistant'}
            </div>
            <div className="message-content">
              {message.role === 'assistant' && message.strategy === 'json' ? (
                <JsonBlockRenderer content={message.content} />
              ) : (
                <MessageRenderer content={message.content} />
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-container">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message... (Press Enter to send)"
          disabled={isStreaming}
          rows={3}
        />
        <button 
          onClick={handleSend} 
          disabled={isStreaming || !input.trim()}
        >
          {isStreaming ? 'Sending...' : 'Send'}
        </button>
      </div>
    </div>
  )
}

export default ChatInterface
