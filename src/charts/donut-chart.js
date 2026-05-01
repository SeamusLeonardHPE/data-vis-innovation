export default {
  height: 240,
  option: {
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: { orient: 'vertical', left: 'left' },
    series: [
      {
        name: 'Volume Protection',
        type: 'pie',
        radius: ['40%', '70%'],
        label: {
          show: true,
          position: 'center',
          formatter: '74%\nProtected',
          fontSize: 14,
          fontWeight: 'bold',
        },
        emphasis: { label: { show: false } },
        itemStyle: { borderWidth: 2, borderColor: '#ffffff' },
        data: [
          { value: 2840, name: 'Protected',   itemStyle: { color: '#009a71' } },
          { value: 620,  name: 'Unprotected', itemStyle: { color: '#ec3331' } },
          { value: 340,  name: 'Pending',     itemStyle: { color: '#d36d00' } },
        ],
      },
    ],
  },
};
