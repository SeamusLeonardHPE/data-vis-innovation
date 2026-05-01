// index.jsx
//
// Shell component — state, event handlers, layout.
// Recommendation logic  → engine.js
// UI labels and config  → ui-config.js
// Chart result card     → components/ChartCard.jsx
// Exploration panel     → components/GuidancePanel.jsx

import React, { useState } from 'react';
import {
  Box,
  Button,
  Grommet,
  Heading,
  Text,
  TextInput,
} from 'grommet';
import { hpe } from 'grommet-theme-hpe';
import { Analytics, Checkmark, Database } from '@hpe-design/icons-grommet';
import { resolveNarrativeInput } from './engine.js';
import { INTENTS, TASKS_BY_INTENT, SECONDARY_QUESTION, getResults } from './ui-config.js';
import { ChartCard, ExpandableChartCard } from './components/ChartCard.jsx';
import { GuidancePanel } from './components/GuidancePanel.jsx';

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
      background="background-front"
      border={{ color: 'border', size: 'xsmall' }}
      style={{
        cursor: 'pointer',
        boxShadow: selected ? 'inset 0 0 0 2px var(--hpe-color-border-selected, #01A982)' : undefined,
      }}
    >
      {/* Indicator — top-right radio circle */}
      <Box direction="row" justify="between" align="start">
        <Text size="small" weight="bold" color="text">
          {intent.label}
        </Text>
        <Box
          round="full"
          flex={false}
          width="18px"
          height="18px"
          align="center"
          justify="center"
          border={{ color: selected ? 'transparent' : 'border', size: 'xsmall' }}
          background={selected ? 'background-selected-primary-strong' : undefined}
          margin={{ left: 'xsmall' }}
        >
          {selected && <Checkmark size="small" color="text-strong" />}
        </Box>
      </Box>
      <Text size="xsmall" color="text-weak">
        {intent.description}
      </Text>
      {intent.example && (
        <Text size="xsmall" color="text-xweak" margin={{ top: 'auto' }} pad={{ top: 'xsmall' }} style={{ fontStyle: 'italic', paddingTop: '6px' }}>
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

// ─── Main embedded component ──────────────────────────────────────────────────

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

  // Active selection chips are omitted intentionally.
  // Buttons already toggle on second click, making chips redundant at this scale.
  // Restore if the UI gains composable multi-select filters (intent + task + data shape etc.)

  return (
    <Box direction="row" pad="large" gap="medium" align="start">
      {/* LEFT — Decision panel */}
      <Box width="30%" flex={false} gap="medium">
        {/* Narrative input */}
        <Box gap="xsmall">
        <Heading level={4} margin="none">Search by narrative</Heading>
          <TextInput
            placeholder="e.g. compare sales by region over time"
            value={narrativeText}
            onChange={handleNarrativeChange}
            size="small"
            type="search"
          />
          {narrativeText.trim() && narrativeResult?.source === 'none' && (
            <Text size="xsmall" color="status-warning">
              No match found — try the options below
            </Text>
          )}
        </Box>

        {/* Primary question — intent chips */}
        <Box gap="small">
          <Heading level={4} margin="none">Intent</Heading>
          <Box style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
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

        {/* Secondary question — task refinement */}
        {tasks && (
          <Box gap="small">
            <Text weight="bold">{SECONDARY_QUESTION[selectedIntent]}</Text>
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

      </Box>

      {/* RIGHT — Results panel */}
      <Box flex gap="medium">
        {selectedIntent === 'not-sure' ? (
          <GuidancePanel />
        ) : !results ? (
          <Box gap="medium">
            <Box gap="xsmall">
              <Heading level={2} margin="none">Match your intent to the right visualisation</Heading>
              <Text color="text-weak">
                Start by describing what you want to show, or select an intent on the left.
              </Text>
            </Box>
            <Box
            direction="row"
            gap="medium"
            fill="horizontal"
            align="stretch"
          >
            {[
              {
                icon: <Analytics size="large" />,
                heading: 'Search for a chart type',
                body: 'Describe what you want to communicate in plain language and we\'ll match it to the most effective visualisation.',
              },
              {
                icon: <Database size="large" />,
                heading: 'Select a suitable data set',
                body: 'Choose your intent and data shape to see chart recommendations with guidance on when and why each one works.',
              },
            ].map(({ icon, heading, body }) => (
              <Box
                key={heading}
                flex
                pad="large"
                round="small"
                background="background-front"
                border={{ color: 'border', size: 'xsmall' }}
                gap="medium"
                align="center"
                justify="center"
                style={{ textAlign: 'center' }}
              >
                <Box
                  pad="medium"
                  round="small"
                  background="background-back"
                >
                  {icon}
                </Box>
                <Heading level={2} margin="none">{heading}</Heading>
                <Text color="text-weak">{body}</Text>
              </Box>
            ))}
          </Box>
          </Box>
        ) : (
          <Box gap="medium">
            {results.primary && <ChartCard chartId={results.primary} primary />}
            
            {results.secondary?.length > 0 && (
              <Box gap="xsmall">
                <Heading level={2} margin="none">Also consider</Heading>
                <Box gap="small">
                  {results.secondary.map((id) => (
                    <ExpandableChartCard key={id} chartId={id} />
                  ))}
                </Box>
              </Box>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
};

// ─── Root component ───────────────────────────────────────────────────────────

const DataVisRefined = () => {
  React.useEffect(() => {
    document.title = 'Data Vis Explorer';
  }, []);

  return (
    <Grommet theme={hpe} full background="background-back">
      <DataVisRefinedEmbedded />
    </Grommet>
  );
};

export default DataVisRefined;
