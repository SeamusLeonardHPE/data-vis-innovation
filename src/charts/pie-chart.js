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
        itemStyle: { borderWidth: 2, borderColor: '#ffffff' },
        data: [
          { value: 1840, name: 'Used',      itemStyle: { color: '#0070f8' } },
          { value: 640,  name: 'Available', itemStyle: { color: '#009a71' } },
          { value: 320,  name: 'Reserved',  itemStyle: { color: '#7764fc' } },
        ],
        label: { formatter: '{b}\n{d}%' },
      },
    ],
  },
};
