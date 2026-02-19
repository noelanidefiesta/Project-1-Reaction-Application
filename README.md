# Weather Finder (Open-Meteo)

A front-end-only React app that lets users search for a city, view current conditions + a 7-day forecast, and save favorite cities.

## User goal

I want to quickly check current weather and the week ahead for any city without creating an account or dealing with ads.

## Features

- City search using Open-Meteo Geocoding
- Current conditions + 7-day forecast
- Favorites stored in the browser (localStorage)
- Client-side routing with React Router
- Loading + error states for network requests

## Tech

- React
- React Router
- Vite
- Vitest + React Testing Library

## Setup

1. Install dependencies

```bash
npm install
```

2. Run the dev server

```bash
npm run dev
```

3. Run tests

```bash
npm test
```

4. Build for production (optional)

```bash
npm run build
npm run preview
```

## External API

This project uses the free, no-auth Open-Meteo APIs.

### Geocoding (city search)

- Endpoint: `https://geocoding-api.open-meteo.com/v1/search`
- Example: `?name=Brooklyn&count=5&language=en&format=json`

### Forecast

- Endpoint: `https://api.open-meteo.com/v1/forecast`
- Example params:
  - `latitude`, `longitude`
  - `current=temperature_2m,weather_code,wind_speed_10m`
  - `daily=temperature_2m_max,temperature_2m_min,weather_code`
  - `timezone=auto`

## Known issues / notes

- Favorites are stored per browser and do not sync across devices.
- If Open-Meteo is temporarily rate-limited or unavailable, the app will show an error state.
