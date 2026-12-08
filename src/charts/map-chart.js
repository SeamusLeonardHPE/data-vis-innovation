import * as echarts from 'echarts';

// HPE status colours — background tokens (map area fills)
const STATUS_BG = {
  ok:      '#d1ffee',
  warning: '#fff3dd',
  critical:'#ffecec',
  unknown: '#f5f5f5',
};

// HPE status colours — foreground tokens (hover state)
const STATUS_FG = {
  ok:      '#009a71',
  warning: '#d36d00',
  critical:'#ec3331',
  unknown: '#7d8a92',
};

const SERVER_DATA = [
  { name: 'Virginia',      value: 1, status: 'ok' },
  { name: 'Ohio',          value: 1, status: 'ok' },
  { name: 'Oregon',        value: 1, status: 'ok' },
  { name: 'Texas',         value: 1, status: 'ok' },
  { name: 'Florida',       value: 1, status: 'ok' },
  { name: 'California',    value: 2, status: 'warning' },
  { name: 'Georgia',       value: 2, status: 'warning' },
  { name: 'Washington',    value: 3, status: 'critical' },
  { name: 'New York',      value: 3, status: 'critical' },
  { name: 'Illinois',      value: 4, status: 'unknown' },
];

export default {
  height: 300,
  option: null,
  // load() is called by ChartPreview on mount. Returns a resolved ECharts option.
  async load() {
    const res = await fetch(`${import.meta.env.BASE_URL}geo/usa.json`);
    const usaJson = await res.json();
    echarts.registerMap('USA', usaJson, {
      Alaska:      { left: -131, top: 25, width: 15 },
      Hawaii:      { left: -110, top: 28, width: 5 },
      'Puerto Rico': { left: -76, top: 26, width: 2 },
    });
    return {
      title: {
        text: 'Server Status by Region',
        subtext: 'US infrastructure · simulated data',
        left: 'left',
        textStyle: { fontSize: 13, fontWeight: 'bold' },
        subtextStyle: { fontSize: 11 },
      },
      tooltip: {
        trigger: 'item',
        formatter: (p) => {
          const d = SERVER_DATA.find((s) => s.name === p.name);
          return d
            ? `${p.name}<br/>Status: <b>${d.status}</b>`
            : `${p.name}<br/>Not monitored`;
        },
      },
      // Manual legend via graphic — map series can't auto-link per-item colours to legend
      graphic: [
        ...['ok', 'warning', 'critical', 'unknown'].map((status, i) => ([
          {
            type: 'rect',
            right: 10,
            top: 12 + i * 22,
            shape: { width: 14, height: 14 },
            style: { fill: STATUS_BG[status], stroke: STATUS_FG[status], lineWidth: 1.5 },
          },
          {
            type: 'text',
            right: 30,
            top: 12 + i * 22,
            style: {
              text: status.charAt(0).toUpperCase() + status.slice(1),
              font: '11px sans-serif',
              fill: '#555',
              textAlign: 'right',
            },
          },
        ])).flat(),
      ],
      series: [
        {
          name: 'Server Status',
          type: 'map',
          map: 'USA',
          roam: false,
          itemStyle: { areaColor: '#f0f0f0', borderColor: '#ffffff', borderWidth: 1 },
          emphasis: { label: { show: false }, itemStyle: { areaColor: '#d8d8d8' } },
          data: SERVER_DATA.map((s) => ({
            name: s.name,
            itemStyle: { areaColor: STATUS_BG[s.status] },
            emphasis: { itemStyle: { areaColor: STATUS_FG[s.status] } },
          })),
        },
      ],
    };
  },
};
