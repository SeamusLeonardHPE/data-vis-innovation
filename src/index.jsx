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
  Tag,
  Text,
  TextInput,
} from 'grommet';
import { hpe } from 'grommet-theme-hpe';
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
      alignSelf="start"
      width={{ max: '220px' }}
      border={{ color: selected ? 'brand' : 'border', size: selected ? 'medium' : 'xsmall' }}
      background={selected ? 'brand' : 'background-front'}
      style={{ cursor: 'pointer' }}
    >
      <Text size="small" weight="bold" color={selected ? 'white' : 'text'}>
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
      primary={selected}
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
      <Box width="30%" flex={false} gap="medium" overflow="auto">
        {/* Narrative input */}
        <Box gap="xsmall">
          <Text size="small" weight="bold" color="text-weak">Describe what you want to show</Text>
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
        {selectedIntent === 'not-sure' ? (
          <GuidancePanel />
        ) : !results ? (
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
                <Text size="small" weight="bold" color="text-weak">Also consider</Text>
                {results.secondary.map((id) => (
                  <ExpandableChartCard key={id} chartId={id} />
                ))}
              </Box>
            )}
          </>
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
    <Grommet theme={hpe} full>
      <DataVisRefinedEmbedded />
    </Grommet>
  );
};

export default DataVisRefined;
