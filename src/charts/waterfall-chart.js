// Waterfall: transparent placeholder bar + coloured change bars stacked.
export default {
  height: 240,
  option: {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: {
      type: 'category',
      data: ['Opening', '+Expansion', '−Archive', '+New Tenant', '−Decommission', 'Closing'],
    },
    yAxis: { type: 'value', name: 'Capacity (TB)' },
    series: [
      {
        name: 'base',
        type: 'bar',
        stack: 'wf',
        silent: true,
        itemStyle: { color: 'transparent', borderColor: 'transparent' },
        data: [0, 500, 500, 420, 670, 0],
      },
      {
        name: 'Change',
        type: 'bar',
        stack: 'wf',
        data: [
          { value: 500, itemStyle: { color: '#888' } },
          { value: 120, itemStyle: { color: '#009a71' } },
          { value: 80,  itemStyle: { color: '#d25f4b' } },
          { value: 250, itemStyle: { color: '#009a71' } },
          { value: 40,  itemStyle: { color: '#d25f4b' } },
          { value: 750, itemStyle: { color: '#888' } },
        ],
      },
    ],
  },
};
