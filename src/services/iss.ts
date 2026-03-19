import type { ISSPosition } from '../types';

const ISS_API_URL = 'http://api.open-notify.org/iss-now.json';
const CORS_PROXY = 'https://api.allorigins.win/raw?url=';

interface ISSApiResponse {
  iss_position: {
    latitude: string;
    longitude: string;
  };
  timestamp: number;
  message: string;
}

export async function fetchISSPosition(): Promise<ISSPosition | null> {
  try {
    const url = `${CORS_PROXY}${encodeURIComponent(ISS_API_URL)}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`ISS API error: ${response.status}`);
    }
    const data: ISSApiResponse = await response.json();
    return {
      latitude: parseFloat(data.iss_position.latitude),
      longitude: parseFloat(data.iss_position.longitude),
      timestamp: data.timestamp,
    };
  } catch (error) {
    console.warn('Failed to fetch ISS position:', error);
    return null;
  }
}
