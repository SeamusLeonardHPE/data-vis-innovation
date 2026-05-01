// Histogram: bars touching (barWidth 99%) for continuous data.
export default {
  height: 240,
  option: {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: {
      type: 'category',
      data: ['0–10ms', '10–20ms', '20–30ms', '30–50ms', '50–100ms', '100–200ms', '200ms+'],
      name: 'Response Time',
      nameLocation: 'center',
      nameGap: 30,
    },
    yAxis: { type: 'value', name: 'Request Count' },
    series: [
      {
        name: 'Requests',
        type: 'bar',
        data: [120, 890, 1240, 680, 310, 85, 22],
        barWidth: '99%',
        color: '#01A982',
        itemStyle: { borderRadius: 0 },
      },
    ],
  },
};
