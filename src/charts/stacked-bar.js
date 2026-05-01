export default {
  height: 240,
  option: {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { data: ['Succeeded', 'Failed', 'Pending'] },
    xAxis: {
      type: 'category',
      data: ['System A', 'System B', 'System C', 'System D', 'System E'],
    },
    yAxis: { type: 'value', name: 'Backup Jobs' },
    series: [
      { name: 'Succeeded', type: 'bar', stack: 'jobs', data: [204, 178, 245, 190, 312], color: '#009a71', itemStyle: { borderWidth: 1, borderColor: '#ffffff' } },
      { name: 'Failed',    type: 'bar', stack: 'jobs', data: [12,  28,  5,   18,  7],   color: '#ec3331', itemStyle: { borderWidth: 1, borderColor: '#ffffff' } },
      { name: 'Pending',   type: 'bar', stack: 'jobs', data: [34,  12,  20,  42,  15],  color: '#d36d00', itemStyle: { borderWidth: 1, borderColor: '#ffffff' } },
    ],
  },
};
