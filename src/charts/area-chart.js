export default {
  height: 240,
  option: {
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
      boundaryGap: false,
    },
    yAxis: { type: 'value', name: 'Backup Volume (TB)' },
    series: [
      {
        name: 'Backup Volume',
        type: 'line',
        areaStyle: { opacity: 0.3 },
        smooth: true,
        data: [120, 145, 138, 160, 175, 168],
        color: '#01A982',
      },
    ],
  },
};
