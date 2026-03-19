import type { WeatherData } from '../types';

const WEATHER_API_BASE = 'https://api.open-meteo.com/v1/forecast';

interface CityConfig {
  name: string;
  lat: number;
  lon: number;
}

const CITIES: CityConfig[] = [
  { name: 'Seoul', lat: 37.5665, lon: 126.9780 },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
  { name: 'New York', lat: 40.7128, lon: -74.0060 },
  { name: 'London', lat: 51.5074, lon: -0.1278 },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
  { name: 'São Paulo', lat: -23.5505, lon: -46.6333 },
];

interface OpenMeteoResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
}

async function fetchCityWeather(city: CityConfig): Promise<WeatherData | null> {
  try {
    const params = new URLSearchParams({
      latitude: city.lat.toString(),
      longitude: city.lon.toString(),
      current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
    });
    const response = await fetch(`${WEATHER_API_BASE}?${params}`);
    if (!response.ok) {
      throw new Error(`Weather API error for ${city.name}: ${response.status}`);
    }
    const data: OpenMeteoResponse = await response.json();
    return {
      city: city.name,
      temperature: data.current.temperature_2m,
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      weatherCode: data.current.weather_code,
      lat: city.lat,
      lon: city.lon,
    };
  } catch (error) {
    console.warn(`Failed to fetch weather for ${city.name}:`, error);
    return null;
  }
}

export async function fetchWeatherForCities(): Promise<WeatherData[]> {
  try {
    const results = await Promise.all(CITIES.map(fetchCityWeather));
    return results.filter((r): r is WeatherData => r !== null);
  } catch (error) {
    console.warn('Failed to fetch weather data:', error);
    return [];
  }
}
