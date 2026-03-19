import * as echarts from 'echarts';
import { WeatherData } from '../types';

const BG_COLOR = '#1a1a2e';
const TEXT_COLOR = '#e0e0e0';

export function initWeatherChart(el: HTMLElement): echarts.ECharts {
  const chart = echarts.init(el);

  const option: echarts.EChartsOption = {
    backgroundColor: BG_COLOR,
    title: {
      text: '🌍 World Weather',
      left: 'center',
      top: 10,
      textStyle: { color: TEXT_COLOR, fontSize: 16 },
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any) => {
        const city = params[0]?.axisValue ?? '';
        let html = `<strong>${city}</strong><br/>`;
        for (const p of params) {
          html += `${p.marker} ${p.seriesName}: ${p.value}`;
          if (p.seriesName === 'Temperature') html += ' °C';
          if (p.seriesName === 'Humidity') html += ' %';
          html += '<br/>';
        }
        return html;
      },
    },
    legend: {
      top: 38,
      textStyle: { color: TEXT_COLOR },
    },
    grid: { top: 80, bottom: 60, left: 60, right: 60 },
    xAxis: {
      type: 'category',
      data: [],
      axisLabel: { color: TEXT_COLOR, rotate: 30 },
      axisLine: { lineStyle: { color: '#444' } },
    },
    yAxis: [
      {
        type: 'value',
        name: 'Temp (°C)',
        nameTextStyle: { color: TEXT_COLOR },
        axisLabel: { color: TEXT_COLOR, formatter: '{value}°' },
        axisLine: { lineStyle: { color: '#ff7043' } },
        splitLine: { lineStyle: { color: '#2a2a4a' } },
      },
      {
        type: 'value',
        name: 'Humidity (%)',
        min: 0,
        max: 100,
        nameTextStyle: { color: TEXT_COLOR },
        axisLabel: { color: TEXT_COLOR, formatter: '{value}%' },
        axisLine: { lineStyle: { color: '#42a5f5' } },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: 'Temperature',
        type: 'bar',
        yAxisIndex: 0,
        data: [],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#ff5722' },
            { offset: 1, color: '#ff9800' },
          ]),
        },
        label: {
          show: true,
          position: 'top',
          color: TEXT_COLOR,
          fontSize: 10,
          formatter: (params: any) => `💨${params.data?.windSpeed ?? ''}`,
        },
      },
      {
        name: 'Humidity',
        type: 'bar',
        yAxisIndex: 1,
        data: [],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#1565c0' },
            { offset: 1, color: '#42a5f5' },
          ]),
        },
      },
    ],
  };

  chart.setOption(option);
  return chart;
}

export function updateWeatherChart(
  chart: echarts.ECharts,
  data: WeatherData[]
): void {
  const cities = data.map((d) => d.city);
  const tempData = data.map((d) => ({
    value: d.temperature,
    windSpeed: d.windSpeed,
  }));
  const humidityData = data.map((d) => d.humidity);

  chart.setOption({
    xAxis: { data: cities },
    series: [
      { name: 'Temperature', data: tempData },
      { name: 'Humidity', data: humidityData },
    ],
  });
}
