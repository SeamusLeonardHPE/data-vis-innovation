// Chord diagram — data traffic flows between HPE data centre regions.
// Uses ECharts native 'chord' series type (added in ECharts 5.5+).
export default {
  height: 300,
  option: {
    tooltip: {
      formatter: (p) =>
        p.data.source
          ? `${p.data.source} → ${p.data.target}: <b>${p.data.value} TB/day</b>`
          : p.name,
    },
    series: [
      {
        type: 'chord',
        padAngle: 1,
        center: ['50%', '50%'],
        radius: ['60%', '72%'],
        data: [
          { name: 'US-West',    itemStyle: { color: '#0070f8' } },
          { name: 'US-East',    itemStyle: { color: '#009a71' } },
          { name: 'EU-Central', itemStyle: { color: '#7764fc' } },
          { name: 'EU-West',    itemStyle: { color: '#003cae' } },
          { name: 'AP-South',   itemStyle: { color: '#cc54a4' } },
          { name: 'AP-East',    itemStyle: { color: '#04909d' } },
        ],
        itemStyle: {
          borderRadius: [0, 10],
          borderWidth: 2,
          borderColor: '#fff',
        },
        lineStyle: {
          opacity: 0.35,
          color: 'gradient',
        },
        emphasis: {
          focus: 'adjacency',
        },
        label: {
          show: true,
          position: 'outside',
          fontSize: 11,
        },
        links: [
          { source: 'US-West',    target: 'US-East',    value: 420 },
          { source: 'US-West',    target: 'EU-Central',  value: 180 },
          { source: 'US-West',    target: 'AP-South',    value: 240 },
          { source: 'US-East',    target: 'EU-West',     value: 310 },
          { source: 'US-East',    target: 'EU-Central',  value: 140 },
          { source: 'EU-Central', target: 'EU-West',     value: 260 },
          { source: 'EU-Central', target: 'AP-East',     value: 90  },
          { source: 'EU-West',    target: 'US-East',     value: 120 },
          { source: 'AP-South',   target: 'AP-East',     value: 200 },
          { source: 'AP-South',   target: 'US-West',     value: 80  },
          { source: 'AP-East',    target: 'US-West',     value: 110 },
          { source: 'AP-East',    target: 'EU-Central',  value: 70  },
        ],
      },
    ],
  },
};
