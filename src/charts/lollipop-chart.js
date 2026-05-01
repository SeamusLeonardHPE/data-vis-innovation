// Lollipop: thin bar + circle marker at end to simulate line-and-dot.
export default {
  height: 240,
  option: {
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'value', name: 'Utilisation (%)' },
    yAxis: {
      type: 'category',
      data: ['node-07', 'node-12', 'node-03', 'node-09', 'node-01', 'node-15'],
      inverse: true,
    },
    series: [
      {
        type: 'bar',
        data: [94, 87, 82, 76, 71, 65],
        barWidth: 2,
        color: '#01A982',
        z: 1,
        itemStyle: { borderRadius: 0 },
      },
      {
        type: 'pictorialBar',
        symbol: 'circle',
        symbolSize: [12, 12],
        symbolPosition: 'end',
        data: [94, 87, 82, 76, 71, 65],
        color: '#01A982',
        z: 2,
      },
    ],
  },
};
