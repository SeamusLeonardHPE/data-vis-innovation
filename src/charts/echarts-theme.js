// Register a named ECharts theme that applies the HPE design system font
// to all text elements (axis labels, legend, tooltip, titles, etc.).
// Import this module once (in main.jsx) before any chart renders.
// Pass theme="hpe" to every ReactECharts instance.

import * as echarts from 'echarts';

const HPE_FONT = 'HPE Graphik, Arial, sans-serif';

echarts.registerTheme('hpe', {
  textStyle: {
    fontFamily: HPE_FONT,
  },
  title: {
    textStyle: { fontFamily: HPE_FONT },
    subtextStyle: { fontFamily: HPE_FONT },
  },
  legend: {
    textStyle: { fontFamily: HPE_FONT },
  },
  tooltip: {
    textStyle: { fontFamily: HPE_FONT },
  },
  axisLabel: {
    fontFamily: HPE_FONT,
  },
});
