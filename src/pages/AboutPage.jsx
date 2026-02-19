import React from 'react'

export default function AboutPage() {
  return (
    <div className="stack">
      <h1>About this project</h1>
      <div className="card">
        <p>
          This app is a front-end-only React prototype that fetches live weather data from the Open-Meteo API.
        </p>
        <ul>
          <li>Search for a city using Open-Meteo Geocoding</li>
          <li>View current conditions and a 7-day forecast</li>
          <li>Save favorites (stored in localStorage)</li>
        </ul>
        <p className="muted">
          This project uses client-side routing with React Router and includes loading and error states for network requests.
        </p>
      </div>
    </div>
  )
}
