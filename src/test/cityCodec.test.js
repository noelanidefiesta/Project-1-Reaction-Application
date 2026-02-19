import { describe, it, expect } from 'vitest'
import { encodeCity, decodeCity } from '../lib/cityCodec.js'

describe('cityCodec', () => {
  it('encodes and decodes city payload', () => {
    const city = { id: 1, name: 'Test', country: 'US', admin1: 'NY', latitude: 40.7, longitude: -74.0 }
    const encoded = encodeCity(city)
    const decoded = decodeCity(encoded)

    expect(decoded.name).toBe('Test')
    expect(decoded.latitude).toBe(40.7)
    expect(decoded.longitude).toBe(-74.0)
  })

  it('throws on invalid payload', () => {
    expect(() => decodeCity(encodeURIComponent('{"name":"Bad"}'))).toThrow()
  })
})
