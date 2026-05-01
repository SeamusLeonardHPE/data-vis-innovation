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
          { value: 120, itemStyle: { color: '#01A982' } },
          { value: 80,  itemStyle: { color: '#FC5A1F' } },
          { value: 250, itemStyle: { color: '#01A982' } },
          { value: 40,  itemStyle: { color: '#FC5A1F' } },
          { value: 750, itemStyle: { color: '#888' } },
        ],
      },
    ],
  },
};
