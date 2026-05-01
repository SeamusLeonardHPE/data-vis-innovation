export default {
  height: 240,
  option: {
    tooltip: { trigger: 'item', formatter: '{b}: {c}' },
    series: [
      {
        name: 'Alert Resolution',
        type: 'funnel',
        left: '10%',
        width: '80%',
        label: { position: 'inside', formatter: '{b}\n{c}' },
        data: [
          { value: 1240, name: 'Raised',        itemStyle: { color: '#FC5A1F' } },
          { value: 980,  name: 'Acknowledged',  itemStyle: { color: '#FFC805' } },
          { value: 720,  name: 'Investigating', itemStyle: { color: '#00C8FF' } },
          { value: 540,  name: 'Resolved',      itemStyle: { color: '#01A982' } },
          { value: 480,  name: 'Closed',        itemStyle: { color: '#888' } },
        ],
      },
    ],
  },
};
