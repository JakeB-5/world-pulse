import * as echarts from 'echarts';
import { HackerNewsStory } from '../types';

const BG_COLOR = '#1a1a2e';
const TEXT_COLOR = '#e0e0e0';

function truncate(text: string, max: number): string {
  return text.length > max ? text.slice(0, max - 1) + '…' : text;
}

export function initHNChart(el: HTMLElement): echarts.ECharts {
  const chart = echarts.init(el);

  const option: echarts.EChartsOption = {
    backgroundColor: BG_COLOR,
    title: {
      text: '📰 Hacker News Top Stories',
      left: 'center',
      top: 10,
      textStyle: { color: TEXT_COLOR, fontSize: 16 },
    },
    tooltip: {
      formatter: (params: any) => {
        const d = params.data as {
          fullTitle?: string;
          by?: string;
          score?: number;
          descendants?: number;
        };
        if (!d?.fullTitle) return '';
        return [
          `<strong>${d.fullTitle}</strong>`,
          `Author: ${d.by ?? '?'}`,
          `Score: ${d.score ?? 0}`,
          `Comments: ${d.descendants ?? 0}`,
        ].join('<br/>');
      },
    },
    series: [
      {
        name: 'HN Stories',
        type: 'treemap',
        top: 50,
        bottom: 10,
        left: 10,
        right: 10,
        roam: false,
        nodeClick: false,
        breadcrumb: { show: false },
        label: {
          show: true,
          formatter: (params: any) => truncate(params.data.name ?? '', 40),
          color: TEXT_COLOR,
          fontSize: 11,
          overflow: 'truncate',
        },
        itemStyle: {
          borderColor: '#1a1a2e',
          borderWidth: 2,
          gapWidth: 2,
        },
        levels: [
          {
            itemStyle: {
              borderColor: '#2a2a4e',
              borderWidth: 3,
              gapWidth: 3,
            },
            colorSaturation: [0.3, 0.9],
          },
        ],
        colorMappingBy: 'value',
        visualMin: 0,
        visualMax: 500,
        color: ['#1565c0', '#0288d1', '#00acc1', '#00897b', '#43a047'],
        data: [],
      },
    ],
  };

  chart.setOption(option);
  return chart;
}

export function updateHNChart(
  chart: echarts.ECharts,
  data: HackerNewsStory[]
): void {
  const treeData = data.map((story) => ({
    name: truncate(story.title, 40),
    fullTitle: story.title,
    value: story.score,
    by: story.by,
    score: story.score,
    descendants: story.descendants,
    // color intensity via descendants
    itemStyle: {
      color: (() => {
        // map descendants 0–500 to blue shades
        const t = Math.min(story.descendants / 500, 1);
        const r = Math.round(21 + t * 0);
        const g = Math.round(101 + t * 100);
        const b = Math.round(192 + t * 18);
        return `rgb(${r},${g},${b})`;
      })(),
    },
  }));

  chart.setOption({
    series: [{ name: 'HN Stories', data: treeData }],
  });
}
