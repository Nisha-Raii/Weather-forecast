import WeatherIcon from './WeatherIcon.jsx'

function formatDateTime(timezone) {
  try {
    const options = {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: timezone,
      timeZoneName: 'short',
    }
    return new Intl.DateTimeFormat('en-US', options).format(new Date())
  } catch {
    const now = new Date()
    const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    return `${dateStr} · ${timeStr}`
  }
}

export default function WeatherHero({ data, unit, convert }) {
  return (
    <section className="hero-card glass fade-in">
      <div className="hero-left">
        <p className="hero-location">
          {data.city}, <span>{data.country}</span>
        </p>
        <p className="hero-datetime">{formatDateTime(data.timezone)}</p>

        <div className="hero-temp-row">
          <span className="hero-temp">{convert(data.tempC)}°</span>
          <span className="hero-unit">{unit}</span>
        </div>

        <p className="hero-condition">{data.condition}</p>
        <p className="hero-description">{data.description}</p>
      </div>

      <div className="hero-right">
        <div className="hero-icon-float">
          <WeatherIcon name={data.icon} size={140} />
        </div>
        <div className="hero-glow" />
      </div>
    </section>
  )
}
