function DropletIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2s7 8.2 7 13a7 7 0 1 1-14 0c0-4.8 7-13 7-13Z"
        fill="#38BDF8"
      />
    </svg>
  )
}
function WindIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 8h11a3 3 0 1 0-3-3M3 16h14a3 3 0 1 1-3 3M3 12h17a2.5 2.5 0 1 0-2.5-2.5"
        stroke="#38BDF8"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
function GaugeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="13" r="8" stroke="#38BDF8" strokeWidth="2" />
      <line
        x1="12"
        y1="13"
        x2="16"
        y2="9"
        stroke="#38BDF8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line x1="12" y1="3" x2="12" y2="5" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
function EyeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"
        stroke="#38BDF8"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="3" fill="#38BDF8" />
    </svg>
  )
}
function UvIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="5" fill="#38BDF8" />
      <g stroke="#38BDF8" strokeWidth="2" strokeLinecap="round">
        <line x1="12" y1="1" x2="12" y2="4" />
        <line x1="12" y1="20" x2="12" y2="23" />
        <line x1="1" y1="12" x2="4" y2="12" />
        <line x1="20" y1="12" x2="23" y2="12" />
      </g>
    </svg>
  )
}
function ThermoIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="10" y="3" width="4" height="12" rx="2" stroke="#38BDF8" strokeWidth="2" />
      <circle cx="12" cy="18" r="3" fill="#38BDF8" />
    </svg>
  )
}

export default function WeatherStats({ data, unit, convert }) {
  const stats = [
    { label: 'Humidity', value: `${data.humidity}%`, icon: <DropletIcon /> },
    { label: 'Wind Speed', value: `${data.windSpeed} km/h`, icon: <WindIcon /> },
    { label: 'Pressure', value: `${data.pressure} hPa`, icon: <GaugeIcon /> },
    { label: 'Visibility', value: `${data.visibility} km`, icon: <EyeIcon /> },
    { label: 'UV Index', value: `${data.uvIndex}`, icon: <UvIcon /> },
    { label: 'Feels Like', value: `${convert(data.feelsLikeC)}°${unit}`, icon: <ThermoIcon /> },
  ]

  return (
    <section className="stats-grid">
      {stats.map((stat, i) => (
        <div className="stat-card glass" key={stat.label} style={{ animationDelay: `${i * 0.05}s` }}>
          <div className="stat-icon">{stat.icon}</div>
          <p className="stat-label">{stat.label}</p>
          <p className="stat-value">{stat.value}</p>
        </div>
      ))}
    </section>
  )
}
