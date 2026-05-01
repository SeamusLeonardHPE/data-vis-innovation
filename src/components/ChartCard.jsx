// components/ChartCard.jsx
//
// Renders a single chart recommendation.
// primary=true  → full detail card with preview placeholder, description, accordions
// primary=false → compact card: name + tagline only
//
// Phase 4: replace the preview placeholder Box with a live ReactECharts preview
// using SAMPLE_DATA[chartId] from sample-chart-data.js.

import React from 'react';
import {
  Accordion,
  AccordionPanel,
  Box,
  Card,
  CardBody,
  CardHeader,
  Heading,
  Tag,
  Text,
} from 'grommet';
import { CHARTS } from '../engine.js';

export function DetailList({ items }) {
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

export function ChartCard({ chartId, primary }) {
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
            {/* Phase 4: replace this Box with <ReactECharts option={SAMPLE_DATA[chartId]} /> */}
            <Box
              height="120px"
              background="background-contrast"
              round="xsmall"
              align="center"
              justify="center"
              margin={{ bottom: 'small' }}
            >
              <Text size="small" color="text-xweak">
                Chart preview — {chart.name}
              </Text>
            </Box>

            <Text size="small" margin={{ bottom: 'medium' }}>
              {chart.description}
            </Text>

            <Accordion>
              <AccordionPanel label={<Text size="small" weight="bold">Best for</Text>}>
                <DetailList items={chart.bestFor} />
              </AccordionPanel>
              <AccordionPanel label={<Text size="small" weight="bold">When to use</Text>}>
                <DetailList items={chart.useWhen} />
              </AccordionPanel>
              <AccordionPanel label={<Text size="small" weight="bold">Use with caution</Text>}>
                <DetailList items={chart.useCaution} />
              </AccordionPanel>
              <AccordionPanel label={<Text size="small" weight="bold">Avoid when</Text>}>
                <DetailList items={chart.avoidWhen} />
              </AccordionPanel>
              <AccordionPanel label={<Text size="small" weight="bold">Alternatives</Text>}>
                <DetailList items={chart.alternatives} />
              </AccordionPanel>
            </Accordion>
          </>
        )}
      </CardBody>
    </Card>
  );
}
