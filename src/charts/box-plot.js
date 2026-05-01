// Box plot: data format is [min, Q1, median, Q3, max].
export default {
  height: 240,
  option: {
    tooltip: {
      trigger: 'item',
      formatter: (p) =>
        `${p.name}<br/>Max: ${p.data[4]}ms<br/>Q3: ${p.data[3]}ms<br/>Median: ${p.data[2]}ms<br/>Q1: ${p.data[1]}ms<br/>Min: ${p.data[0]}ms`,
    },
    xAxis: {
      type: 'category',
      data: ['Tier 1 (NVMe)', 'Tier 2 (SSD)', 'Tier 3 (HDD)', 'Archive'],
    },
    yAxis: { type: 'value', name: 'Latency (ms)' },
    series: [
      {
        name: 'Latency',
        type: 'boxplot',
        data: [
          [0.8, 1.2, 1.5, 2.1, 4.2],
          [2.1, 3.4, 4.8, 7.2, 18.5],
          [12,  18,  24,  38,  95],
          [85,  140, 180, 240, 520],
        ],
        color: '#01A982',
      },
    ],
  },
};
