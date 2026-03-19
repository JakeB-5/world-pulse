import type { CryptoData } from '../types';

const COINGECKO_API = 'https://api.coingecko.com/api/v3/coins/markets';

interface CoinGeckoMarket {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  market_cap: number;
  sparkline_in_7d: {
    price: number[];
  };
}

export async function fetchCryptoData(): Promise<CryptoData[]> {
  try {
    const params = new URLSearchParams({
      vs_currency: 'usd',
      order: 'market_cap_desc',
      per_page: '8',
      page: '1',
      sparkline: 'true',
      price_change_percentage: '24h',
    });
    const response = await fetch(`${COINGECKO_API}?${params}`);
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`);
    }
    const data: CoinGeckoMarket[] = await response.json();
    return data.map((coin) => ({
      id: coin.id,
      symbol: coin.symbol,
      name: coin.name,
      currentPrice: coin.current_price,
      priceChange24h: coin.price_change_24h,
      priceChangePercent24h: coin.price_change_percentage_24h,
      marketCap: coin.market_cap,
      sparkline: coin.sparkline_in_7d?.price ?? [],
    }));
  } catch (error) {
    console.warn('Failed to fetch crypto data:', error);
    return [];
  }
}
