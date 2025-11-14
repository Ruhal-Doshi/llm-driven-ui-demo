import './InfoCard.css'

const InfoCard = ({ title, content, type = 'info' }) => {
  const getTypeConfig = (type) => {
    const configs = {
      info: { icon: 'ℹ️', color: '#3498db' },
      warning: { icon: '⚠️', color: '#f39c12' },
      success: { icon: '✅', color: '#2ecc71' },
      error: { icon: '❌', color: '#e74c3c' },
    }
    return configs[type] || configs.info
  }

  const config = getTypeConfig(type)

  return (
    <div className="info-card" style={{ borderLeft: `4px solid ${config.color}` }}>
      <div className="info-card-header">
        <span className="info-card-icon">{config.icon}</span>
        <h4 className="info-card-title">{title}</h4>
      </div>
      <div className="info-card-content">{content}</div>
    </div>
  )
}

export default InfoCard
