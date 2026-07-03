import WeatherIcon from './WeatherIcon.jsx'

export default function WeeklyForecast({ weekly, unit, convert }) {
  return (
    <section className="section-block">
      <h2 className="section-title">5-Day Forecast</h2>
      <div className="weekly-list glass">
        {weekly.map((day, i) => (
          <div
            className={`weekly-row ${i !== weekly.length - 1 ? 'weekly-row-divider' : ''}`}
            key={day.day}
          >
            <span className="weekly-day">{day.day}</span>
            <span className="weekly-icon">
              <WeatherIcon name={day.icon} size={26} />
            </span>
            <span className="weekly-condition">{day.condition}</span>
            <span className="weekly-temps">
              <span className="weekly-min">
                {convert(day.minC)}°{unit}
              </span>
              <span className="weekly-sep">/</span>
              <span className="weekly-max">
                {convert(day.maxC)}°{unit}
              </span>
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
