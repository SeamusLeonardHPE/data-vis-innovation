// index.jsx
//
// Shell component — state, event handlers, layout.
// Recommendation logic  → engine.js
// UI labels and config  → ui-config.js
// Chart result card     → components/ChartCard.jsx
// Exploration panel     → components/GuidancePanel.jsx

import React, { useEffect, useRef, useState } from "react";
import {
  Anchor,
  Box,
  Button,
  Grommet,
  Heading,
  NameValueList,
  NameValuePair,
  Tab,
  Tabs,
  Text,
  TextInput,
} from "grommet";
import { hpe } from "grommet-theme-hpe";
import {
  Analytics,
  Checkmark,
  Database,
  Filter,
  Home,
  Target,
} from "@hpe-design/icons-grommet";
import { resolveNarrativeInput, CHARTS } from "./engine.js";
import {
  INTENTS,
  TASKS_BY_INTENT,
  SECONDARY_QUESTION,
  getResults,
} from "./ui-config.js";
import { ChartCard, ExpandableChartCard } from "./components/ChartCard.jsx";
import { GuidancePanel } from "./components/GuidancePanel.jsx";

// ─── Sub-components ──────────────────────────────────────────────────────────

function IntentCard({ intent, selected, onClick }) {
  return (
    <Box
      onClick={onClick}
      role="button"
      focusIndicator
      pad={{ horizontal: "small", vertical: "xsmall" }}
      gap="2px"
      round="xsmall"
      background="background-front"
      border={{ color: "border", size: "xsmall" }}
      style={{
        cursor: "pointer",
        boxShadow: selected
          ? "inset 0 0 0 2px var(--hpe-color-border-selected, #01A982)"
          : undefined,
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
          border={{
            color: selected ? "transparent" : "border",
            size: "xsmall",
          }}
          background={
            selected ? "background-selected-primary-strong" : undefined
          }
          margin={{ left: "xsmall" }}
        >
          {selected && <Checkmark size="small" color="text-strong" />}
        </Box>
      </Box>
      <Text size="xsmall" color="text-weak">
        {intent.description}
      </Text>
      {intent.example && (
        <Text
          size="xsmall"
          color="text-xweak"
          margin={{ top: "auto" }}
          pad={{ top: "xsmall" }}
          style={{ fontStyle: "italic", paddingTop: "6px" }}
        >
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

function ChartSelector({ selectedChart, onSelect }) {
  const itemRefs = useRef({});

  useEffect(() => {
    if (selectedChart && itemRefs.current[selectedChart]) {
      itemRefs.current[selectedChart].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedChart]);

  return (
    <Box gap="xsmall">
      {Object.entries(CHARTS).sort(([, a], [, b]) => a.name.localeCompare(b.name)).map(([id, chart]) => {
        const selected = selectedChart === id;
        return (
          <Box
            key={id}
            ref={(el) => { itemRefs.current[id] = el; }}
            onClick={() => onSelect(selected ? null : id)}
            role="button"
            focusIndicator
            pad={{ horizontal: "small", vertical: "xsmall" }}
            round="xsmall"
            background="background-front"
            border={{ color: "border", size: "xsmall" }}
            style={{
              cursor: "pointer",
              boxShadow: selected
                ? "inset 0 0 0 2px var(--hpe-color-border-selected, #01A982)"
                : undefined,
            }}
          >
            <Box direction="row" justify="between" align="start">
              <Text size="small" weight="bold" color="text">
                {chart.name}
              </Text>
              <Box
                round="full"
                flex={false}
                width="18px"
                height="18px"
                align="center"
                justify="center"
                border={{
                  color: selected ? "transparent" : "border",
                  size: "xsmall",
                }}
                background={
                  selected ? "background-selected-primary-strong" : undefined
                }
                margin={{ left: "xsmall" }}
              >
                {selected && <Checkmark size="small" color="text-strong" />}
              </Box>
            </Box>
            <Text size="xsmall" color="text-weak">
              {chart.tagline}
            </Text>
          </Box>
        );
      })}
    </Box>
  );
}

// ─── Welcome panel ──────────────────────────────────────────────────────────

function WelcomePanel({ onSearchFocus, onBrowseIntent, onBrowseCharts, onSelectChart }) {
  const cards = [
    {
      icon: <Analytics size="large" />,
      heading: "Search by description",
      body: "Describe what you want to communicate and we'll match it to the most effective visualisation.",
      onClick: onSearchFocus,
    },
    {
      icon: <Target size="large" />,
      heading: "Browse by data intent",
      body: "Not sure where to start? Select what you're trying to show and we'll guide you to the right visualisation.",
      onClick: onBrowseIntent,
    },
    {
      icon: <Filter size="large" />,
      heading: "Browse visualisations",
      body: "Already know the name? Browse the full list and jump straight to the detail.",
      onClick: onBrowseCharts,
    },
  ];

  return (
    <Box gap="medium">
      <Box gap="xsmall">
        <Heading level={2} margin="none">
          Match your intent to the right visualisation
        </Heading>
        <Text color="text-weak">
          Start by describing what you want to show, or select an intent on the left.
        </Text>
      </Box>
      <Box direction="row" gap="medium" fill="horizontal" align="stretch">
        {cards.map(({ icon, heading, body, onClick }) => (
          <Box
            key={heading}
            flex
            pad="large"
            round="small"
            background="background-front"
            //border={{ color: "border", size: "xsmall" }}
            gap="medium"
            align="center"
            justify="center"
            onClick={onClick}
            focusIndicator
            style={{ textAlign: "center", cursor: "pointer" }}
          >
            <Box pad="medium" round="small" background="background-back">
              {icon}
            </Box>
            <Heading level={2} margin="none">
              {heading}
            </Heading>
            <Text color="text-weak">{body}</Text>
          </Box>
        ))}
      </Box>
      <Box gap="small">
        <Heading level={4} margin={{ bottom: 'none' }}>Chart library</Heading>
        <Text size="small" color="text-weak" margin={{ bottom: 'small' }}>
          {Object.keys(CHARTS).length} visualisation types — click any to explore guidance and data requirements.
        </Text>
        <Box
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
            gap: '24px',
          }}
        >
          {Object.entries(CHARTS).sort(([, a], [, b]) => a.name.localeCompare(b.name)).map(([id, chart]) => (
            <Box
              key={id}
              round="small"
              //border={{ color: 'border', size: 'xsmall' }}
              background="background-front"
              overflow="hidden"
              onClick={() => onSelectChart(id)}
              focusIndicator
              style={{ cursor: 'pointer' }}
            >
              <Box
                background="#e3f1ff"
                align="center"
                justify="center"
                pad="medium"
                height="120px"
              >
                <img
                  src={`${import.meta.env.BASE_URL}icons/${id}.svg`}
                  alt=""
                  style={{ maxHeight: '80px', maxWidth: '100%', objectFit: 'contain' }}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </Box>
              <Box pad={{ horizontal: 'small', vertical: 'small' }} gap="xsmall">
                <Text weight="bold" size="small">{chart.name}</Text>
                <Text size="xsmall" color="text-weak" style={{
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}>
                  {chart.description}
                </Text>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
      {/* Key concepts — commented out for now
      <Box gap="small">
        <Heading level={4} margin={{ bottom: 'small' }}>Key concepts</Heading>
        <NameValueList layout="column" pairProps={{ direction: 'column' }}>
          {[
            ['Variable', 'A distinct property or dimension in your dataset (e.g. latency, date, country). The number of variables tells you how many distinct properties a visualisation needs to work.'],
            ['Series', 'A group of values representing one thing — one server, one product line, one status. A visualisation can show multiple series of the same variable.'],
            ['Category', 'A distinct item being compared or grouped — a country, a month, a service name. Category count determines how many distinct items your data should include.'],
            ['Data points', 'The total number of individual observations or records in the dataset, regardless of how many categories or series exist.'],
          ].map(([term, definition]) => (
            <NameValuePair key={term} name={term}>
              <Text size="small" color="text-weak">{definition}</Text>
            </NameValuePair>
          ))}
        </NameValueList>
      </Box>
      */}
    </Box>
  );
}

// ─── Main embedded component ──────────────────────────────────────────────────

export const DataVisRefinedEmbedded = () => {
  const [selectedIntent, setSelectedIntent] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedChart, setSelectedChart] = useState(null);
  const [narrativeText, setNarrativeText] = useState("");
  const [activeTab, setActiveTab] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const [debouncedText, setDebouncedText] = useState("");
  const searchRef = useRef(null);
  const rightPanelRef = useRef(null);

  const scrollRightToTop = () => {
    if (rightPanelRef.current) rightPanelRef.current.scrollTop = 0;
  };

  useEffect(() => {
    const t = setTimeout(() => setDebouncedText(narrativeText), 1000);
    return () => clearTimeout(t);
  }, [narrativeText]);

  const handleIntentClick = (id) => {
    setNarrativeText("");
    if (selectedIntent === id) {
      setSelectedIntent(null);
      setSelectedTask(null);
    } else {
      setSelectedIntent(id);
      setSelectedTask(null);
    }
    scrollRightToTop();
  };

  const handleNarrativeChange = (e) => {
    setNarrativeText(e.target.value);
    if (!e.target.value) setDebouncedText("");
    setSelectedIntent(null);
    setSelectedTask(null);
    setSelectedChart(null);
  };

  const handleTaskClick = (id) => {
    setSelectedTask(selectedTask === id ? null : id);
    scrollRightToTop();
  };

  const handleReset = () => {
    setSelectedIntent(null);
    setSelectedTask(null);
    setSelectedChart(null);
    setNarrativeText('');
    setDebouncedText('');
    setActiveTab(0);
  };

  // Reset all selections when switching tabs
  const handleTabChange = (index) => {
    setActiveTab(index);
    setSelectedTask(null);
    setNarrativeText("");
    setDebouncedText("");
    if (index === 0) {
      setSelectedChart(null);
      setSelectedIntent(INTENTS[0].id);
    } else {
      setSelectedIntent(null);
      const firstChart = Object.entries(CHARTS).sort(([, a], [, b]) => a.name.localeCompare(b.name))[0][0];
      setSelectedChart(firstChart);
    }
  };

  const tasks = selectedIntent ? TASKS_BY_INTENT[selectedIntent] : null;

  const narrativeResult = resolveNarrativeInput(debouncedText);
  const isSearching = narrativeText.trim() && narrativeText !== debouncedText;
  const results = selectedChart
    ? { primary: selectedChart, secondary: [] }
    : debouncedText.trim()
      ? (narrativeResult?.result ?? null)
      : getResults(selectedIntent, selectedTask);

  const breadcrumb = selectedChart
    ? ['Browse visualisations', CHARTS[selectedChart]?.name]
    : debouncedText.trim()
    ? ['Search', debouncedText.length > 40 ? debouncedText.slice(0, 40) + '…' : debouncedText]
    : selectedIntent
    ? [
        'Data intent',
        INTENTS.find((i) => i.id === selectedIntent)?.label,
        selectedTask ? TASKS_BY_INTENT[selectedIntent]?.find((t) => t.id === selectedTask)?.label : null,
      ].filter(Boolean)
    : null;

  return (
    <Box direction="row" fill overflow="hidden"
    >
      {/* LEFT — Decision panel */}
      <Box  width="30%" flex={false} fill="vertical" overflow="hidden" background="background-contrast" border={{ side: "right", color: "border", size: "xsmall" }}>
        {/* LEFT —  panel content */}
        <Box fill="vertical" overflow="auto">
          <Box flex={false} pad="medium" gap="medium" >
            {/* Narrative input */}
            <Box gap="xsmall">
              <Heading level={4} margin="none">
                Search by narrative
              </Heading>
              <TextInput
                ref={searchRef}
                placeholder="Describe what you want to show…"
                value={narrativeText}
                onChange={handleNarrativeChange}
                size="small"
                type="search"
              />
              {isSearching && (
                <Text size="xsmall" color="text-weak">
                  Searching…
                </Text>
              )}
              {!isSearching && debouncedText.trim() && narrativeResult?.source === "none" && (
                <Text size="xsmall" color="status-warning">
                  No match found — try selecting an intent below
                </Text>
              )}
            </Box>
            <Tabs
              activeIndex={activeTab}
              onActive={handleTabChange}
              alignControls="start"
            >
              {/* Tab 1 — Intent-guided */}
              <Tab title="Data intent">
                <Box
                  key={flashKey}
                  gap="medium"
                  pad={{ top: "small" }}
                  style={{ animation: "tabFadeIn 0.2s ease" }}
                >
                  <Text size="xsmall" color="text">
                    What are you trying to show? Pick the option that best describes your goal and we’ll recommend the right chart.
                  </Text>
                  {/* Intent grid */}
                  <Box
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2, 1fr)",
                      gap: "8px",
                    }}
                  >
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
              </Tab>
              {/* Tab 2 — Browse all chart types */}
              <Tab title="Browse visualisations">
                <Box
                  key={flashKey}
                  gap="small"
                  pad={{ top: "small" }}
                  style={{ animation: "tabFadeIn 0.2s ease" }}
                >
                  <Text size="xsmall" color="text">
                    Already know the chart type you want? Browse the full list and jump straight to the detail.
                  </Text>
                  <ChartSelector
                    selectedChart={selectedChart}
                    onSelect={(id) => { setSelectedChart(id); scrollRightToTop(); }}
                  />
                </Box>
              </Tab>
            </Tabs>
          </Box>
        </Box>
      </Box>

      {/* RIGHT — Results panel */}
      <Box flex fill="vertical" overflow="hidden">
        {/* RIGHT —  panel content */}
        <Box ref={rightPanelRef} fill="vertical" overflow="auto">
          <Box  flex={false} pad="medium" gap="medium">
            {selectedIntent === "not-sure" ? (
              <GuidancePanel />
            ) : !results ? (
              <WelcomePanel
                onSearchFocus={() => searchRef.current?.focus()}
                onBrowseIntent={() => { setActiveTab(0); setFlashKey((k) => k + 1); handleTabChange(0); }}
                onBrowseCharts={() => { setActiveTab(1); setFlashKey((k) => k + 1); handleTabChange(1); }}
                onSelectChart={(id) => { setSelectedChart(id); setActiveTab(1); scrollRightToTop(); }}
              />
            ) : (
              <Box gap="medium">
                {breadcrumb && (
                  <Text size="xsmall" color="text-weak">
                    <Anchor size="xsmall" onClick={handleReset} color="text-weak">Home</Anchor>
                    {breadcrumb.map((part, i) => (
                      <React.Fragment key={i}>
                        <Text size="xsmall" color="text-xweak"> › </Text>
                        <Text size="xsmall" color="text-weak">{part}</Text>
                      </React.Fragment>
                    ))}
                  </Text>
                )}
                {/* Task refinement — shown when intent is selected and narrative isn't driving results */}
                {tasks && !narrativeText.trim() && (
                  <Box gap="small">
                    <Heading level={2} margin="none">
                      {SECONDARY_QUESTION[selectedIntent]}
                    </Heading>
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
                {results.primary && (
                  <ChartCard chartId={results.primary} recommended={!selectedChart} />
                )}
                {/* "Also consider" is suppressed for direct chart selections — show only when intent-driven */}
                {!selectedChart && results.secondary?.length > 0 && (
                  <Box gap="xsmall">
                    <Heading level={2} margin="none">
                      Also consider
                    </Heading>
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
      </Box>
    </Box>
  );
};

// ─── Root component ───────────────────────────────────────────────────────────

const DataVisRefined = () => {
  React.useEffect(() => {
    document.title = "Data Vis Explorer";
  }, []);

  return (
    <Grommet theme={hpe} full background="background-back">
      <DataVisRefinedEmbedded />
    </Grommet>
  );
};

export default DataVisRefined;
