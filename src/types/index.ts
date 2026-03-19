// API response types

export interface ISSPosition {
  latitude: number;
  longitude: number;
  timestamp: number;
}

export interface WeatherData {
  city: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  lat: number;
  lon: number;
}

export interface CryptoData {
  id: string;
  symbol: string;
  name: string;
  currentPrice: number;
  priceChange24h: number;
  priceChangePercent24h: number;
  marketCap: number;
  sparkline: number[];
}

export interface HackerNewsStory {
  id: number;
  title: string;
  score: number;
  by: string;
  url: string;
  descendants: number;
  type: string;
}

export interface DashboardState {
  iss: ISSPosition | null;
  issTrail: ISSPosition[];
  weather: WeatherData[];
  crypto: CryptoData[];
  hackerNews: HackerNewsStory[];
  lastUpdated: Record<string, Date>;
}
