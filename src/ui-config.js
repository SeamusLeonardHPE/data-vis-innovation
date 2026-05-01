// ui-config.js
//
// UI labels, question wording, intent groupings, and flow order.
// This is the only file that should change when the UI structure changes
// (e.g. adding a new intent button, renaming a task label, reordering options).
//
// Recommendation logic lives in engine.js — do not duplicate it here.
// mapsToIntent / mapsToTask link UI options to schema node IDs.
// boostPrimary is a tiebreaker when schema strengths are equal for a task.

import { getRecommendationsForTask, getRecommendationsForIntent } from './engine.js';

export const INTENTS = [
  {
    id: 'compare',
    label: 'Compare values',
    description: 'Which is bigger, smaller, better, or worse?',
    example: '"Which product sells the most?"',
    mapsToIntent: 'compare',
  },
  {
    id: 'change',
    label: 'Show change over time',
    description: 'How something increases, decreases, or trends',
    example: '"How have sales changed over the last year?"',
    mapsToIntent: 'trend',
  },
  {
    id: 'proportions',
    label: 'Show parts of a whole',
    description: 'How a total is split into pieces',
    example: '"What percentage comes from each category?"',
    mapsToIntent: 'composition',
  },
  {
    id: 'distribution',
    label: 'See how values are spread',
    description: 'Where values are concentrated or how varied they are',
    example: '"Are most values clustered or spread out?"',
    mapsToIntent: 'distribution',
  },
  {
    id: 'relationships',
    label: 'See how things relate',
    description: 'Whether two or more things move together',
    example: '"Does revenue increase with traffic?"',
    mapsToIntent: 'relationship',
  },
  {
    id: 'flow',
    label: 'Show how something flows',
    description: 'How things move through stages or between steps',
    example: '"Where do users drop off in a process?"',
    mapsToIntent: 'flow',
  },
  {
    id: 'structure',
    label: 'Show how things are organised',
    description: 'How parts are structured or connected',
    example: '"How are systems or teams linked?"',
    mapsToIntent: 'topology',
  },
  {
    id: 'location',
    label: 'Show where things happen',
    description: 'How values vary by location',
    example: '"Which regions perform best?"',
    mapsToIntent: 'geographic',
  },
  {
    id: 'not-sure',
    label: 'Not sure',
    description: 'Help me figure it out',
    example: null,
    mapsToIntent: null,
  },
];

export const TASKS_BY_INTENT = {
  compare: [
    { id: 'biggest-vs-smallest', label: 'Biggest vs smallest',               mapsToTask: 'compare-categories',                    boostPrimary: 'bar-chart' },
    { id: 'ranking',             label: 'Ranking',                           mapsToTask: 'rank-and-compare',                      boostPrimary: 'lollipop-chart' },
    { id: 'compare-groups',      label: 'Compare groups',                    mapsToTask: 'compare-categories',                    boostPrimary: 'grouped-bar' },
  ],
  change: [
    { id: 'change-over-time',    label: 'Single metric over time',           mapsToTask: 'show-change-over-time' },
    { id: 'multiple-metrics',    label: 'Multiple metrics over time',        mapsToTask: 'track-multiple-metrics-over-time' },
    { id: 'rank-shifts',         label: 'How rankings shift over time',      mapsToTask: 'rank-and-compare',                      boostPrimary: 'bump-chart' },
  ],
  proportions: [
    { id: 'part-to-whole',       label: 'Parts of a whole',                  mapsToTask: 'show-contribution-to-total' },
    { id: 'changing-proportion', label: 'How composition changes over time', mapsToTask: 'show-proportion-change-over-time' },
  ],
  distribution: [
    { id: 'one-group',           label: 'One group of values',               mapsToTask: 'show-distribution-of-values',           boostPrimary: 'histogram' },
    { id: 'multiple-groups',     label: 'Across multiple groups',            mapsToTask: 'show-distribution-of-values',           boostPrimary: 'box-plot' },
  ],
  relationships: [
    { id: 'two-variables',       label: 'Two numeric variables',             mapsToTask: 'show-relationship-between-variables',   boostPrimary: 'scatter-plot' },
    { id: 'three-variables',     label: 'Three numeric variables',           mapsToTask: 'show-relationship-between-variables',   boostPrimary: 'bubble-chart' },
    { id: 'matrix-comparison',   label: 'Many variables across groups',      mapsToTask: 'show-relationship-between-variables',   boostPrimary: 'heatmap' },
  ],
  flow: [
    { id: 'stage-dropoff',       label: 'Drop-off through stages',           mapsToTask: 'show-movement-between-stages',          boostPrimary: 'funnel-chart' },
    { id: 'volume-flow',         label: 'Volume through a network',          mapsToTask: 'show-movement-between-stages',          boostPrimary: 'sankey-diagram' },
  ],
  structure: [
    { id: 'parent-child',        label: 'Parent\u2013child hierarchy',       mapsToTask: 'show-hierarchical-structure' },
    { id: 'network-connections', label: 'Network connections',               mapsToTask: 'explore-network-connections' },
    { id: 'root-cause',          label: 'Root cause / dependency trace',     mapsToTask: 'trace-root-cause-through-dependencies' },
  ],
  location: [
    { id: 'by-region',    label: 'Values by region or boundary',  mapsToTask: 'compare-by-region',     boostPrimary: 'choropleth-map' },
    { id: 'by-location',  label: 'Specific sites or events',      mapsToTask: 'show-point-locations',  boostPrimary: 'map-chart' },
  ],
};

export const SECONDARY_QUESTION = {
  compare:       'What kind of comparison?',
  change:        'What are you tracking?',
  proportions:   'What kind of composition?',
  distribution:  'One group or multiple?',
  relationships: 'How many variables?',
  flow:          'What kind of flow?',
  structure:     'What kind of structure?',
  location:      'What is your data attached to?',
};

export function getResults(intentId, taskId) {
  if (taskId) {
    const taskList = TASKS_BY_INTENT[intentId];
    const taskEntry = taskList?.find((t) => t.id === taskId);
    if (taskEntry?.mapsToTask) {
      return getRecommendationsForTask(taskEntry.mapsToTask, taskEntry.boostPrimary ?? null);
    }
  }
  if (intentId) {
    const intentEntry = INTENTS.find((i) => i.id === intentId);
    if (intentEntry?.mapsToIntent) {
      return getRecommendationsForIntent(intentEntry.mapsToIntent);
    }
  }
  return null;
}
