export default {
  height: 240,
  option: {
    tooltip: { trigger: 'item', formatter: '{b}: {c} TB ({d}%)' },
    legend: { orient: 'vertical', left: 'left' },
    series: [
      {
        name: 'Storage State',
        type: 'pie',
        radius: '60%',
        data: [
          { value: 1840, name: 'Used',      itemStyle: { color: '#01A982' } },
          { value: 640,  name: 'Available', itemStyle: { color: '#00C8FF' } },
          { value: 320,  name: 'Reserved',  itemStyle: { color: '#FFC805' } },
        ],
        label: { formatter: '{b}\n{d}%' },
      },
    ],
  },
};
