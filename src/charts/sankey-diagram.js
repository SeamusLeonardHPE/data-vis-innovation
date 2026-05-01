export default {
  height: 240,
  option: {
    tooltip: { trigger: 'item', triggerOn: 'mousemove' },
    series: [
      {
        type: 'sankey',
        layout: 'none',
        emphasis: { focus: 'adjacency' },
        data: [
          { name: 'Ingested',     itemStyle: { color: '#0070f8' } },
          { name: 'Deduplicated', itemStyle: { color: '#009a71' } },
          { name: 'Compressed',   itemStyle: { color: '#7764fc' } },
          { name: 'Stored Local', itemStyle: { color: '#003cae' } },
          { name: 'Replicated',   itemStyle: { color: '#cc54a4' } },
          { name: 'Failed',       itemStyle: { color: '#d25f4b' } },
        ],
        links: [
          { source: 'Ingested',     target: 'Deduplicated', value: 1200 },
          { source: 'Ingested',     target: 'Failed',        value: 48 },
          { source: 'Deduplicated', target: 'Compressed',    value: 840 },
          { source: 'Deduplicated', target: 'Failed',        value: 24 },
          { source: 'Compressed',   target: 'Stored Local',  value: 780 },
          { source: 'Stored Local', target: 'Replicated',    value: 650 },
        ],
        lineStyle: { color: 'source', opacity: 0.5 },
      },
    ],
  },
};
