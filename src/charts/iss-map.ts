import * as echarts from 'echarts';
import { ISSPosition } from '../types';

const BG_COLOR = '#1a1a2e';
const GRID_COLOR = '#1a4a2e';
const TEXT_COLOR = '#e0e0e0';

export function initISSMap(el: HTMLElement): echarts.ECharts {
  const chart = echarts.init(el);

  const option: echarts.EChartsOption = {
    backgroundColor: BG_COLOR,
    title: {
      text: '🛰️ ISS Live Tracker',
      left: 'center',
      top: 10,
      textStyle: { color: TEXT_COLOR, fontSize: 16 },
    },
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        const [lon, lat] = params.value as number[];
        return `Longitude: ${lon.toFixed(2)}°<br/>Latitude: ${lat.toFixed(2)}°`;
      },
    },
    xAxis: {
      type: 'value',
      min: -180,
      max: 180,
      name: 'Longitude',
      nameTextStyle: { color: TEXT_COLOR },
      axisLine: { lineStyle: { color: GRID_COLOR } },
      splitLine: { lineStyle: { color: GRID_COLOR, opacity: 0.5 } },
      axisLabel: { color: TEXT_COLOR, formatter: '{value}°' },
    },
    yAxis: {
      type: 'value',
      min: -90,
      max: 90,
      name: 'Latitude',
      nameTextStyle: { color: TEXT_COLOR },
      axisLine: { lineStyle: { color: GRID_COLOR } },
      splitLine: { lineStyle: { color: GRID_COLOR, opacity: 0.5 } },
      axisLabel: { color: TEXT_COLOR, formatter: '{value}°' },
    },
    grid: {
      top: 60,
      bottom: 40,
      left: 60,
      right: 20,
    },
    series: [
      {
        name: 'Trail',
        type: 'line',
        data: [],
        lineStyle: { color: '#00ff88', width: 1, opacity: 0.5 },
        symbol: 'none',
        smooth: true,
      },
      {
        name: 'ISS',
        type: 'effectScatter',
        data: [],
        symbolSize: 14,
        rippleEffect: {
          brushType: 'stroke',
          scale: 3,
          period: 2,
        },
        itemStyle: { color: '#ff4444' },
        label: {
          show: true,
          formatter: 'ISS',
          color: '#ff4444',
          position: 'top',
          fontSize: 11,
        },
        zlevel: 2,
      },
    ],
  };

  chart.setOption(option);
  return chart;
}

export function updateISSMap(
  chart: echarts.ECharts,
  position: ISSPosition,
  trail: ISSPosition[]
): void {
  const trailData = trail
    .slice(-50)
    .map((p) => [p.longitude, p.latitude] as [number, number]);

  chart.setOption({
    series: [
      {
        name: 'Trail',
        data: trailData,
      },
      {
        name: 'ISS',
        data: [[position.longitude, position.latitude]],
      },
    ],
  });
}
