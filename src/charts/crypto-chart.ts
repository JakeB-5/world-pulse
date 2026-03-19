import * as echarts from 'echarts';
import { CryptoData } from '../types';

const BG_COLOR = '#1a1a2e';
const TEXT_COLOR = '#e0e0e0';
const COLS = 4;
const ROWS = 2;

function formatPrice(price: number): string {
  if (price >= 1000) return `$${price.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  if (price >= 1) return `$${price.toFixed(2)}`;
  return `$${price.toFixed(4)}`;
}

export function initCryptoChart(el: HTMLElement): echarts.ECharts {
  const chart = echarts.init(el);

  const grids: echarts.GridComponentOption[] = [];
  const xAxes: echarts.XAXisComponentOption[] = [];
  const yAxes: echarts.YAXisComponentOption[] = [];
  const titles: echarts.TitleComponentOption[] = [];

  const cellW = 100 / COLS;
  const cellH = 100 / ROWS;
  const pad = 2;

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const idx = row * COLS + col;
      grids.push({
        left: `${col * cellW + pad}%`,
        top: `${row * cellH + 12 + pad}%`,
        width: `${cellW - pad * 2}%`,
        height: `${cellH - 14 - pad * 2}%`,
      });
      xAxes.push({
        type: 'category',
        gridIndex: idx,
        show: false,
        data: [],
      });
      yAxes.push({
        type: 'value',
        gridIndex: idx,
        show: false,
      });
      titles.push({
        text: '',
        left: `${col * cellW + cellW / 2}%`,
        top: `${row * cellH + 12}%`,
        textAlign: 'center',
        textStyle: { color: TEXT_COLOR, fontSize: 11 },
      });
    }
  }

  const option: echarts.EChartsOption = {
    backgroundColor: BG_COLOR,
    title: [
      {
        text: '💰 Crypto Markets',
        left: 'center',
        top: 6,
        textStyle: { color: TEXT_COLOR, fontSize: 16 },
      },
      ...titles,
    ],
    grid: grids,
    xAxis: xAxes,
    yAxis: yAxes,
    series: [],
  };

  chart.setOption(option);
  return chart;
}

export function updateCryptoChart(
  chart: echarts.ECharts,
  data: CryptoData[]
): void {
  const top8 = data.slice(0, 8);
  const cellW = 100 / COLS;
  const cellH = 100 / ROWS;
  const pad = 2;

  const titles: echarts.TitleComponentOption[] = [
    {
      text: '💰 Crypto Markets',
      left: 'center',
      top: 6,
      textStyle: { color: TEXT_COLOR, fontSize: 16 },
    },
  ];

  const series: echarts.SeriesOption[] = [];
  const xAxes: echarts.XAXisComponentOption[] = [];
  const yAxes: echarts.YAXisComponentOption[] = [];
  const grids: echarts.GridComponentOption[] = [];

  for (let idx = 0; idx < 8; idx++) {
    const row = Math.floor(idx / COLS);
    const col = idx % COLS;
    const coin = top8[idx];

    grids.push({
      left: `${col * cellW + pad}%`,
      top: `${row * cellH + 12 + pad}%`,
      width: `${cellW - pad * 2}%`,
      height: `${cellH - 14 - pad * 2}%`,
    });

    xAxes.push({
      type: 'category',
      gridIndex: idx,
      show: false,
      data: coin ? coin.sparkline.map((_, i) => i) : [],
    });

    yAxes.push({
      type: 'value',
      gridIndex: idx,
      show: false,
      min: (v: { min: number }) => v.min * 0.995,
      max: (v: { max: number }) => v.max * 1.005,
    });

    if (coin) {
      const isUp = coin.priceChangePercent24h >= 0;
      const lineColor = isUp ? '#00e676' : '#ff1744';
      const areaColor = isUp
        ? new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0,230,118,0.3)' },
            { offset: 1, color: 'rgba(0,230,118,0.0)' },
          ])
        : new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(255,23,68,0.3)' },
            { offset: 1, color: 'rgba(255,23,68,0.0)' },
          ]);

      titles.push({
        text: `${coin.symbol.toUpperCase()}  ${formatPrice(coin.currentPrice)}`,
        subtext: `${isUp ? '▲' : '▼'} ${Math.abs(coin.priceChangePercent24h).toFixed(2)}%`,
        subtextStyle: { color: lineColor, fontSize: 10 },
        left: `${col * cellW + cellW / 2}%`,
        top: `${row * cellH + 12}%`,
        textAlign: 'center',
        textStyle: { color: TEXT_COLOR, fontSize: 10 },
      });

      series.push({
        type: 'line',
        xAxisIndex: idx,
        yAxisIndex: idx,
        data: coin.sparkline,
        symbol: 'none',
        smooth: true,
        lineStyle: { color: lineColor, width: 1.5 },
        areaStyle: { color: areaColor },
      });
    } else {
      titles.push({
        text: '',
        left: `${col * cellW + cellW / 2}%`,
        top: `${row * cellH + 12}%`,
        textAlign: 'center',
        textStyle: { color: TEXT_COLOR, fontSize: 10 },
      });
    }
  }

  chart.setOption({
    title: titles,
    grid: grids,
    xAxis: xAxes,
    yAxis: yAxes,
    series,
  });
}
