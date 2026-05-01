export default {
  height: 240,
  option: {
    tooltip: {},
    legend: { data: ['Cluster A', 'Cluster B'] },
    radar: {
      indicator: [
        { name: 'Latency',       max: 100 },
        { name: 'Throughput',    max: 100 },
        { name: 'IOPS',          max: 100 },
        { name: 'Availability',  max: 100 },
        { name: 'Capacity Util.', max: 100 },
      ],
    },
    series: [
      {
        name: 'Performance',
        type: 'radar',
        data: [
          { value: [85, 90, 78, 99, 62], name: 'Cluster A', itemStyle: { color: '#01A982' }, areaStyle: { opacity: 0.2 } },
          { value: [72, 68, 85, 97, 88], name: 'Cluster B', itemStyle: { color: '#7630EA' }, areaStyle: { opacity: 0.2 } },
        ],
      },
    ],
  },
};
