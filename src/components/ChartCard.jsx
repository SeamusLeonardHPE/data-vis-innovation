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
  Tip,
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

const DR_TIPS = {
  'Variables':   'A variable is a distinct property or dimension in your dataset — e.g. date, latency, country. The number shown is how many distinct properties this visualization needs to work.',
  'Data type':   'The kind of value each property holds — e.g. categorical (named groups like regions or states), numeric (measurable quantities), or time (an ordered sequence of moments or intervals).',
  'Max series':  'A series is a group of values representing one thing — one server, one product line, one status. Beyond this limit, the groups become too many to tell apart.',
  'Categories':  'A category is a distinct item being compared or grouped — a country, a month, a service name. This is the recommended range for how many distinct items your data should include.',
  'Data points': 'The total number of individual observations or records in your dataset. Outside this range the visualization may be unclear or misleading.',
  'Values':      'All values must be zero or greater. Negative values cannot be meaningfully represented by this visualization type.',
  'Data order':  'The sequence of your data carries meaning — e.g. time steps or pipeline stages. Do not sort or rearrange records before passing them to this visualization.',
  'Interaction': 'This visualization relies on hover or click to reveal detail and cannot be fully understood as a static image. Avoid using it in reports, slides, or PDFs.',
};

function DataRequirements({ dr }) {
  if (!dr) return null;
  const rows = [
    dr.variables != null && ['Variables', String(dr.variables)],
    dr.dataType && ['Data type', dr.dataType],
    dr.seriesLimit != null && ['Max series', String(dr.seriesLimit)],
    (dr.categoryLimit != null || dr.categoryMin != null) && [
      'Categories',
      dr.categoryMin != null && dr.categoryLimit != null
        ? `${dr.categoryMin}–${dr.categoryLimit}`
        : String(dr.categoryLimit ?? dr.categoryMin),
    ],
    (dr.minimumDataPoints || dr.maximumDataPoints) && [
      'Data points',
      dr.minimumDataPoints && dr.maximumDataPoints
        ? `${dr.minimumDataPoints}–${dr.maximumDataPoints}`
        : dr.minimumDataPoints ? `${dr.minimumDataPoints}+` : `max ${dr.maximumDataPoints}`,
    ],
    dr.mustBeNonNegative && ['Values', 'Non-negative only'],
    dr.requiresOrdering && ['Data order', 'Sequence matters'],
    dr.interactionRequired && ['Interaction', 'Tooltips required'],
  ].filter(Boolean);

  if (!rows.length) return null;

  return (
    <Box gap="xxsmall" background="background-contrast" pad="xsmall" round="xsmall">
      <Text size="xsmall" weight="bold" color="text-weak">DATA REQUIREMENTS</Text>
      {rows.map(([label, value]) => (
        <Box key={label} direction="row" justify="between">
          {DR_TIPS[label] ? (
            <Tip content={<Box width={{ max: '260px' }} pad="small"><Text size="xsmall">{DR_TIPS[label]}</Text></Box>}>
              <Text size="xsmall" style={{ borderBottom: '1px dotted', cursor: 'help' }}>{label}</Text>
            </Tip>
          ) : (
            <Text size="xsmall">{label}</Text>
          )}
          <Text size="xsmall" style={{ textAlign: 'end' }}>{value}</Text>
        </Box>
      ))}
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

      <Box direction="row" gap="xlarge" align="start">
        <Box style={{ width: '70%' }}>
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
        </Box>
        <Box style={{ width: '30%' }}>
          <DataRequirements dr={chart.dataRequirements} />
        </Box>
      </Box>
    </>
  );
}

// Primary recommendation — always fully expanded.
export function ChartCard({ chartId, recommended = true }) {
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
        {recommended && <Tag name="Recommended" size="xsmall" />}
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

