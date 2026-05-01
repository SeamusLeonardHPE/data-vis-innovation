export default {
  height: 240,
  option: {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { data: ['Succeeded', 'Failed'] },
    xAxis: {
      type: 'category',
      data: ['EMEA', 'APAC', 'AMER', 'LATAM'],
    },
    yAxis: { type: 'value', name: 'Backup Jobs' },
    series: [
      { name: 'Succeeded', type: 'bar', data: [412, 378, 530, 180], color: '#009a71' },
      { name: 'Failed',    type: 'bar', data: [22,  35,  18,  41],  color: '#ec3331' },
    ],
  },
};
