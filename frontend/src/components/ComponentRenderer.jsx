import WeatherCard from './ui/WeatherCard'
import InfoCard from './ui/InfoCard'
import ChartCard from './ui/ChartCard'
import ButtonGroup from './ui/ButtonGroup'
import StockChart from './ui/StockChart'

// Component registry - maps component names to actual components
const COMPONENT_MAP = {
  WeatherCard,
  InfoCard,
  ChartCard,
  ButtonGroup,
  StockChart,
}

const ComponentRenderer = ({ name, props }) => {
  const Component = COMPONENT_MAP[name]

  if (!Component) {
    console.warn(`Component "${name}" not found in registry`)
    return (
      <div style={{ 
        padding: '1rem', 
        background: '#ff000020', 
        borderRadius: '8px',
        color: '#ff6b6b'
      }}>
        ⚠️ Unknown component: {name}
      </div>
    )
  }

  return (
    <div style={{ margin: '1rem 0' }}>
      <Component {...props} />
    </div>
  )
}

export default ComponentRenderer
