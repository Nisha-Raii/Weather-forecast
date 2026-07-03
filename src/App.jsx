import { useState, useEffect, useMemo } from 'react'
import Header from './components/Header.jsx'
import WeatherHero from './components/WeatherHero.jsx'
import WeatherStats from './components/WeatherStats.jsx'
import HourlyForecast from './components/HourlyForecast.jsx'
import WeeklyForecast from './components/WeeklyForecast.jsx'
import { searchCity, fetchWeather, processWeatherData } from './services/weatherApi.js'

export default function App() {
  const [unit, setUnit] = useState('C')
  const [query, setQuery] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadWeather('Kathmandu')
  }, [])

  async function loadWeather(city) {
    setLoading(true)
    setError(null)
    try {
      const geo = await searchCity(city)
      const data = await fetchWeather(geo.latitude, geo.longitude)
      setWeather({ geo, data })
    } catch (err) {
      setError(err.message)
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  function handleSearch(value) {
    const trimmed = value.trim()
    if (trimmed) loadWeather(trimmed)
  }

  const data = useMemo(() => {
    if (!weather) return null
    return processWeatherData(weather.geo, weather.data)
  }, [weather])

  const convert = useMemo(() => {
    return (celsius) => (unit === 'C' ? celsius : Math.round((celsius * 9) / 5 + 32))
  }, [unit])

  return (
    <div className="app-shell">
      <div className="bg-blob blob-one" />
      <div className="bg-blob blob-two" />
      <div className="bg-blob blob-three" />

      <div className="app-container">
        <Header
          query={query}
          setQuery={setQuery}
          onSearch={handleSearch}
          unit={unit}
          setUnit={setUnit}
        />

        {error && (
          <div className="not-found-banner">{error}</div>
        )}

        {loading && (
          <div className="loading-container">
            <div className="spinner" />
            <p className="loading-text">Loading weather data...</p>
          </div>
        )}

        {data && !loading && (
          <main className="main-grid">
            <WeatherHero data={data} unit={unit} convert={convert} />
            <WeatherStats data={data} unit={unit} convert={convert} />
            <HourlyForecast hourly={data.hourly} unit={unit} convert={convert} />
            <WeeklyForecast weekly={data.weekly} unit={unit} convert={convert} />
          </main>
        )}

        <footer className="app-footer">
          Powered by Open-Meteo API &middot; Weather Forecast
        </footer>
      </div>
    </div>
  )
}
