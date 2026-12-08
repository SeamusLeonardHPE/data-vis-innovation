import * as echarts from 'echarts';

// Storage provisioned (TB) per US state — simulated HPE infrastructure data.
const STORAGE_DATA = [
  { name: 'California',      value: 4820 },
  { name: 'Texas',           value: 3940 },
  { name: 'New York',        value: 3210 },
  { name: 'Virginia',        value: 2980 },
  { name: 'Washington',      value: 2640 },
  { name: 'Ohio',            value: 2100 },
  { name: 'Illinois',        value: 1980 },
  { name: 'Georgia',         value: 1760 },
  { name: 'Oregon',          value: 1540 },
  { name: 'Florida',         value: 1420 },
  { name: 'Massachusetts',   value: 1180 },
  { name: 'Colorado',        value:  980 },
  { name: 'North Carolina',  value:  840 },
  { name: 'Michigan',        value:  720 },
  { name: 'Arizona',         value:  640 },
  { name: 'Minnesota',       value:  520 },
  { name: 'New Jersey',      value:  480 },
  { name: 'Tennessee',       value:  360 },
  { name: 'Utah',            value:  280 },
  { name: 'Nevada',          value:  240 },
];

export default {
  height: 320,
  option: null,
  async load() {
    const res = await fetch(`${import.meta.env.BASE_URL}geo/usa.json`);
    const usaJson = await res.json();
    echarts.registerMap('USA', usaJson, {
      Alaska:        { left: -131, top: 25, width: 15 },
      Hawaii:        { left: -110, top: 28, width: 5 },
      'Puerto Rico': { left: -76,  top: 26, width: 2 },
    });
    return {
      title: {
        text: 'Storage Provisioned by State (TB)',
        subtext: 'US infrastructure · simulated data',
        left: 'left',
        textStyle: { fontSize: 13, fontWeight: 'bold' },
        subtextStyle: { fontSize: 11 },
      },
      tooltip: {
        trigger: 'item',
        formatter: (p) =>
          p.value
            ? `${p.name}<br/>Provisioned: <b>${p.value.toLocaleString()} TB</b>`
            : `${p.name}<br/>No data`,
      },
      visualMap: {
        type: 'continuous',
        min: 0,
        max: 5000,
        orient: 'horizontal',
        left: 'center',
        bottom: 0,
        text: ['5,000 TB', '0'],
        // HPE: background.info → categorical C4 (light to dark blue)
        inRange: { color: ['#e3f1ff', '#003cae'] },
        textStyle: { fontSize: 11 },
        calculable: true,
      },
      series: [
        {
          name: 'Storage Provisioned',
          type: 'map',
          map: 'USA',
          roam: false,
          emphasis: {
            label: { show: false },
            itemStyle: { areaColor: '#7764fc' },
          },
          itemStyle: {
            areaColor: '#f0f0f0',
            borderColor: '#ffffff',
            borderWidth: 1,
          },
          data: STORAGE_DATA,
        },
      ],
    };
  },
};
