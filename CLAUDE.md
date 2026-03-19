# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Dev Commands

```bash
npm run dev          # Start Vite dev server (localhost:5173)
npm run build        # TypeScript compile + Vite bundle
npx tsc --noEmit    # Type checking only
```

## Project Structure

```
src/services/        → API clients (iss.ts, weather.ts, crypto.ts, hackernews.ts)
src/charts/          → ECharts visualization modules (each with init + update functions)
src/types/           → Shared TypeScript type definitions
src/main.ts          → Application orchestrator (init, refresh intervals, state management)
src/style.css        → Global dark-theme styles
index.html           → HTML entry point
```

## Architecture

Each API service module exports a fetch function that returns typed data:
- `fetchISSPosition()` → `ISSPosition`
- `fetchWeatherForCities()` → `WeatherData[]`
- `fetchCryptoData()` → `CryptoData[]`
- `fetchTopStories(count)` → `HackerNewsStory[]`

Each chart module exports two functions:
- `init(domElement)` → Creates and returns an ECharts instance
- `update(chartInstance, data, ...)` → Updates the chart with new data

Main.ts wires everything together:
1. Initializes all chart instances into DOM containers
2. Fetches initial data from all APIs in parallel
3. Updates charts with the data
4. Sets up refresh intervals (ISS: 5s, Weather: 10min, Crypto: 30s, HN: 5min)
5. Updates status indicators based on API success/failure

## Key Patterns

- **No authentication**: All APIs are free and require no API keys.
- **CORS proxy**: ISS API (open-notify.org) uses `https://api.allorigins.win/raw?url=` proxy to bypass CORS restrictions.
- **Dark theme**: ECharts theme is configured manually via `textStyle`, `backgroundColor`, etc. (no external theme file).
- **Error handling**: All fetch functions catch errors, log warnings, and return empty/null gracefully.
- **Responsive design**: CSS Grid switches from 2x2 to 1x4 layout on tablets/mobile.
- **Status indicators**: Four color-coded dots in header show real-time API connection status (green = active, red = error).

## Main Dependencies

- **echarts** (v6): Charting library
- **typescript** (v5.9): Type checking
- **vite** (v8): Build tool

## Development Notes

- ECharts instances must be resized on window resize (handled in main.ts).
- ISS trail is capped at 100 points to prevent memory leaks.
- All data fetches use Promise.allSettled to prevent one failure from blocking others.
- Timestamp updates every 1 second via setInterval.
