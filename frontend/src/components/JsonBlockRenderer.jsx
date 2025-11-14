import { useEffect, useState } from 'react'
import ComponentRenderer from './ComponentRenderer'

const JsonBlockRenderer = ({ content }) => {
  const [blocks, setBlocks] = useState([])

  useEffect(() => {
    parseJsonBlocks(content)
  }, [content])

  const parseJsonBlocks = (text) => {
    const parsed = []
    const lines = text.split('\n').filter(line => line.trim())
    
    for (const line of lines) {
      try {
        const block = JSON.parse(line)
        parsed.push(block)
      } catch (error) {
        console.error('Failed to parse JSON block:', error)
      }
    }
    
    setBlocks(parsed)
  }

  return (
    <div className="json-block-renderer">
      {blocks.map((block, index) => {
        if (block.type === 'text') {
          return (
            <span key={index} style={{ whiteSpace: 'pre-wrap' }}>
              {block.content}
            </span>
          )
        } else if (block.type === 'component') {
          return (
            <ComponentRenderer
              key={index}
              name={block.name}
              props={block.props}
            />
          )
        }
        return null
      })}
    </div>
  )
}

export default JsonBlockRenderer
