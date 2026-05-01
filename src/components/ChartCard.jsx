// components/ChartCard.jsx
//
// ChartCard        — full detail card (primary recommendation)
// ExpandableChartCard — click-to-expand row for secondary alternatives

import React, { useState, useEffect } from 'react';
import ReactECharts from 'echarts-for-react';
import {
  Accordion,
  AccordionPanel,
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Collapsible,
  Heading,
  Tag,
  Text,
} from 'grommet';
import { CaretDown, CaretUp } from '@hpe-design/icons-grommet';
import { CHARTS } from '../engine.js';
import { CHART_REGISTRY } from '../charts/index.js';

export function DetailList({ items }) {
  return (
    <Box as="ul" gap="xxsmall" pad={{ vertical: 'xsmall', left: 'medium' }} margin="none">
      {items.map((item) => (
        <Text key={item} as="li" size="small" color="text-weak">
          {item}
        </Text>
      ))}
    </Box>
  );
}

// Shared chart preview block used by both ChartCard and ExpandableChartCard.
function ChartPreview({ chartId }) {
  const entry = CHART_REGISTRY[chartId];
  const [asyncOption, setAsyncOption] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Always reset on chartId change, including when switching away from an async chart.
    setAsyncOption(null);
    setLoading(false);
    if (!entry?.load) return;
    let cancelled = false;
    setLoading(true);
    entry.load().then((opt) => {
      if (!cancelled) {
        setAsyncOption(opt);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [chartId]);

  const option = asyncOption ?? entry?.option ?? null;

  if (loading) {
    return (
      <Box
        height={`${entry?.height ?? 240}px`}
        background="background-contrast"
        round="xsmall"
        align="center"
        justify="center"
        margin={{ bottom: 'small' }}
        border={{ color: 'border', size: 'xsmall' }}
      >
        <Text size="small" color="text-xweak">Loading preview…</Text>
      </Box>
    );
  }

  if (option) {
    return (
      <Box
        round="xsmall"
        overflow="hidden"
        margin={{ bottom: 'small' }}
        border={{ color: 'border', size: 'xsmall' }}
      >
        <ReactECharts
          option={option}
          theme="hpe"
          style={{ height: `${entry?.height ?? 240}px`, width: '100%' }}
          notMerge
          lazyUpdate
        />
      </Box>
    );
  }

  return (
    <Box
      height="120px"
      background="background-contrast"
      round="xsmall"
      align="center"
      justify="center"
      margin={{ bottom: 'small' }}
      border={{ color: 'border', size: 'xsmall' }}
    >
      <Text size="small" color="text-xweak">
        Preview coming soon
      </Text>
    </Box>
  );
}

// Shared detail body — preview + description + accordions.
function ChartDetail({ chartId, chart }) {
  return (
    <>
      <ChartPreview chartId={chartId} />

      <Text size="small" margin={{ bottom: 'medium' }}>
        {chart.description}
      </Text>

      <Accordion multiple>
        {[
          ['Best for',        chart.bestFor],
          ['When to use',     chart.useWhen],
          ['Use with caution',chart.useCaution],
          ['Avoid when',      chart.avoidWhen],
          ['Alternatives',    chart.alternatives],
        ].map(([title, items]) => (
          <AccordionPanel key={title} label={<Text size="medium">{title}</Text>} pad="xxsmall">
            <DetailList items={items} />
          </AccordionPanel>
        ))}
      </Accordion>
    </>
  );
}

// Primary recommendation — always fully expanded.
export function ChartCard({ chartId }) {
  const chart = CHARTS[chartId];
  if (!chart) return null;

  return (
    <Card background="background-front" elevation="small">
      <CardHeader
        direction="row"
        align="center"
        justify="between"
        pad={{ horizontal: 'medium', top: 'medium', bottom: 'small' }}
      >
        <Heading level={3} margin="none" size="small">
          {chart.name}
        </Heading>
        <Tag name="Recommended" size="xsmall" />
      </CardHeader>

      <CardBody pad={{ horizontal: 'medium', bottom: 'medium' }}>
        <ChartDetail chartId={chartId} chart={chart} />
      </CardBody>
    </Card>
  );
}

// Secondary alternative — click the header row to expand the full detail card.
export function ExpandableChartCard({ chartId }) {
  const chart = CHARTS[chartId];
  const [open, setOpen] = useState(false);
  if (!chart) return null;

  return (
    <Box
      border={{ color: open ? 'brand' : 'border', size: 'xsmall' }}
      round="xsmall"
      background="background-front"
    >
      {/* Clickable header row */}
      <Box
        direction="row"
        align="center"
        justify="between"
        pad={{ horizontal: 'medium', vertical: 'small' }}
        onClick={() => setOpen((o) => !o)}
        focusIndicator
        style={{ cursor: 'pointer' }}
        role="button"
        aria-expanded={open}
      >
        <Box direction="column">
          <Text weight="bold" size="small">{chart.name}</Text>
          <Text size="xsmall" color="text-weak">{chart.tagline}</Text>
        </Box>
        {open ? <CaretUp size="small" /> : <CaretDown size="small" />}
      </Box>

      {/* Collapsible full detail */}
      <Collapsible open={open}>
        <Box
          pad={{ horizontal: 'medium', bottom: 'medium', top: 'xsmall' }}
          border={{ side: 'top', color: 'border', size: 'xsmall' }}
        >
          <ChartDetail chartId={chartId} chart={chart} />
        </Box>
      </Collapsible>
    </Box>
  );
}

