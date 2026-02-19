import React from 'react'
import CityResultCard from '../components/CityResultCard.jsx'
import { loadFavorites, toggleFavorite } from '../lib/favorites.js'

export default function FavoritesPage() {
  const [favorites, setFavorites] = React.useState(() => loadFavorites())

  function handleToggle(city) {
    const next = toggleFavorite(favorites, city)
    setFavorites(next)
  }

  return (
    <div className="stack">
      <h1>Favorites</h1>
      <p className="muted">Save cities you check often. Favorites are stored in your browser.</p>

      {favorites.length === 0 ? (
        <div className="card">
          <div className="muted">No favorites yet. Search for a city and tap Favorite.</div>
        </div>
      ) : (
        <div className="stack">
          {favorites.map((city) => (
            <CityResultCard
              key={city.id}
              city={city}
              isFav={true}
              onToggleFavorite={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  )
}
