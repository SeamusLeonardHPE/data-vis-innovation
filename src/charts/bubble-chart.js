export default {
  height: 240,
  option: {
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
        // symbolSize encodes volume (TB) — area proportional to value
        symbolSize: (data) => Math.sqrt(data[2]) * 1.8,
        data: [
          [1.5, 920, 480, 'Cluster A'],
          [3.2, 720, 320, 'Cluster B'],
          [5.8, 540, 650, 'Cluster C'],
          [8.1, 420, 210, 'Cluster D'],
          [12,  320, 890, 'Cluster E'],
          [18,  240, 150, 'Cluster F'],
        ],
        color: '#0070f8',
      },
    ],
  },
};
