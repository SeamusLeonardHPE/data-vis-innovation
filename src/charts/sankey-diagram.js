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
          { name: 'Ingested' },
          { name: 'Deduplicated' },
          { name: 'Compressed' },
          { name: 'Stored Local' },
          { name: 'Replicated' },
          { name: 'Failed' },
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
