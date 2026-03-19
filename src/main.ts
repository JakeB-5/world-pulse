import './style.css';
import type { DashboardState } from './types';
import {
  fetchISSPosition,
  fetchWeatherForCities,
  fetchCryptoData,
  fetchTopStories,
} from './services';
import {
  initISSMap,
  updateISSMap,
  initWeatherChart,
  updateWeatherChart,
  initCryptoChart,
  updateCryptoChart,
  initHNChart,
  updateHNChart,
} from './charts';

// Dashboard state
const state: DashboardState = {
  iss: null,
  issTrail: [],
  weather: [],
  crypto: [],
  hackerNews: [],
  lastUpdated: {},
};

// Chart instances
let issChart: ReturnType<typeof initISSMap> | null = null;
let weatherChart: ReturnType<typeof initWeatherChart> | null = null;
let cryptoChart: ReturnType<typeof initCryptoChart> | null = null;
let hnChart: ReturnType<typeof initHNChart> | null = null;

// Interval IDs for cleanup
const intervals: number[] = [];

function setStatus(id: string, ok: boolean): void {
  const el = document.getElementById(`status-${id}`);
  if (el) {
    el.className = `status-dot ${ok ? 'active' : 'error'}`;
  }
}

function updateTimestamp(): void {
  const el = document.getElementById('last-updated');
  if (el) {
    const now = new Date();
    el.textContent = `Last updated: ${now.toLocaleTimeString()}`;
  }
}

// --- Data fetchers with chart updates ---

async function refreshISS(): Promise<void> {
  const position = await fetchISSPosition();
  if (position) {
    state.iss = position;
    state.issTrail.push(position);
    // Keep trail to 100 points max
    if (state.issTrail.length > 100) {
      state.issTrail = state.issTrail.slice(-100);
    }
    if (issChart) {
      updateISSMap(issChart, position, state.issTrail);
    }
    setStatus('iss', true);
  } else {
    setStatus('iss', false);
  }
  state.lastUpdated['iss'] = new Date();
}

async function refreshWeather(): Promise<void> {
  const data = await fetchWeatherForCities();
  if (data.length > 0) {
    state.weather = data;
    if (weatherChart) {
      updateWeatherChart(weatherChart, data);
    }
    setStatus('weather', true);
  } else {
    setStatus('weather', false);
  }
  state.lastUpdated['weather'] = new Date();
}

async function refreshCrypto(): Promise<void> {
  const data = await fetchCryptoData();
  if (data.length > 0) {
    state.crypto = data;
    if (cryptoChart) {
      updateCryptoChart(cryptoChart, data);
    }
    setStatus('crypto', true);
  } else {
    setStatus('crypto', false);
  }
  state.lastUpdated['crypto'] = new Date();
}

async function refreshHackerNews(): Promise<void> {
  const data = await fetchTopStories(20);
  if (data.length > 0) {
    state.hackerNews = data;
    if (hnChart) {
      updateHNChart(hnChart, data);
    }
    setStatus('hn', true);
  } else {
    setStatus('hn', false);
  }
  state.lastUpdated['hn'] = new Date();
}

// --- Initialization ---

function initCharts(): void {
  const issEl = document.getElementById('chart-iss');
  const weatherEl = document.getElementById('chart-weather');
  const cryptoEl = document.getElementById('chart-crypto');
  const hnEl = document.getElementById('chart-hn');

  if (issEl) {
    issEl.innerHTML = '';
    issChart = initISSMap(issEl);
  }
  if (weatherEl) {
    weatherEl.innerHTML = '';
    weatherChart = initWeatherChart(weatherEl);
  }
  if (cryptoEl) {
    cryptoEl.innerHTML = '';
    cryptoChart = initCryptoChart(cryptoEl);
  }
  if (hnEl) {
    hnEl.innerHTML = '';
    hnChart = initHNChart(hnEl);
  }
}

function setupResizeHandler(): void {
  let resizeTimer: number | undefined;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      issChart?.resize();
      weatherChart?.resize();
      cryptoChart?.resize();
      hnChart?.resize();
    }, 200);
  });
}

function startRefreshIntervals(): void {
  // ISS: every 5 seconds
  intervals.push(window.setInterval(refreshISS, 5_000));
  // Crypto: every 30 seconds
  intervals.push(window.setInterval(refreshCrypto, 30_000));
  // Weather: every 10 minutes
  intervals.push(window.setInterval(refreshWeather, 600_000));
  // Hacker News: every 5 minutes
  intervals.push(window.setInterval(refreshHackerNews, 300_000));
  // Update timestamp every second
  intervals.push(window.setInterval(updateTimestamp, 1_000));
}

async function init(): Promise<void> {
  initCharts();
  setupResizeHandler();

  // Initial data load — all in parallel
  await Promise.allSettled([
    refreshISS(),
    refreshWeather(),
    refreshCrypto(),
    refreshHackerNews(),
  ]);

  updateTimestamp();
  startRefreshIntervals();
}

// Kick off the app
init().catch(console.error);
