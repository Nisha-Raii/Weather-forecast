const GEO_BASE = 'https://geocoding-api.open-meteo.com/v1/search'
const WTHR_BASE = 'https://api.open-meteo.com/v1/forecast'

const WEATHER = {
  0:  { condition: 'Clear Sky',        icon: 'sun',      desc: 'Clear skies with plenty of sunshine' },
  1:  { condition: 'Mostly Sunny',     icon: 'sun',      desc: 'Mostly sunny with a few passing clouds' },
  2:  { condition: 'Partly Cloudy',    icon: 'cloud-sun', desc: 'A mix of clouds and sun throughout the day' },
  3:  { condition: 'Mostly Cloudy',    icon: 'cloud',    desc: 'Cloudy skies with limited sunshine' },
  45: { condition: 'Fog',              icon: 'fog',      desc: 'Foggy conditions limiting visibility' },
  48: { condition: 'Fog',              icon: 'fog',      desc: 'Freezing fog with icy patches' },
  51: { condition: 'Light Drizzle',    icon: 'rain',     desc: 'Light drizzle falling this morning' },
  53: { condition: 'Moderate Drizzle', icon: 'rain',     desc: 'Moderate drizzle making things damp' },
  55: { condition: 'Dense Drizzle',    icon: 'rain',     desc: 'Dense drizzle reducing visibility' },
  56: { condition: 'Freezing Drizzle', icon: 'rain',     desc: 'Freezing drizzle creating icy surfaces' },
  57: { condition: 'Freezing Drizzle', icon: 'rain',     desc: 'Freezing drizzle with hazardous conditions' },
  61: { condition: 'Light Rain',       icon: 'rain',     desc: 'Light rain expected throughout the day' },
  63: { condition: 'Rain',             icon: 'rain',     desc: 'Moderate rainfall with wet conditions' },
  65: { condition: 'Heavy Rain',       icon: 'rain',     desc: 'Heavy rainfall expected today' },
  66: { condition: 'Freezing Rain',    icon: 'rain',     desc: 'Freezing rain making travel hazardous' },
  67: { condition: 'Freezing Rain',    icon: 'rain',     desc: 'Heavy freezing rain with hazardous travel' },
  71: { condition: 'Light Snow',       icon: 'snow',     desc: 'Light snowfall expected today' },
  73: { condition: 'Snow',             icon: 'snow',     desc: 'Moderate snowfall with accumulation' },
  75: { condition: 'Heavy Snow',       icon: 'snow',     desc: 'Heavy snowfall accumulating quickly' },
  77: { condition: 'Snow Grains',      icon: 'snow',     desc: 'Snow grains falling from the sky' },
  80: { condition: 'Rain Showers',     icon: 'rain',     desc: 'Rain showers moving through the area' },
  81: { condition: 'Rain Showers',     icon: 'rain',     desc: 'Moderate rain showers expected' },
  82: { condition: 'Rain Showers',     icon: 'rain',     desc: 'Heavy rain showers with downpours' },
  85: { condition: 'Snow Showers',     icon: 'snow',     desc: 'Snow showers sweeping through the area' },
  86: { condition: 'Snow Showers',     icon: 'snow',     desc: 'Heavy snow showers with rapid accumulation' },
  95: { condition: 'Thunderstorm',     icon: 'storm',    desc: 'Thunderstorms with lightning activity expected' },
  96: { condition: 'Thunderstorm',     icon: 'storm',    desc: 'Thunderstorms with a chance of hail' },
  99: { condition: 'Thunderstorm',     icon: 'storm',    desc: 'Severe thunderstorms with hail possible' },
}

function getWeather(code) {
  return WEATHER[code] || WEATHER[0]
}

function iconForCode(code, isDay) {
  if (isDay === 0) {
    if (code === 0 || code === 1) return 'moon'
    if (code === 2) return 'cloud-sun'
  }
  return getWeather(code).icon
}

function formatHour(isoTime) {
  const h = parseInt(isoTime.slice(11, 13))
  return `${h % 12 || 12} ${h >= 12 ? 'PM' : 'AM'}`
}

export async function searchCity(query) {
  const url = `${GEO_BASE}?name=${encodeURIComponent(query)}&count=1&language=en&format=json`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Unable to search for city. Try again later.')
  const data = await res.json()
  if (!data.results || data.results.length === 0) {
    throw new Error('City not found. Try another location.')
  }
  return data.results[0]
}

export async function fetchWeather(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl,visibility,uv_index,is_day',
    hourly: 'temperature_2m,weather_code,precipitation_probability,relative_humidity_2m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: 5,
    cell_selection: 'land',
  })
  const res = await fetch(`${WTHR_BASE}?${params}`)
  if (!res.ok) throw new Error('Unable to fetch weather data. Try again later.')
  return res.json()
}

export function processWeatherData(geoResult, weatherResult) {
  const current = weatherResult.current
  const hourly = weatherResult.hourly
  const daily = weatherResult.daily

  const weather = getWeather(current.weather_code)

  const hourlyData = hourly.time.slice(0, 24).map((time, i) => {
    const hour = parseInt(time.slice(11, 13))
    const code = hourly.weather_code[i]
    return {
      time: formatHour(time),
      icon: iconForCode(code, hour >= 6 && hour < 18 ? 1 : 0),
      tempC: Math.round(hourly.temperature_2m[i]),
      rainProb: hourly.precipitation_probability[i],
    }
  })

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

  const weeklyData = daily.time.map((date, i) => {
    const w = getWeather(daily.weather_code[i])
    return {
      day: i === 0 ? 'Today' : dayNames[new Date(date + 'T12:00:00').getDay()],
      icon: w.icon,
      condition: w.condition,
      minC: Math.round(daily.temperature_2m_min[i]),
      maxC: Math.round(daily.temperature_2m_max[i]),
    }
  })

  function val(v) {
    return v != null ? Math.round(v) : '--'
  }

  return {
    city: geoResult.name,
    country: geoResult.country || '',
    tempC: Math.round(current.temperature_2m),
    condition: weather.condition,
    description: weather.desc,
    icon: iconForCode(current.weather_code, current.is_day),
    feelsLikeC: current.apparent_temperature != null ? Math.round(current.apparent_temperature) : Math.round(current.temperature_2m),
    humidity: current.relative_humidity_2m ?? '--',
    windSpeed: val(current.wind_speed_10m),
    pressure: val(current.pressure_msl),
    visibility: current.visibility != null ? (current.visibility < 1000 ? '<1' : Math.round(current.visibility / 1000)) : '--',
    uvIndex: current.uv_index != null ? Math.round(current.uv_index) : '--',
    hourly: hourlyData,
    weekly: weeklyData,
    timezone: weatherResult.timezone,
  }
}
