import React from 'react'
import { Link } from 'react-router-dom'
import { encodeCity } from '../lib/cityCodec.js'

export default function CityResultCard({ city, isFav, onToggleFavorite }) {
  const to = `/city/${encodeCity(city)}`
  const subtitleParts = [city.admin1, city.country].filter(Boolean)
  const subtitle = subtitleParts.join(', ')

  return (
    <div className="card card-row">
      <div>
        <div className="card-title">
          <Link to={to} className="city-link">{city.name}</Link>
        </div>
        <div className="card-subtitle">{subtitle}</div>
      </div>
      <div className="row-actions">
        <Link to={to} className="button secondary">View</Link>
        <button type="button" className="button" onClick={() => onToggleFavorite(city)}>
          {isFav ? 'Unfavorite' : 'Favorite'}
        </button>
      </div>
    </div>
  )
}
