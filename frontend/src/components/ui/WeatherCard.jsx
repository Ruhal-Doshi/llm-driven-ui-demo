import './WeatherCard.css'

const WeatherCard = ({ temperature, condition, location, humidity }) => {
  const getWeatherEmoji = (condition) => {
    const conditionLower = condition.toLowerCase()
    if (conditionLower.includes('sun')) return '☀️'
    if (conditionLower.includes('rain')) return '🌧️'
    if (conditionLower.includes('cloud')) return '☁️'
    if (conditionLower.includes('snow')) return '❄️'
    if (conditionLower.includes('storm')) return '⛈️'
    return '🌤️'
  }

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h3>📍 {location}</h3>
      </div>
      <div className="weather-body">
        <div className="weather-icon">
          {getWeatherEmoji(condition)}
        </div>
        <div className="weather-temp">
          <span className="temp-value">{temperature}</span>
          <span className="temp-unit">°F</span>
        </div>
        <div className="weather-condition">{condition}</div>
        {humidity && (
          <div className="weather-humidity">
            💧 Humidity: {humidity}%
          </div>
        )}
      </div>
    </div>
  )
}

export default WeatherCard
