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
          { value: 1240, name: 'Raised',        itemStyle: { color: '#0070f8' } },
          { value: 980,  name: 'Acknowledged',  itemStyle: { color: '#009a71' } },
          { value: 720,  name: 'Investigating', itemStyle: { color: '#7764fc' } },
          { value: 540,  name: 'Resolved',      itemStyle: { color: '#003cae' } },
          { value: 480,  name: 'Closed',        itemStyle: { color: '#cc54a4' } },
        ],
      },
    ],
  },
};
