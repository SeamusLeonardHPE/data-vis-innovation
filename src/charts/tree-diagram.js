export default {
  height: 240,
  option: {
    tooltip: { trigger: 'item', triggerOn: 'mousemove' },
    series: [
      {
        type: 'tree',
        orient: 'TB',
        data: [
          {
            name: 'Acme Corp',
            children: [
              {
                name: 'US-West',
                children: [
                  { name: 'node-01', children: [{ name: 'vol-A' }, { name: 'vol-B' }] },
                  { name: 'node-02', children: [{ name: 'vol-C' }] },
                ],
              },
              {
                name: 'EU-Central',
                children: [
                  { name: 'node-03', children: [{ name: 'vol-D' }, { name: 'vol-E' }] },
                ],
              },
            ],
          },
        ],
        top: '5%',
        left: '10%',
        bottom: '5%',
        right: '20%',
        symbol: 'emptyCircle',
        symbolSize: 8,
        label: { position: 'left', verticalAlign: 'middle', align: 'right', fontSize: 11 },
        leaves: { label: { position: 'right', verticalAlign: 'middle', align: 'left' } },
        expandAndCollapse: true,
        animationDuration: 550,
      },
    ],
  },
};
