import barChart from './bar-chart.js';
import stackedBar from './stacked-bar.js';
import groupedBar from './grouped-bar.js';
import lollipopChart from './lollipop-chart.js';
import lineChart from './line-chart.js';
import areaChart from './area-chart.js';
import stackedArea from './stacked-area.js';
import bumpChart from './bump-chart.js';
import waterfallChart from './waterfall-chart.js';
import pieChart from './pie-chart.js';
import donutChart from './donut-chart.js';
import treemap from './treemap.js';
import histogram from './histogram.js';
import boxPlot from './box-plot.js';
import scatterPlot from './scatter-plot.js';
import bubbleChart from './bubble-chart.js';
import heatmap from './heatmap.js';
import radarChart from './radar-chart.js';
import sankeyDiagram from './sankey-diagram.js';
import funnelChart from './funnel-chart.js';
import dependencyGraph from './dependency-graph.js';
import treeDiagram from './tree-diagram.js';
import chordDiagram from './chord-diagram.js';
import mapChart from './map-chart.js';
import choroplethMap from './choropleth-map.js';

// Keys must match the `id` field in refined-schema-v2.json visualization records.
export const CHART_REGISTRY = {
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
  treemap,
  histogram,
  'box-plot': boxPlot,
  'scatter-plot': scatterPlot,
  'bubble-chart': bubbleChart,
  heatmap,
  'radar-chart': radarChart,
  'sankey-diagram': sankeyDiagram,
  'funnel-chart': funnelChart,
  'dependency-graph': dependencyGraph,
  'tree-diagram': treeDiagram,
  'chord-diagram': chordDiagram,
  'map-chart': mapChart,
  'choropleth-map': choroplethMap,
};
