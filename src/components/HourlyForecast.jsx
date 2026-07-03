import WeatherIcon from './WeatherIcon.jsx'

export default function HourlyForecast({ hourly, unit, convert }) {
  return (
    <section className="section-block">
      <h2 className="section-title">Hourly Forecast</h2>
      <div className="hourly-scroll">
        {hourly.map((hour) => (
          <div className="hourly-card glass" key={hour.time}>
            <p className="hourly-time">{hour.time}</p>
            <WeatherIcon name={hour.icon} size={30} />
            <p className="hourly-temp">
              {convert(hour.tempC)}°{unit}
            </p>
            {hour.rainProb !== undefined && (
              <p className="hourly-rain">{hour.rainProb}%</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
