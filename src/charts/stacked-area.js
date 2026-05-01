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
      { name: 'Protected',   type: 'line', stack: 'volumes', areaStyle: { opacity: 0.6 }, data: [820, 850, 910, 890, 940, 980], color: '#01A982' },
      { name: 'Unprotected', type: 'line', stack: 'volumes', areaStyle: { opacity: 0.6 }, data: [340, 310, 290, 320, 280, 250], color: '#FC5A1F' },
      { name: 'Pending',     type: 'line', stack: 'volumes', areaStyle: { opacity: 0.6 }, data: [80,  95,  70,  110, 85,  60],  color: '#FFC805' },
    ],
  },
};
