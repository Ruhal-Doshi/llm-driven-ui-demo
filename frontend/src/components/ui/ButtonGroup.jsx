import './ButtonGroup.css'

const ButtonGroup = ({ buttons }) => {
  const handleButtonClick = (action) => {
    console.log('Button clicked:', action)
    // In a real app, this would trigger the action
    alert(`Action triggered: ${action}`)
  }

  return (
    <div className="button-group">
      {buttons.map((button, index) => (
        <button
          key={index}
          className="action-button"
          onClick={() => handleButtonClick(button.action || button.label)}
        >
          {button.label}
        </button>
      ))}
    </div>
  )
}

export default ButtonGroup
