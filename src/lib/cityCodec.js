export function encodeCity(city) {
  const payload = JSON.stringify({
    id: city.id,
    name: city.name,
    country: city.country,
    admin1: city.admin1,
    latitude: city.latitude,
    longitude: city.longitude
  })
  return encodeURIComponent(payload)
}

export function decodeCity(encoded) {
  const raw = decodeURIComponent(encoded)
  const data = JSON.parse(raw)
  if (typeof data?.latitude !== 'number' || typeof data?.longitude !== 'number') {
    throw new Error('Invalid city data in URL')
  }
  return data
}
