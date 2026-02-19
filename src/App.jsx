import React from 'react'
import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import CityPage from './pages/CityPage.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import AboutPage from './pages/AboutPage.jsx'

function Layout({ children }) {
  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="brand-title">Weather Finder</div>
          <div className="brand-subtitle">Powered by Open-Meteo</div>
        </div>
        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            end
          >
            Search
          </NavLink>
          <NavLink to="/favorites" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Favorites
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            About
          </NavLink>
        </nav>
      </header>
      <main className="main">
        {children}
      </main>
      <footer className="footer">
        <span>Data from Open-Meteo and Open-Meteo Geocoding.</span>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/city/:cityId" element={<CityPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
