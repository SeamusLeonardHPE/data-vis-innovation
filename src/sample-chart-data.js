// sample-chart-data.js
//
// Standalone ECharts `option` objects for chart type previews.
// All sample data uses HPE-relevant context: nodes, volumes, latency, backup jobs,
// tenants, clusters, alert resolution stages, storage tiers.
//
// NOT currently imported anywhere — reviewed and integrated in Phase 4.
//
// Keys match schema visualization ids.
// Import in Phase 4 as: import { SAMPLE_DATA } from './sample-chart-data.js'

// ─── Compare ──────────────────────────────────────────────────────────────────

export const barChart = {
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'category',
    data: ['Cluster A', 'Cluster B', 'Cluster C', 'Cluster D', 'Cluster E'],
  },
  yAxis: { type: 'value', name: 'Used Capacity (TB)', nameLocation: 'end' },
  series: [
    {
      name: 'Used Capacity',
      type: 'bar',
      data: [320, 480, 210, 550, 390],
      color: '#01A982',
    },
  ],
};

export const stackedBar = {
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  legend: { data: ['Succeeded', 'Failed', 'Pending'] },
  xAxis: {
    type: 'category',
    data: ['System A', 'System B', 'System C', 'System D', 'System E'],
  },
  yAxis: { type: 'value', name: 'Backup Jobs' },
  series: [
    {
      name: 'Succeeded',
      type: 'bar',
      stack: 'jobs',
      data: [204, 178, 245, 190, 312],
      color: '#01A982',
    },
    {
      name: 'Failed',
      type: 'bar',
      stack: 'jobs',
      data: [12, 28, 5, 18, 7],
      color: '#FC5A1F',
    },
    {
      name: 'Pending',
      type: 'bar',
      stack: 'jobs',
      data: [34, 12, 20, 42, 15],
      color: '#FFC805',
    },
  ],
};

export const groupedBar = {
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  legend: { data: ['Succeeded', 'Failed'] },
  xAxis: {
    type: 'category',
    data: ['EMEA', 'APAC', 'AMER', 'LATAM'],
  },
  yAxis: { type: 'value', name: 'Backup Jobs' },
  series: [
    { name: 'Succeeded', type: 'bar', data: [412, 378, 530, 180], color: '#01A982' },
    { name: 'Failed', type: 'bar', data: [22, 35, 18, 41], color: '#FC5A1F' },
  ],
};

// Lollipop: thin bar + pictorialBar circle at end to simulate line-and-dot
export const lollipopChart = {
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'value', name: 'Utilisation (%)' },
  yAxis: {
    type: 'category',
    data: ['node-07', 'node-12', 'node-03', 'node-09', 'node-01', 'node-15'],
    inverse: true,
  },
  series: [
    {
      type: 'bar',
      data: [94, 87, 82, 76, 71, 65],
      barWidth: 2,
      color: '#01A982',
      z: 1,
      itemStyle: { borderRadius: 0 },
    },
    {
      type: 'pictorialBar',
      symbol: 'circle',
      symbolSize: [12, 12],
      symbolPosition: 'end',
      data: [94, 87, 82, 76, 71, 65],
      color: '#01A982',
      z: 2,
    },
  ],
};

// ─── Trend ────────────────────────────────────────────────────────────────────

export const lineChart = {
  tooltip: { trigger: 'axis' },
  legend: { data: ['Cluster A', 'Cluster B'] },
  xAxis: {
    type: 'category',
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    boundaryGap: false,
  },
  yAxis: { type: 'value', name: 'CPU Usage (%)', max: 100 },
  series: [
    {
      name: 'Cluster A',
      type: 'line',
      smooth: true,
      data: [42, 58, 61, 74, 69, 45, 38],
      color: '#01A982',
    },
    {
      name: 'Cluster B',
      type: 'line',
      smooth: true,
      data: [38, 42, 55, 68, 71, 52, 40],
      color: '#7630EA',
    },
  ],
};

export const areaChart = {
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'category',
    data: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    boundaryGap: false,
  },
  yAxis: { type: 'value', name: 'Backup Volume (TB)' },
  series: [
    {
      name: 'Backup Volume',
      type: 'line',
      areaStyle: { opacity: 0.3 },
      smooth: true,
      data: [120, 145, 138, 160, 175, 168],
      color: '#01A982',
    },
  ],
};

export const stackedArea = {
  tooltip: { trigger: 'axis' },
  legend: { data: ['Protected', 'Unprotected', 'Pending'] },
  xAxis: {
    type: 'category',
    data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    boundaryGap: false,
  },
  yAxis: { type: 'value', name: 'Volume (TB)' },
  series: [
    {
      name: 'Protected',
      type: 'line',
      stack: 'volumes',
      areaStyle: { opacity: 0.6 },
      data: [820, 850, 910, 890, 940, 980],
      color: '#01A982',
    },
    {
      name: 'Unprotected',
      type: 'line',
      stack: 'volumes',
      areaStyle: { opacity: 0.6 },
      data: [340, 310, 290, 320, 280, 250],
      color: '#FC5A1F',
    },
    {
      name: 'Pending',
      type: 'line',
      stack: 'volumes',
      areaStyle: { opacity: 0.6 },
      data: [80, 95, 70, 110, 85, 60],
      color: '#FFC805',
    },
  ],
};

// Bump chart: line chart with inverted rank axis, each series is a node
export const bumpChart = {
  tooltip: { trigger: 'axis' },
  legend: { data: ['node-01', 'node-02', 'node-03', 'node-04', 'node-05'] },
  xAxis: {
    type: 'category',
    data: ['Q1', 'Q2', 'Q3', 'Q4'],
    boundaryGap: false,
  },
  yAxis: {
    type: 'value',
    name: 'Rank (1 = best)',
    inverse: true,
    min: 1,
    max: 5,
    interval: 1,
  },
  series: [
    { name: 'node-01', type: 'line', smooth: false, data: [3, 1, 2, 1], color: '#01A982', symbolSize: 8 },
    { name: 'node-02', type: 'line', smooth: false, data: [1, 2, 1, 3], color: '#7630EA', symbolSize: 8 },
    { name: 'node-03', type: 'line', smooth: false, data: [2, 4, 3, 2], color: '#00C8FF', symbolSize: 8 },
    { name: 'node-04', type: 'line', smooth: false, data: [5, 3, 4, 4], color: '#FFC805', symbolSize: 8 },
    { name: 'node-05', type: 'line', smooth: false, data: [4, 5, 5, 5], color: '#FC5A1F', symbolSize: 8 },
  ],
};

// Waterfall: transparent placeholder + coloured change bars
// Represents capacity changes across allocation events.
// Positive = green (allocation), Negative = red (decommission), totals = grey.
export const waterfallChart = {
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
    formatter: (params) => {
      const bar = params.find((p) => p.seriesName === 'Change');
      return bar ? `${params[0].name}: ${bar.value > 0 ? '+' : ''}${bar.value} TB` : '';
    },
  },
  xAxis: {
    type: 'category',
    data: ['Opening', '+Expansion', '−Archive', '+New Tenant', '−Decommission', 'Closing'],
  },
  yAxis: { type: 'value', name: 'Capacity (TB)' },
  series: [
    {
      // Transparent placeholder sets the starting height of each visible bar
      name: 'base',
      type: 'bar',
      stack: 'wf',
      silent: true,
      itemStyle: { color: 'transparent', borderColor: 'transparent' },
      data: [0, 500, 620 - 120, 540, 790 - 40, 0],
    },
    {
      name: 'Change',
      type: 'bar',
      stack: 'wf',
      data: [
        { value: 500, itemStyle: { color: '#888' } },      // Opening total
        { value: 120, itemStyle: { color: '#01A982' } },   // +Expansion
        { value: 80, itemStyle: { color: '#FC5A1F' } },    // −Archive
        { value: 250, itemStyle: { color: '#01A982' } },   // +New Tenant
        { value: 40, itemStyle: { color: '#FC5A1F' } },    // −Decommission
        { value: 750, itemStyle: { color: '#888' } },      // Closing total
      ],
    },
  ],
};

// ─── Composition ──────────────────────────────────────────────────────────────

export const pieChart = {
  tooltip: { trigger: 'item', formatter: '{b}: {c} TB ({d}%)' },
  legend: { orient: 'vertical', left: 'left' },
  series: [
    {
      name: 'Storage State',
      type: 'pie',
      radius: '60%',
      data: [
        { value: 1840, name: 'Used', itemStyle: { color: '#01A982' } },
        { value: 640, name: 'Available', itemStyle: { color: '#00C8FF' } },
        { value: 320, name: 'Reserved', itemStyle: { color: '#FFC805' } },
      ],
      label: { formatter: '{b}\n{d}%' },
    },
  ],
};

export const donutChart = {
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: { orient: 'vertical', left: 'left' },
  series: [
    {
      name: 'Volume Protection',
      type: 'pie',
      radius: ['40%', '70%'],
      label: {
        show: true,
        position: 'center',
        formatter: '74%\nProtected',
        fontSize: 14,
        fontWeight: 'bold',
      },
      emphasis: {
        label: { show: false },
      },
      data: [
        { value: 2840, name: 'Protected', itemStyle: { color: '#01A982' } },
        { value: 620, name: 'Unprotected', itemStyle: { color: '#FC5A1F' } },
        { value: 340, name: 'Pending', itemStyle: { color: '#FFC805' } },
      ],
    },
  ],
};

export const treemap = {
  tooltip: { trigger: 'item', formatter: '{b}: {c} TB' },
  series: [
    {
      name: 'Storage',
      type: 'treemap',
      data: [
        {
          name: 'Site US-West',
          value: 1200,
          children: [
            {
              name: 'Cluster A',
              value: 480,
              children: [
                { name: 'Vol-01', value: 240 },
                { name: 'Vol-02', value: 240 },
              ],
            },
            {
              name: 'Cluster B',
              value: 720,
              children: [
                { name: 'Vol-03', value: 360 },
                { name: 'Vol-04', value: 360 },
              ],
            },
          ],
        },
        {
          name: 'Site EU-Central',
          value: 900,
          children: [
            { name: 'Cluster C', value: 540 },
            { name: 'Cluster D', value: 360 },
          ],
        },
        {
          name: 'Site AP-South',
          value: 600,
          children: [
            { name: 'Cluster E', value: 600 },
          ],
        },
      ],
    },
  ],
};

// ─── Distribution ─────────────────────────────────────────────────────────────

// Histogram: bar chart with barWidth 99% (bars touching) for continuous data
export const histogram = {
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  xAxis: {
    type: 'category',
    data: ['0–10ms', '10–20ms', '20–30ms', '30–50ms', '50–100ms', '100–200ms', '200ms+'],
    name: 'Response Time',
    nameLocation: 'center',
    nameGap: 30,
  },
  yAxis: { type: 'value', name: 'Request Count' },
  series: [
    {
      name: 'Requests',
      type: 'bar',
      data: [120, 890, 1240, 680, 310, 85, 22],
      barWidth: '99%',
      color: '#01A982',
      itemStyle: { borderRadius: 0 },
    },
  ],
};

// Box plot: ECharts boxplot series, data is [min, Q1, median, Q3, max]
export const boxPlot = {
  tooltip: {
    trigger: 'item',
    formatter: (param) =>
      `${param.name}<br/>Max: ${param.data[4]}ms<br/>Q3: ${param.data[3]}ms<br/>Median: ${param.data[2]}ms<br/>Q1: ${param.data[1]}ms<br/>Min: ${param.data[0]}ms`,
  },
  xAxis: {
    type: 'category',
    data: ['Tier 1 (NVMe)', 'Tier 2 (SSD)', 'Tier 3 (HDD)', 'Archive'],
  },
  yAxis: { type: 'value', name: 'Latency (ms)' },
  series: [
    {
      name: 'Latency',
      type: 'boxplot',
      data: [
        [0.8, 1.2, 1.5, 2.1, 4.2],
        [2.1, 3.4, 4.8, 7.2, 18.5],
        [12, 18, 24, 38, 95],
        [85, 140, 180, 240, 520],
      ],
      color: '#01A982',
    },
  ],
};

// ─── Relationship ─────────────────────────────────────────────────────────────

export const scatterPlot = {
  tooltip: {
    trigger: 'item',
    formatter: (p) =>
      `${p.data[2]}<br/>Latency: ${p.data[0]}ms<br/>Throughput: ${p.data[1]} MB/s`,
  },
  xAxis: { type: 'value', name: 'Latency (ms)', nameLocation: 'center', nameGap: 30 },
  yAxis: { type: 'value', name: 'Throughput (MB/s)' },
  series: [
    {
      name: 'Nodes',
      type: 'scatter',
      data: [
        [1.2, 980, 'node-01'], [1.8, 850, 'node-02'], [2.4, 720, 'node-03'],
        [3.1, 680, 'node-04'], [4.2, 540, 'node-05'], [5.8, 480, 'node-06'],
        [7.2, 420, 'node-07'], [9.4, 380, 'node-08'], [12, 280, 'node-09'],
        [18, 210, 'node-10'], [24, 160, 'node-11'], [35, 120, 'node-12'],
      ],
      color: '#01A982',
      symbolSize: 10,
    },
  ],
};

export const bubbleChart = {
  tooltip: {
    trigger: 'item',
    formatter: (p) =>
      `${p.data[3]}<br/>Latency: ${p.data[0]}ms<br/>Throughput: ${p.data[1]} MB/s<br/>Volume: ${p.data[2]} TB`,
  },
  xAxis: { type: 'value', name: 'Latency (ms)', nameLocation: 'center', nameGap: 30 },
  yAxis: { type: 'value', name: 'Throughput (MB/s)' },
  series: [
    {
      name: 'Systems',
      type: 'scatter',
      data: [
        [1.5, 920, 480, 'Cluster A'],
        [3.2, 720, 320, 'Cluster B'],
        [5.8, 540, 650, 'Cluster C'],
        [8.1, 420, 210, 'Cluster D'],
        [12, 320, 890, 'Cluster E'],
        [18, 240, 150, 'Cluster F'],
      ],
      // Bubble size encodes volume (TB) — area proportional to value
      symbolSize: (data) => Math.sqrt(data[2]) * 1.8,
      color: '#01A982',
    },
  ],
};

export const heatmap = {
  tooltip: { position: 'top', formatter: (p) => `${p.data[2]} alerts` },
  xAxis: {
    type: 'category',
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    splitArea: { show: true },
  },
  yAxis: {
    type: 'category',
    data: ['00:00', '06:00', '12:00', '18:00'],
    splitArea: { show: true },
  },
  visualMap: {
    min: 0,
    max: 50,
    calculable: true,
    orient: 'horizontal',
    left: 'center',
    bottom: '2%',
    inRange: { color: ['#e8f5f0', '#01A982'] },
  },
  series: [
    {
      name: 'Alerts',
      type: 'heatmap',
      data: [
        [0, 0, 2], [1, 0, 1], [2, 0, 3], [3, 0, 4], [4, 0, 8], [5, 0, 1], [6, 0, 0],
        [0, 1, 5], [1, 1, 12], [2, 1, 18], [3, 1, 22], [4, 1, 30], [5, 1, 4], [6, 1, 2],
        [0, 2, 18], [1, 2, 35], [2, 2, 42], [3, 2, 48], [4, 2, 50], [5, 2, 8], [6, 2, 3],
        [0, 3, 12], [1, 3, 28], [2, 3, 35], [3, 3, 40], [4, 3, 38], [5, 3, 5], [6, 3, 2],
      ],
      label: { show: false },
    },
  ],
};

export const radarChart = {
  tooltip: {},
  legend: { data: ['Cluster A', 'Cluster B'] },
  radar: {
    indicator: [
      { name: 'Latency', max: 100 },
      { name: 'Throughput', max: 100 },
      { name: 'IOPS', max: 100 },
      { name: 'Availability', max: 100 },
      { name: 'Capacity Util.', max: 100 },
    ],
  },
  series: [
    {
      name: 'Performance',
      type: 'radar',
      data: [
        {
          value: [85, 90, 78, 99, 62],
          name: 'Cluster A',
          itemStyle: { color: '#01A982' },
          areaStyle: { opacity: 0.2 },
        },
        {
          value: [72, 68, 85, 97, 88],
          name: 'Cluster B',
          itemStyle: { color: '#7630EA' },
          areaStyle: { opacity: 0.2 },
        },
      ],
    },
  ],
};

// Chord diagram: ECharts does not have a native chord type.
// Approximated with a circular graph layout.
// Note: a true chord diagram requires d3-chord or echarts-gl.
export const chordDiagram = {
  tooltip: {},
  series: [
    {
      type: 'graph',
      layout: 'circular',
      circular: { rotateLabel: true },
      roam: false,
      data: [
        { name: 'US-West', value: 480, symbolSize: 48 },
        { name: 'EU-Central', value: 380, symbolSize: 38 },
        { name: 'AP-South', value: 320, symbolSize: 32 },
        { name: 'US-East', value: 280, symbolSize: 28 },
        { name: 'AP-North', value: 200, symbolSize: 20 },
      ],
      links: [
        { source: 'US-West', target: 'EU-Central', value: 120 },
        { source: 'US-West', target: 'AP-South', value: 80 },
        { source: 'EU-Central', target: 'AP-South', value: 60 },
        { source: 'US-East', target: 'EU-Central', value: 90 },
        { source: 'US-East', target: 'US-West', value: 150 },
        { source: 'AP-North', target: 'AP-South', value: 70 },
        { source: 'AP-North', target: 'EU-Central', value: 40 },
      ],
      lineStyle: { opacity: 0.7, width: 2, curveness: 0.3, color: '#01A982' },
      label: { show: true, color: '#333' },
      color: ['#01A982', '#7630EA', '#00C8FF', '#FFC805', '#FC5A1F'],
    },
  ],
};

// ─── Flow ─────────────────────────────────────────────────────────────────────

export const sankeyDiagram = {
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
        { source: 'Ingested', target: 'Deduplicated', value: 1200 },
        { source: 'Ingested', target: 'Failed', value: 48 },
        { source: 'Deduplicated', target: 'Compressed', value: 840 },
        { source: 'Deduplicated', target: 'Failed', value: 24 },
        { source: 'Compressed', target: 'Stored Local', value: 780 },
        { source: 'Stored Local', target: 'Replicated', value: 650 },
      ],
      lineStyle: { color: 'source', opacity: 0.5 },
    },
  ],
};

export const funnelChart = {
  tooltip: { trigger: 'item', formatter: '{b}: {c}' },
  series: [
    {
      name: 'Alert Resolution',
      type: 'funnel',
      left: '10%',
      width: '80%',
      label: { position: 'inside', formatter: '{b}\n{c}' },
      data: [
        { value: 1240, name: 'Raised', itemStyle: { color: '#FC5A1F' } },
        { value: 980, name: 'Acknowledged', itemStyle: { color: '#FFC805' } },
        { value: 720, name: 'Investigating', itemStyle: { color: '#00C8FF' } },
        { value: 540, name: 'Resolved', itemStyle: { color: '#01A982' } },
        { value: 480, name: 'Closed', itemStyle: { color: '#888' } },
      ],
    },
  ],
};

// ─── Topology ─────────────────────────────────────────────────────────────────

export const dependencyGraph = {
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
        { name: 'API Gateway', symbolSize: 42, itemStyle: { color: '#01A982' } },
        { name: 'Auth Service', symbolSize: 30, itemStyle: { color: '#7630EA' } },
        { name: 'Data Service', symbolSize: 34, itemStyle: { color: '#7630EA' } },
        { name: 'Cache', symbolSize: 24, itemStyle: { color: '#00C8FF' } },
        { name: 'Backup Agent', symbolSize: 30, itemStyle: { color: '#00C8FF' } },
        { name: 'Storage Pool', symbolSize: 40, itemStyle: { color: '#FFC805' } },
        { name: 'Monitor', symbolSize: 26, itemStyle: { color: '#FC5A1F' } },
      ],
      links: [
        { source: 'API Gateway', target: 'Auth Service' },
        { source: 'API Gateway', target: 'Data Service' },
        { source: 'Data Service', target: 'Cache' },
        { source: 'Data Service', target: 'Backup Agent' },
        { source: 'Backup Agent', target: 'Storage Pool' },
        { source: 'Data Service', target: 'Storage Pool' },
        { source: 'Monitor', target: 'Backup Agent' },
        { source: 'Monitor', target: 'Storage Pool' },
      ],
    },
  ],
};

// Tree diagram: tenant → cluster → node → volume hierarchy
export const treeDiagram = {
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
                {
                  name: 'node-01',
                  children: [{ name: 'vol-A' }, { name: 'vol-B' }],
                },
                {
                  name: 'node-02',
                  children: [{ name: 'vol-C' }],
                },
              ],
            },
            {
              name: 'EU-Central',
              children: [
                {
                  name: 'node-03',
                  children: [{ name: 'vol-D' }, { name: 'vol-E' }],
                },
              ],
            },
          ],
        },
      ],
      top: '8%',
      left: '10%',
      bottom: '8%',
      right: '20%',
      symbol: 'emptyCircle',
      symbolSize: 8,
      label: {
        position: 'left',
        verticalAlign: 'middle',
        align: 'right',
        fontSize: 11,
      },
      leaves: {
        label: {
          position: 'right',
          verticalAlign: 'middle',
          align: 'left',
        },
      },
      expandAndCollapse: true,
      animationDuration: 550,
    },
  ],
};

// ─── Map / Choropleth ─────────────────────────────────────────────────────────
// Note: map-chart and choropleth-map require geographic boundary data (GeoJSON).
// These are deferred — wire up in Phase 4 alongside a GeoJSON source.

// ─── Consolidated export map (keyed by schema visualization id) ────────────────

export const SAMPLE_DATA = {
  'bar-chart': barChart,
  'stacked-bar': stackedBar,
  'grouped-bar': groupedBar,
  'lollipop-chart': lollipopChart,
  'line-chart': lineChart,
  'area-chart': areaChart,
  'stacked-area': stackedArea,
  'bump-chart': bumpChart,
  'waterfall-chart': waterfallChart,
  'pie-chart': pieChart,
  'donut-chart': donutChart,
  'treemap': treemap,
  'histogram': histogram,
  'box-plot': boxPlot,
  'scatter-plot': scatterPlot,
  'bubble-chart': bubbleChart,
  'heatmap': heatmap,
  'radar-chart': radarChart,
  'chord-diagram': chordDiagram,
  'sankey-diagram': sankeyDiagram,
  'funnel-chart': funnelChart,
  'dependency-graph': dependencyGraph,
  'tree-diagram': treeDiagram,
};
