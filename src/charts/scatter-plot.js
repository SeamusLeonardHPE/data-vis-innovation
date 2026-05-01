export default {
  height: 240,
  option: {
    tooltip: {
      trigger: 'item',
      formatter: (p) => `${p.data[2]}<br/>Latency: ${p.data[0]}ms<br/>Throughput: ${p.data[1]} MB/s`,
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
          [7.2, 420, 'node-07'], [9.4, 380, 'node-08'], [12,  280, 'node-09'],
          [18,  210, 'node-10'], [24,  160, 'node-11'], [35,  120, 'node-12'],
        ],
        color: '#01A982',
        symbolSize: 10,
      },
    ],
  },
};
