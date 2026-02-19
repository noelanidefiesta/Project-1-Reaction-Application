const KEY = 'openmeteo:favorites:v1'

export function loadFavorites() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const data = JSON.parse(raw)
    if (!Array.isArray(data)) return []
    return data
  } catch {
    return []
  }
}

export function saveFavorites(favorites) {
  localStorage.setItem(KEY, JSON.stringify(favorites))
}

export function isFavorite(favorites, city) {
  return favorites.some((c) => c.id === city.id)
}

export function toggleFavorite(favorites, city) {
  const exists = isFavorite(favorites, city)
  const next = exists ? favorites.filter((c) => c.id !== city.id) : [city, ...favorites]
  saveFavorites(next)
  return next
}
