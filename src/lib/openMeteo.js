const GEO_BASE = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_BASE = 'https://api.open-meteo.com/v1/forecast'

const WEATHER_LABELS = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Light freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail'
}

export function weatherCodeLabel(code) {
  if (code == null) return 'Unknown'
  return WEATHER_LABELS[code] ?? `Weather code ${code}`
}

export async function searchCities(name) {
  const url = new URL(GEO_BASE)
  url.searchParams.set('name', name)
  url.searchParams.set('count', '8')
  url.searchParams.set('language', 'en')
  url.searchParams.set('format', 'json')

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Geocoding request failed (${res.status})`)
  }
  const data = await res.json()
  const results = Array.isArray(data?.results) ? data.results : []
  return results.map((r) => ({
    id: String(r.id),
    name: r.name,
    country: r.country,
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude
  }))
}

export async function fetchForecast({ latitude, longitude }) {
  const url = new URL(FORECAST_BASE)
  url.searchParams.set('latitude', String(latitude))
  url.searchParams.set('longitude', String(longitude))
  url.searchParams.set('current', 'temperature_2m,weather_code,wind_speed_10m')
  url.searchParams.set('daily', 'temperature_2m_max,temperature_2m_min,weather_code')
  url.searchParams.set('timezone', 'auto')

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Forecast request failed (${res.status})`)
  }
  const data = await res.json()

  const current = data?.current
  const daily = data?.daily

  const days = Array.isArray(daily?.time) ? daily.time.map((time, i) => ({
    time,
    tmax: daily?.temperature_2m_max?.[i],
    tmin: daily?.temperature_2m_min?.[i],
    weatherCode: daily?.weather_code?.[i]
  })) : []

  return {
    timezone: data?.timezone,
    current: {
      time: current?.time,
      temperature: current?.temperature_2m,
      weatherCode: current?.weather_code,
      windSpeed: current?.wind_speed_10m
    },
    days
  }
}
