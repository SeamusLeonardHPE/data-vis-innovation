// engine.js
//
// Schema traversal, recommendation logic, and narrative keyword scoring.
// The single source of truth for all data-driven decisions.
// UI config (labels, question wording, flow order) lives in ui-config.js.
// No React — pure JS, importable anywhere.

import schemaRaw from './refined-schema-v2.json';

// ─── Schema index ─────────────────────────────────────────────────────────────
// Indexed by id for O(1) lookups everywhere.

export const schemaById = Object.fromEntries(
  schemaRaw.map((entry) => [entry.id, entry]),
);

// ─── Chart lookup ─────────────────────────────────────────────────────────────
// Builds a flat map of every visualization entry that has a recommendation block.
// Components read from CHARTS rather than traversing the schema array directly.

function buildChart(id) {
  const entry = schemaById[id];
  if (!entry || !entry.recommendation) return null;
  const { term, description, recommendation, relations = [] } = entry;
  const alternatives = relations
    .filter((r) => r.type === 'alternative-to')
    .map((r) => schemaById[r.target]?.term)
    .filter(Boolean);
  return {
    name: term,
    description,
    tagline: recommendation.bestFor?.[0] ?? '',
    bestFor: recommendation.bestFor ?? [],
    useWhen: recommendation.useWhen ?? [],
    useCaution: recommendation.useCaution ?? [],
    avoidWhen: recommendation.avoidWhen ?? [],
    alternatives,
  };
}

export const CHARTS = Object.fromEntries(
  schemaRaw
    .filter((e) => e.kind === 'visualization')
    .map((e) => [e.id, buildChart(e.id)])
    .filter(([, v]) => v !== null),
);

// ─── Recommendation engine ────────────────────────────────────────────────────
// Results derived entirely from schema relations.
// boostPrimary is a tiebreaker only — used when two charts share the same
// strength on a task and the schema alone cannot distinguish them.

const STRENGTH_ORDER = { strong: 3, medium: 2, weak: 1 };

export function getRecommendationsForTask(taskId, boostPrimary = null) {
  const task = schemaById[taskId];
  if (!task) return null;
  const vizRelations = (task.relations ?? [])
    .filter((r) => r.type === 'recommends-visualization')
    .slice()
    .sort((a, b) => {
      const diff = (STRENGTH_ORDER[b.strength] ?? 0) - (STRENGTH_ORDER[a.strength] ?? 0);
      if (diff !== 0) return diff;
      if (boostPrimary) {
        if (a.target === boostPrimary) return -1;
        if (b.target === boostPrimary) return 1;
      }
      return 0;
    });
  if (vizRelations.length === 0) return null;
  const [primaryRel, ...secondaryRels] = vizRelations;
  return {
    primary: primaryRel.target,
    secondary: secondaryRels.slice(0, 2).map((r) => r.target),
  };
}

export function getRecommendationsForIntent(intentId) {
  const intent = schemaById[intentId];
  if (!intent) return null;
  const taskIds = (intent.relations ?? [])
    .filter((r) => r.type === 'contains-task')
    .map((r) => r.target);
  // Aggregate strength across all tasks — a chart recommended by multiple tasks scores higher.
  const vizScores = {};
  for (const taskId of taskIds) {
    const task = schemaById[taskId];
    if (!task) continue;
    for (const rel of (task.relations ?? [])) {
      if (rel.type !== 'recommends-visualization') continue;
      vizScores[rel.target] = (vizScores[rel.target] ?? 0) + (STRENGTH_ORDER[rel.strength] ?? 0);
    }
  }
  const sorted = Object.entries(vizScores)
    .sort(([, a], [, b]) => b - a)
    .map(([id]) => id);
  if (sorted.length === 0) return null;
  const [primary, ...rest] = sorted;
  return { primary, secondary: rest.slice(0, 2) };
}

// ─── Narrative keyword scoring ────────────────────────────────────────────────
// Free text → keyword match → schema traversal. No AI inference.

const INTENT_KEYWORDS = {
  compare:      ['compare', 'difference', 'bigger', 'smaller', 'highest', 'lowest', 'vs', 'versus', 'best', 'worst', 'rank', 'ranking', 'top', 'bottom'],
  trend:        ['change', 'trend', 'over time', 'growth', 'increase', 'decrease', 'monthly', 'weekly', 'yearly', 'timeline', 'progress'],
  composition:  ['proportion', 'percentage', 'percent', 'part of', 'share', 'breakdown', 'slice', 'split', 'composition', 'makeup'],
  distribution: ['spread', 'distribution', 'range', 'outlier', 'cluster', 'varied', 'variability', 'concentrated', 'skew'],
  relationship: ['relationship', 'correlation', 'related', 'impact', 'affect', 'influence', 'together', 'connect'],
  flow:         ['flow', 'funnel', 'drop off', 'drop-off', 'movement', 'stage', 'conversion', 'pipeline', 'step'],
  topology:     ['structure', 'hierarchy', 'tree', 'dependency', 'connected', 'network', 'org chart', 'parent', 'child', 'link'],
  geographic:   ['location', 'region', 'map', 'geographic', 'country', 'city', 'where', 'place', 'area'],
};

const TASK_KEYWORDS = {
  'compare-categories':                  ['compare categories', 'by category', 'across groups', 'per category'],
  'rank-and-compare':                    ['rank', 'top', 'bottom', 'order', 'sorted', 'highest', 'lowest'],
  'show-change-over-time':               ['over time', 'timeline', 'trend', 'history', 'progress'],
  'track-multiple-metrics-over-time':    ['multiple metrics', 'compare over time', 'several over time'],
  'show-contribution-to-total':          ['percentage', 'share', 'part of total', 'proportion', 'breakdown'],
  'show-distribution-of-values':         ['distribution', 'spread', 'outliers', 'range', 'skew'],
  'show-relationship-between-variables': ['correlation', 'relationship', 'related', 'together', 'impact'],
  'show-movement-between-stages':        ['funnel', 'drop off', 'stages', 'conversion', 'pipeline'],
  'show-hierarchical-structure':         ['hierarchy', 'tree', 'org chart', 'parent child'],
  'explore-network-connections':         ['network', 'connections', 'linked', 'graph', 'nodes'],
};

function scoreKeywords(input, dictionary) {
  const scores = {};
  for (const [key, keywords] of Object.entries(dictionary)) {
    scores[key] = keywords.reduce(
      (acc, word) => acc + (input.includes(word) ? 1 : 0),
      0,
    );
  }
  return scores;
}

export function resolveNarrativeInput(text) {
  if (!text.trim()) return null;
  const input = text.toLowerCase();
  const intentScores = scoreKeywords(input, INTENT_KEYWORDS);
  const taskScores = scoreKeywords(input, TASK_KEYWORDS);
  const topIntent = Object.entries(intentScores).sort((a, b) => b[1] - a[1])[0];
  const topTask = Object.entries(taskScores).sort((a, b) => b[1] - a[1])[0];
  if (topTask && topTask[1] > 0) {
    return { source: 'task', id: topTask[0], result: getRecommendationsForTask(topTask[0]) };
  }
  if (topIntent && topIntent[1] > 0) {
    return { source: 'intent', id: topIntent[0], result: getRecommendationsForIntent(topIntent[0]) };
  }
  return { source: 'none', result: null };
}

// ─── Guidance panel data ──────────────────────────────────────────────────────
// Intent → unique viz list, deduplicated across tasks.
// Traversed once at module level. Used by GuidancePanel component.

export const GUIDANCE_GROUPS = schemaRaw
  .filter((e) => e.kind === 'intent')
  .map((intent) => {
    const seen = new Set();
    const vizIds = [];
    for (const taskRel of (intent.relations ?? []).filter((r) => r.type === 'contains-task')) {
      const task = schemaById[taskRel.target];
      if (!task) continue;
      for (const vizRel of (task.relations ?? []).filter((r) => r.type === 'recommends-visualization')) {
        if (!seen.has(vizRel.target)) {
          seen.add(vizRel.target);
          vizIds.push(vizRel.target);
        }
      }
    }
    return { intent, vizIds };
  })
  .filter((g) => g.vizIds.length > 0);
