import React from 'react'
import { useParams, Link } from 'react-router-dom'
import Loading from '../components/Loading.jsx'
import ErrorBanner from '../components/ErrorBanner.jsx'
import { decodeCity, encodeCity } from '../lib/cityCodec.js'
import { loadFavorites, toggleFavorite, isFavorite } from '../lib/favorites.js'
import { fetchForecast, weatherCodeLabel } from '../lib/openMeteo.js'

function formatTemp(t) {
  if (typeof t !== 'number') return '—'
  return `${Math.round(t)}°C`
}

export default function CityPage() {
  const { cityId } = useParams()
  const [city, setCity] = React.useState(null)
  const [forecast, setForecast] = React.useState(null)
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState('')
  const [favorites, setFavorites] = React.useState(() => loadFavorites())

  React.useEffect(() => {
    let active = true

    async function run() {
      setLoading(true)
      setError('')
      setForecast(null)

      try {
        const decoded = decodeCity(cityId)
        if (!active) return
        setCity(decoded)

        const data = await fetchForecast(decoded.latitude, decoded.longitude)
        if (!active) return
        setForecast(data)
      } catch (e) {
        if (!active) return
        setError(e instanceof Error ? e.message : 'Something went wrong.')
      } finally {
        if (!active) return
        setLoading(false)
      }
    }

    run()
    return () => { active = false }
  }, [cityId])

  function handleToggleFavorite() {
    if (!city) return
    const next = toggleFavorite(favorites, city)
    setFavorites(next)
  }

  if (loading) return <Loading label="Loading forecast..." />

  return (
    <div className="stack">
      <div className="row space-between">
        <div>
          <h1>{city ? city.name : 'City'}</h1>
          <div className="muted">
            {[city?.admin1, city?.country].filter(Boolean).join(', ')}
          </div>
        </div>
        <div className="row-actions">
          <button type="button" className="button" onClick={handleToggleFavorite} disabled={!city}>
            {city && isFavorite(favorites, city) ? 'Unfavorite' : 'Favorite'}
          </button>
          <Link to="/" className="button secondary">New search</Link>
        </div>
      </div>

      <ErrorBanner message={error} />

      {forecast ? (
        <div className="stack">
          <div className="card">
            <div className="card-title">Current</div>
            <div className="grid-3">
              <div>
                <div className="metric">{formatTemp(forecast.current.temperature)}</div>
                <div className="muted">Temperature</div>
              </div>
              <div>
                <div className="metric">{weatherCodeLabel(forecast.current.weatherCode)}</div>
                <div className="muted">Conditions</div>
              </div>
              <div>
                <div className="metric">
                  {typeof forecast.current.windSpeed === 'number' ? `${Math.round(forecast.current.windSpeed)} km/h` : '—'}
                </div>
                <div className="muted">Wind</div>
              </div>
            </div>
          </div>

          <div className="stack">
            <h2>7-day forecast</h2>
            <div className="stack">
              {forecast.days.map((d) => (
                <div key={d.time} className="card card-row">
                  <div>
                    <div className="card-title">{d.time}</div>
                    <div className="card-subtitle">{weatherCodeLabel(d.weatherCode)}</div>
                  </div>
                  <div className="row">
                    <div className="pill">High: {formatTemp(d.tmax)}</div>
                    <div className="pill">Low: {formatTemp(d.tmin)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="muted">
            Shareable link: <code>/city/{encodeCity(city)}</code>
          </div>
        </div>
      ) : null}
    </div>
  )
}
