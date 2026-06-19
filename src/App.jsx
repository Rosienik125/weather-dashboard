import { useState, useEffect } from 'react'

function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://api.open-meteo.com/v1/forecast?latitude=21.17&longitude=72.83&current_weather=true')
      .then(response => response.json())
      .then(data => {
        setWeather(data.current_weather)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <h1>Loading weather data...</h1>
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Live Weather Dashboard</h1>
      <h2>Surat, Gujarat</h2>
      <p>Temperature: {weather.temperature}°C</p>
      <p>Wind Speed: {weather.windspeed} km/h</p>
    </div>
  )
}

export default App