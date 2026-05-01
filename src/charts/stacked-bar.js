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
      { name: 'Succeeded', type: 'bar', stack: 'jobs', data: [204, 178, 245, 190, 312], color: '#01A982' },
      { name: 'Failed',    type: 'bar', stack: 'jobs', data: [12,  28,  5,   18,  7],   color: '#FC5A1F' },
      { name: 'Pending',   type: 'bar', stack: 'jobs', data: [34,  12,  20,  42,  15],  color: '#FFC805' },
    ],
  },
};
