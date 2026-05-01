export default {
  height: 240,
  option: {
    tooltip: { trigger: 'axis' },
    legend: { data: ['Protected', 'Unprotected', 'Pending'] },
    xAxis: {
      type: 'category',
      data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      boundaryGap: false,
    },
    yAxis: { type: 'value', name: 'Volume (TB)' },
    series: [
      { name: 'Protected',   type: 'line', stack: 'volumes', areaStyle: { opacity: 0.6 }, data: [820, 850, 910, 890, 940, 980], color: '#009a71', lineStyle: { width: 2 } },
      { name: 'Unprotected', type: 'line', stack: 'volumes', areaStyle: { opacity: 0.6 }, data: [340, 310, 290, 320, 280, 250], color: '#ec3331', lineStyle: { width: 2 } },
      { name: 'Pending',     type: 'line', stack: 'volumes', areaStyle: { opacity: 0.6 }, data: [80,  95,  70,  110, 85,  60],  color: '#d36d00', lineStyle: { width: 2 } },
    ],
  },
};
