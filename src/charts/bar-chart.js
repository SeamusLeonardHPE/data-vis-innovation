export default {
  height: 240,
  option: {
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['Cluster A', 'Cluster B', 'Cluster C', 'Cluster D', 'Cluster E'],
    },
    yAxis: { type: 'value', name: 'Used Capacity (TB)' },
    series: [
      {
        name: 'Used Capacity',
        type: 'bar',
        data: [320, 480, 210, 550, 390],
        color: '#0070f8',
      },
    ],
  },
};
