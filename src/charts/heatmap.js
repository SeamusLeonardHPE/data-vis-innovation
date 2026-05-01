export default {
  height: 240,
  option: {
    tooltip: { position: 'top', formatter: (p) => `${p.data[2]} alerts` },
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      splitArea: { show: true },
    },
    yAxis: {
      type: 'category',
      data: ['00:00', '06:00', '12:00', '18:00'],
      splitArea: { show: true },
    },
    visualMap: {
      min: 0,
      max: 50,
      calculable: true,
      orient: 'horizontal',
      left: 'center',
      bottom: '2%',
      inRange: { color: ['#e8f5f0', '#01A982'] },
    },
    series: [
      {
        name: 'Alerts',
        type: 'heatmap',
        data: [
          [0,0,2],[1,0,1],[2,0,3],[3,0,4],[4,0,8],[5,0,1],[6,0,0],
          [0,1,5],[1,1,12],[2,1,18],[3,1,22],[4,1,30],[5,1,4],[6,1,2],
          [0,2,18],[1,2,35],[2,2,42],[3,2,48],[4,2,50],[5,2,8],[6,2,3],
          [0,3,12],[1,3,28],[2,3,35],[3,3,40],[4,3,38],[5,3,5],[6,3,2],
        ],
        label: { show: false },
      },
    ],
  },
};
