import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import ComponentRenderer from './ComponentRenderer'

const MessageRenderer = ({ content }) => {
  const [elements, setElements] = useState([])

  useEffect(() => {
    parseContent(content)
  }, [content])

  const parseContent = (text) => {
    const parsed = []
    const componentRegex = /```json\n([\s\S]*?)\n```/g
    let lastIndex = 0
    let match

    while ((match = componentRegex.exec(text)) !== null) {
      // Add text before the component
      if (match.index > lastIndex) {
        const markdownText = text.substring(lastIndex, match.index)
        if (markdownText.trim()) {
          parsed.push({ type: 'markdown', content: markdownText })
        }
      }

      // Parse and add component
      try {
        const componentData = JSON.parse(match[1])
        if (componentData.component && componentData.props) {
          parsed.push({ type: 'component', data: componentData })
        }
      } catch (error) {
        console.error('Failed to parse component JSON:', error)
        parsed.push({ type: 'markdown', content: match[0] })
      }

      lastIndex = match.index + match[0].length
    }

    // Add remaining text
    if (lastIndex < text.length) {
      const remainingText = text.substring(lastIndex)
      if (remainingText.trim()) {
        parsed.push({ type: 'markdown', content: remainingText })
      }
    }

    setElements(parsed)
  }

  return (
    <div className="message-renderer">
      {elements.map((element, index) => {
        if (element.type === 'markdown') {
          return (
            <ReactMarkdown key={index}>
              {element.content}
            </ReactMarkdown>
          )
        } else if (element.type === 'component') {
          return (
            <ComponentRenderer
              key={index}
              name={element.data.component}
              props={element.data.props}
            />
          )
        }
        return null
      })}
    </div>
  )
}

export default MessageRenderer
