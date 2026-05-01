export default {
  height: 240,
  option: {
    tooltip: { trigger: 'axis' },
    legend: { data: ['Cluster A', 'Cluster B'] },
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      boundaryGap: false,
    },
    yAxis: { type: 'value', name: 'CPU Usage (%)', max: 100 },
    series: [
      { name: 'Cluster A', type: 'line', smooth: true, data: [42, 58, 61, 74, 69, 45, 38], color: '#0070f8' },
      { name: 'Cluster B', type: 'line', smooth: true, data: [38, 42, 55, 68, 71, 52, 40], color: '#009a71' },
    ],
  },
};
