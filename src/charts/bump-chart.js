// Bump chart: line chart with inverted rank axis.
export default {
  height: 240,
  option: {
    tooltip: { trigger: 'axis' },
    legend: { data: ['node-01', 'node-02', 'node-03', 'node-04', 'node-05'] },
    xAxis: {
      type: 'category',
      data: ['Q1', 'Q2', 'Q3', 'Q4'],
      boundaryGap: false,
    },
    yAxis: {
      type: 'value',
      name: 'Rank',
      inverse: true,
      min: 1,
      max: 5,
      interval: 1,
    },
    series: [
      { name: 'node-01', type: 'line', data: [3, 1, 2, 1], color: '#01A982', symbolSize: 8 },
      { name: 'node-02', type: 'line', data: [1, 2, 1, 3], color: '#7630EA', symbolSize: 8 },
      { name: 'node-03', type: 'line', data: [2, 4, 3, 2], color: '#00C8FF', symbolSize: 8 },
      { name: 'node-04', type: 'line', data: [5, 3, 4, 4], color: '#FFC805', symbolSize: 8 },
      { name: 'node-05', type: 'line', data: [4, 5, 5, 5], color: '#FC5A1F', symbolSize: 8 },
    ],
  },
};
