import * as echarts from 'echarts';

// HPE status colours (foreground tokens)
const STATUS = {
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
    const res = await fetch('/geo/usa.json');
    const usaJson = await res.json();
    echarts.registerMap('USA', usaJson, {
      Alaska:      { left: -131, top: 25, width: 15 },
      Hawaii:      { left: -110, top: 28, width: 5 },
      'Puerto Rico': { left: -76, top: 26, width: 2 },
    });
    return {
      tooltip: {
        trigger: 'item',
        formatter: (p) => {
          const d = SERVER_DATA.find((s) => s.name === p.name);
          return d
            ? `${p.name}<br/>Status: <b>${d.status}</b>`
            : `${p.name}<br/>Not monitored`;
        },
      },
      visualMap: { show: false },
      legend: {
        orient: 'vertical',
        right: 10,
        top: 10,
        data: ['ok', 'warning', 'critical', 'unknown'],
        formatter: (name) => name.charAt(0).toUpperCase() + name.slice(1),
        textStyle: { fontSize: 11 },
      },
      series: [
        {
          name: 'Server Status',
          type: 'map',
          map: 'USA',
          roam: false,
          emphasis: { label: { show: false }, itemStyle: { areaColor: '#d0e4ff' } },
          itemStyle: { areaColor: '#f0f0f0', borderColor: '#ffffff', borderWidth: 1 },
          data: SERVER_DATA.map((s) => ({
            name: s.name,
            value: s.value,
            itemStyle: { areaColor: STATUS[s.status] },
          })),
        },
      ],
    };
  },
};
