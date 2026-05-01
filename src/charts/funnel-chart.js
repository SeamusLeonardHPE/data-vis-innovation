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
          { value: 1240, name: 'Raised',        itemStyle: { color: '#f5f5f5' } },
          { value: 980,  name: 'Acknowledged',  itemStyle: { color: '#fff3dd' } },
          { value: 720,  name: 'Investigating', itemStyle: { color: '#ffecec' } },
          { value: 540,  name: 'Resolved',      itemStyle: { color: '#e3f1ff' } },
          { value: 480,  name: 'Closed',        itemStyle: { color: '#d1ffee' } },
        ],
      },
    ],
  },
};
