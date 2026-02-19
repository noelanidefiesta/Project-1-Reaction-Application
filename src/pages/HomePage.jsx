import React from 'react'
import SearchForm from '../components/SearchForm.jsx'
import Loading from '../components/Loading.jsx'
import ErrorBanner from '../components/ErrorBanner.jsx'
import CityResultCard from '../components/CityResultCard.jsx'
import { searchCities } from '../lib/openMeteo.js'
import { loadFavorites, toggleFavorite, isFavorite } from '../lib/favorites.js'

export default function HomePage() {
  const [query, setQuery] = React.useState('')
  const [results, setResults] = React.useState([])
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState('')
  const [favorites, setFavorites] = React.useState(() => loadFavorites())

  async function handleSearch() {
    const q = query.trim()
    if (q.length < 2) return
    setLoading(true)
    setError('')
    setResults([])

    try {
      const cities = await searchCities(q)
      setResults(cities)
      if (cities.length === 0) setError('No results. Try a different city name.')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  function handleToggleFavorite(city) {
    const next = toggleFavorite(favorites, city)
    setFavorites(next)
  }

  return (
    <div className="stack">
      <h1>Search for a city</h1>
      <p className="muted">
        Type a city name, pick a result, and see current conditions plus a 7-day forecast.
      </p>

      <SearchForm
        value={query}
        onChange={setQuery}
        onSubmit={handleSearch}
        disabled={loading}
      />

      <ErrorBanner message={error} />
      {loading ? <Loading label="Searching..." /> : null}

      {results.length > 0 ? (
        <div className="stack">
          <h2>Results</h2>
          {results.map((city) => (
            <CityResultCard
              key={city.id}
              city={city}
              isFav={isFavorite(favorites, city)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}
