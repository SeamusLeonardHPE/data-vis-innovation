// Box plot: horizontal layout — categories on y-axis, values on x-axis.
export default {
  height: 340,
  option: {
    tooltip: {
      trigger: 'item',
      formatter: (p) =>
        `${p.name}<br/>Min: ${p.data[0]}ms<br/>Q1: ${p.data[1]}ms<br/>Median: ${p.data[2]}ms<br/>Q3: ${p.data[3]}ms<br/>Max: ${p.data[4]}ms`,
    },
    grid: { left: 110, right: 40, top: 20, bottom: 40 },
    xAxis: {
      type: 'value',
      name: 'Latency (ms)',
      nameLocation: 'middle',
      nameGap: 28,
      scale: true,
    },
    yAxis: {
      type: 'category',
      data: ['Tier 1 (NVMe)', 'Tier 2 (SSD)', 'Tier 3 (HDD)', 'Archive'],
      axisLabel: { width: 90, overflow: 'break' },
    },
    series: [
      {
        name: 'Latency',
        type: 'boxplot',
        layout: 'horizontal',
        data: [
          [8,   18,  28,  45,  80],
          [40,  65,  90,  130, 200],
          [120, 175, 220, 290, 380],
          [85,  140, 180, 240, 520],
        ],
        itemStyle: { color: '#0070f8', borderColor: '#003cae' },
      },
    ],
  },
};
