export default {
  height: 240,
  option: {
    tooltip: { trigger: 'item', formatter: '{b}: {c} TB' },
    color: ['#0070f8', '#009a71', '#7764fc', '#003cae', '#cc54a4', '#04909d', '#6c2b7c', '#d25f4b'],
    series: [
      {
        name: 'Storage',
        type: 'treemap',
        data: [
          {
            name: 'Site US-West',
            value: 1200,
            children: [
              { name: 'Cluster A', value: 480, children: [{ name: 'Vol-01', value: 240 }, { name: 'Vol-02', value: 240 }] },
              { name: 'Cluster B', value: 720, children: [{ name: 'Vol-03', value: 360 }, { name: 'Vol-04', value: 360 }] },
            ],
          },
          {
            name: 'Site EU-Central',
            value: 900,
            children: [{ name: 'Cluster C', value: 540 }, { name: 'Cluster D', value: 360 }],
          },
          {
            name: 'Site AP-South',
            value: 600,
            children: [{ name: 'Cluster E', value: 600 }],
          },
        ],
      },
    ],
  },
};
