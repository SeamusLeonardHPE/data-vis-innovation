export default {
  height: 240,
  option: {
    tooltip: {},
    series: [
      {
        name: 'Service Map',
        type: 'graph',
        layout: 'force',
        roam: true,
        label: { show: true, position: 'right', fontSize: 11 },
        lineStyle: { curveness: 0.1, color: '#ccc' },
        force: { repulsion: 220, edgeLength: 90 },
        data: [
          { name: 'API Gateway',  symbolSize: 42, itemStyle: { color: '#01A982' } },
          { name: 'Auth Service', symbolSize: 30, itemStyle: { color: '#7630EA' } },
          { name: 'Data Service', symbolSize: 34, itemStyle: { color: '#7630EA' } },
          { name: 'Cache',        symbolSize: 24, itemStyle: { color: '#00C8FF' } },
          { name: 'Backup Agent', symbolSize: 30, itemStyle: { color: '#00C8FF' } },
          { name: 'Storage Pool', symbolSize: 40, itemStyle: { color: '#FFC805' } },
          { name: 'Monitor',      symbolSize: 26, itemStyle: { color: '#FC5A1F' } },
        ],
        links: [
          { source: 'API Gateway',  target: 'Auth Service' },
          { source: 'API Gateway',  target: 'Data Service' },
          { source: 'Data Service', target: 'Cache' },
          { source: 'Data Service', target: 'Backup Agent' },
          { source: 'Backup Agent', target: 'Storage Pool' },
          { source: 'Data Service', target: 'Storage Pool' },
          { source: 'Monitor',      target: 'Backup Agent' },
          { source: 'Monitor',      target: 'Storage Pool' },
        ],
      },
    ],
  },
};
