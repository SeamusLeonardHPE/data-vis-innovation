import React, { useState } from 'react';
import {
  Accordion,
  AccordionPanel,
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Grommet,
  Heading,
  Tag,
  Text,
  TextInput,
} from 'grommet';
import { hpe } from 'grommet-theme-hpe';
import schemaRaw from './schema.json';

// ─── Schema helpers ───────────────────────────────────────────────────────────
//
// The JSON is a flat array of objects with mixed `kind` values:
//   "intent" | "task" | "data-shape" | "visualization"
//
// We index it by id once so every lookup below is O(1).

const schemaById = Object.fromEntries(schemaRaw.map((entry) => [entry.id, entry]));

// Build the CHARTS lookup dynamically from the JSON.
//
// What comes FROM the JSON:
//   - name          → entry.term
//   - description   → entry.description  (plain-language "what this chart is for")
//   - tagline       → entry.recommendation.bestFor[0]  (first best-for bullet)
//   - useWhen       → entry.recommendation.useWhen
//   - useCaution    → entry.recommendation.useCaution
//   - avoidWhen     → entry.recommendation.avoidWhen
//   - alternatives  → entry.relations filtered to type "alternative-to",
//                     then resolved to each target's `term` via schemaById
//
// What stays HARDCODED here (in RESULTS_BY_TASK / RESULTS_BY_INTENT below):
//   - Which chart is "primary" for a given task or intent selection
//   - Which charts appear as "secondary" alternatives
//   - The task-to-display-label mapping ("Biggest vs smallest", "Ranking", etc.)
//   - The intent button labels and secondary question text
//
// Rationale: the JSON records relationships between intents/tasks/charts as
// schema facts. It does NOT encode UI ranking decisions like "when the user
// picks Ranking, lollipop-chart should be primary". That ranking logic is the
// advisor layer — it lives here, derived from the principles file, not the schema.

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

// Build CHARTS automatically from every visualization entry in the schema.
// No manual list needed — any chart with a `recommendation` block is included.
const CHARTS = Object.fromEntries(
  schemaRaw
    .filter((e) => e.kind === 'visualization')
    .map((e) => [e.id, buildChart(e.id)])
    .filter(([, v]) => v !== null),
);

// ─── Schema-driven recommendation engine ─────────────────────────────────────
//
// Results are derived entirely from the JSON schema relations.
// The UI config below only controls labels, question wording, and flow order.
//
// Strength ordering used for sorting:
//   strong = 3, medium = 2, weak = 1
//
// boostPrimary is a tiebreaker only — used when two charts share the same
// strength on a task and the schema alone cannot distinguish them.

const STRENGTH_ORDER = { strong: 3, medium: 2, weak: 1 };

function getRecommendationsForTask(taskId, boostPrimary = null) {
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

function getRecommendationsForIntent(intentId) {
  const intent = schemaById[intentId];
  if (!intent) return null;
  const taskIds = (intent.relations ?? [])
    .filter((r) => r.type === 'contains-task')
    .map((r) => r.target);
  // Aggregate recommendation strength across all tasks in this intent.
  // A chart that is strongly recommended by multiple tasks scores higher.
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

// ─── UI routing config (labels and question flow only) ────────────────────────
//
// mapsToIntent / mapsToTask: the schema node ID this UI option represents.
// boostPrimary: optional tiebreaker when schema strengths are equal for a task.

const INTENTS = [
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

const TASKS_BY_INTENT = {
  compare: [
    { id: 'biggest-vs-smallest', label: 'Biggest vs smallest',              mapsToTask: 'compare-categories',                    boostPrimary: 'bar-chart' },
    { id: 'ranking',             label: 'Ranking',                          mapsToTask: 'rank-and-compare',                      boostPrimary: 'lollipop-chart' },
    { id: 'compare-groups',      label: 'Compare groups',                   mapsToTask: 'compare-categories',                    boostPrimary: 'grouped-bar' },
  ],
  change: [
    { id: 'change-over-time',    label: 'Single metric over time',          mapsToTask: 'show-change-over-time' },
    { id: 'multiple-metrics',    label: 'Multiple metrics over time',       mapsToTask: 'track-multiple-metrics-over-time' },
    { id: 'rank-shifts',         label: 'How rankings shift over time',     mapsToTask: 'rank-and-compare',                      boostPrimary: 'bump-chart' },
  ],
  proportions: [
    { id: 'part-to-whole',       label: 'Parts of a whole',                 mapsToTask: 'show-contribution-to-total' },
    { id: 'changing-proportion', label: 'How composition changes over time', mapsToTask: 'show-proportion-change-over-time' },
  ],
  distribution: [
    { id: 'one-group',           label: 'One group of values',              mapsToTask: 'show-distribution-of-values',           boostPrimary: 'histogram' },
    { id: 'multiple-groups',     label: 'Across multiple groups',           mapsToTask: 'show-distribution-of-values',           boostPrimary: 'box-plot' },
  ],
  relationships: [
    { id: 'two-variables',       label: 'Two numeric variables',            mapsToTask: 'show-relationship-between-variables',   boostPrimary: 'scatter-plot' },
    { id: 'three-variables',     label: 'Three numeric variables',          mapsToTask: 'show-relationship-between-variables',   boostPrimary: 'bubble-chart' },
    { id: 'matrix-comparison',   label: 'Many variables across groups',     mapsToTask: 'show-relationship-between-variables',   boostPrimary: 'heatmap' },
  ],
  flow: [
    { id: 'stage-dropoff',       label: 'Drop-off through stages',          mapsToTask: 'show-movement-between-stages',          boostPrimary: 'funnel-chart' },
    { id: 'volume-flow',         label: 'Volume through a network',         mapsToTask: 'show-movement-between-stages',          boostPrimary: 'sankey-diagram' },
  ],
  structure: [
    { id: 'parent-child',        label: 'Parent\u2013child hierarchy',      mapsToTask: 'show-hierarchical-structure' },
    { id: 'network-connections', label: 'Network connections',              mapsToTask: 'explore-network-connections' },
    { id: 'root-cause',          label: 'Root cause / dependency trace',    mapsToTask: 'trace-root-cause-through-dependencies' },
  ],
};

const SECONDARY_QUESTION = {
  compare:       'What kind of comparison?',
  change:        'What are you tracking?',
  proportions:   'What kind of composition?',
  distribution:  'One group or multiple?',
  relationships: 'How many variables?',
  flow:          'What kind of flow?',
  structure:     'What kind of structure?',
};

function getResults(intentId, taskId) {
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

// ─── Narrative input — keyword scoring engine ────────────────────────────────
//
// Maps free-text input to schema intent/task IDs via keyword matching.
// No AI, no inference — purely deterministic scoring.
// Resolution delegates to the same schema traversal functions above.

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
  'compare-categories':                 ['compare categories', 'by category', 'across groups', 'per category'],
  'rank-and-compare':                   ['rank', 'top', 'bottom', 'order', 'sorted', 'highest', 'lowest'],
  'show-change-over-time':              ['over time', 'timeline', 'trend', 'history', 'progress'],
  'track-multiple-metrics-over-time':   ['multiple metrics', 'compare over time', 'several over time'],
  'show-contribution-to-total':         ['percentage', 'share', 'part of total', 'proportion', 'breakdown'],
  'show-distribution-of-values':        ['distribution', 'spread', 'outliers', 'range', 'skew'],
  'show-relationship-between-variables':['correlation', 'relationship', 'related', 'together', 'impact'],
  'show-movement-between-stages':       ['funnel', 'drop off', 'stages', 'conversion', 'pipeline'],
  'show-hierarchical-structure':        ['hierarchy', 'tree', 'org chart', 'parent child'],
  'explore-network-connections':        ['network', 'connections', 'linked', 'graph', 'nodes'],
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

function resolveNarrativeInput(text) {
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

// ─── Sub-components ──────────────────────────────────────────────────────────

function IntentCard({ intent, selected, onClick }) {
  return (
    <Box
      onClick={onClick}
      role="button"
      focusIndicator
      pad={{ horizontal: 'small', vertical: 'xsmall' }}
      gap="2px"
      round="xsmall"
      alignSelf="start"
      width={{ max: '220px' }}
      border={{ color: selected ? 'brand' : 'border', size: selected ? 'medium' : 'xsmall' }}
      background={selected ? 'brand' : 'background-front'}
      style={{ cursor: 'pointer' }}
    >
      <Text
        size="small"
        weight="bold"
        color={selected ? 'white' : 'text'}
      >
        {intent.label}
      </Text>
      <Text size="xsmall" color={selected ? 'white' : 'text-weak'}>
        {intent.description}
      </Text>
      {intent.example && (
        <Text size="xsmall" color={selected ? 'light-4' : 'text-xweak'} style={{ fontStyle: 'italic' }}>
          {intent.example}
        </Text>
      )}
    </Box>
  );
}

function TaskButton({ label, selected, onClick }) {
  return (
    <Button
      label={label}
      onClick={onClick}
      secondary
      active={selected}
      size="small"
    />
  );
}

function DetailList({ items }) {
  return (
    <Box gap="xsmall" pad={{ vertical: 'xsmall' }}>
      {items.map((item) => (
        <Text key={item} size="small" color="text-weak">
          — {item}
        </Text>
      ))}
    </Box>
  );
}

function ChartCard({ chartId, primary }) {
  const chart = CHARTS[chartId];
  if (!chart) return null;

  return (
    <Card
      background={primary ? 'background-front' : 'background-back'}
      elevation={primary ? 'small' : 'none'}
      border={primary ? undefined : { color: 'border', size: 'xsmall' }}
    >
      <CardHeader pad={{ horizontal: 'medium', top: 'medium', bottom: 'small' }}>
        <Box direction="row" align="center" justify="between" fill="horizontal">
          <Heading
            level={primary ? 3 : 4}
            margin="none"
            size={primary ? 'small' : 'xsmall'}
          >
            {chart.name}
          </Heading>
          {primary && <Tag name="Recommended" size="xsmall" />}
        </Box>
      </CardHeader>

      <CardBody pad={{ horizontal: 'medium', bottom: 'medium' }}>
        {!primary && (
          <Text size="small" color="text-weak" margin={{ bottom: 'small' }}>
            {chart.tagline}
          </Text>
        )}

        {primary && (
          <>
            <Box
              height="120px"
              background="background-contrast"
              round="xsmall"
              align="center"
              justify="center"
              margin={{ bottom: 'small' }}
            >
              <Text size="small" color="text-xweak">
                Chart preview
              </Text>
            </Box>

            <Text size="small" margin={{ bottom: 'medium' }}>
              {chart.description}
            </Text>

            <Accordion>
              <AccordionPanel
                label={<Text size="small" weight="bold">Best for</Text>}
              >
                <DetailList items={chart.bestFor} />
              </AccordionPanel>
              <AccordionPanel
                label={<Text size="small" weight="bold">When to use</Text>}
              >
                <DetailList items={chart.useWhen} />
              </AccordionPanel>
              <AccordionPanel
                label={<Text size="small" weight="bold">Use with caution</Text>}
              >
                <DetailList items={chart.useCaution} />
              </AccordionPanel>
              <AccordionPanel
                label={<Text size="small" weight="bold">Avoid when</Text>}
              >
                <DetailList items={chart.avoidWhen} />
              </AccordionPanel>
              <AccordionPanel
                label={<Text size="small" weight="bold">Alternatives</Text>}
              >
                <DetailList items={chart.alternatives} />
              </AccordionPanel>
            </Accordion>
          </>
        )}
      </CardBody>
    </Card>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export const DataVisRefinedEmbedded = () => {
  const [selectedIntent, setSelectedIntent] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [narrativeText, setNarrativeText] = useState('');

  const handleIntentClick = (id) => {
    setNarrativeText('');
    if (selectedIntent === id) {
      setSelectedIntent(null);
      setSelectedTask(null);
    } else {
      setSelectedIntent(id);
      setSelectedTask(null);
    }
  };

  const handleNarrativeChange = (e) => {
    setNarrativeText(e.target.value);
    setSelectedIntent(null);
    setSelectedTask(null);
  };

  const handleTaskClick = (id) => {
    setSelectedTask(selectedTask === id ? null : id);
  };

  const tasks = selectedIntent ? TASKS_BY_INTENT[selectedIntent] : null;

  const narrativeResult = resolveNarrativeInput(narrativeText);
  const results = narrativeText.trim()
    ? narrativeResult?.result ?? null
    : getResults(selectedIntent, selectedTask);

  const activeChips = [
    selectedIntent
      ? {
          id: 'intent',
          label: INTENTS.find((i) => i.id === selectedIntent)?.label,
          onRemove: () => { setSelectedIntent(null); setSelectedTask(null); },
        }
      : null,
    selectedTask
      ? {
          id: 'task',
          label: tasks?.find((t) => t.id === selectedTask)?.label,
          onRemove: () => setSelectedTask(null),
        }
      : null,
  ].filter(Boolean);

  return (
    <Box direction="row" fill pad="medium" gap="medium" overflow="hidden">
      {/* LEFT — Decision panel */}
      <Box
        width="30%"
        flex={false}
        gap="medium"
        overflow="auto"
      >
        {/* Narrative text input */}
        <Box gap="xsmall">
          <Text size="small" weight="bold" color="text-weak">Describe what you want to show</Text>
          <TextInput
            placeholder="e.g. compare sales by region over time"
            value={narrativeText}
            onChange={handleNarrativeChange}
            size="small"
            type='search'
          />
          {narrativeText.trim() && narrativeResult?.source === 'none' && (
            <Text size="xsmall" color="status-warning">
              No match found — try the options below
            </Text>
          )}
        </Box>

        {/* Primary question */}
        <Box gap="small">
          <Heading level={4} margin="none">What are you trying to show?</Heading>
          <Box direction="row" wrap gap="xsmall">
            {INTENTS.map((intent) => (
              <IntentCard
                key={intent.id}
                intent={intent}
                selected={selectedIntent === intent.id}
                onClick={() => handleIntentClick(intent.id)}
              />
            ))}
          </Box>
        </Box>

        {/* Secondary question — revealed after intent selection */}
        {tasks && (
          <Box gap="small">
            <Heading level={4} margin="none">{SECONDARY_QUESTION[selectedIntent]}</Heading>
            <Box direction="row" wrap gap="small">
              {tasks.map((task) => (
                <TaskButton
                  key={task.id}
                  label={task.label}
                  selected={selectedTask === task.id}
                  onClick={() => handleTaskClick(task.id)}
                />
              ))}
            </Box>
          </Box>
        )}

        {/* Active selection chips */}
        {activeChips.length > 0 && (
          <Box direction="row" wrap gap="small">
            {activeChips.map((chip) => (
              <Tag
                key={chip.id}
                value={chip.label}
                onRemove={chip.onRemove}
                size="small"
              />
            ))}
          </Box>
        )}
      </Box>

      {/* RIGHT — Results panel */}
      <Box flex gap="medium" overflow="auto">
        {!results ? (
          <Box fill align="center" justify="center">
            <Text color="text-weak">Select an option to see recommendations</Text>
          </Box>
        ) : (
          <>
            {results.primary && (
              <ChartCard chartId={results.primary} primary />
            )}
            {results.secondary?.length > 0 && (
              <Box gap="small">
                {results.secondary.map((id) => (
                  <ChartCard key={id} chartId={id} primary={false} />
                ))}
              </Box>
            )}
          </>
        )}
      </Box>
    </Box>
  );
};

const DataVisRefined = () => {
  React.useEffect(() => {
    document.title = 'Data Vis Explorer';
  }, []);

  return (
    <Grommet theme={hpe} full>
      <DataVisRefinedEmbedded />
    </Grommet>
  );
};

export default DataVisRefined;
