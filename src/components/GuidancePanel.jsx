// components/GuidancePanel.jsx
//
// Entry point 3 — "Not sure" exploration panel.
// Entirely schema-driven: reads intent descriptions, viz descriptions,
// dataRequirements, and recommendation fields from the schema via engine.js.
// No separate content file needed. If the schema is updated, this panel updates.

import React from 'react';
import {
  Accordion,
  AccordionPanel,
  Box,
  Heading,
  Text,
} from 'grommet';
import { schemaById, GUIDANCE_GROUPS } from '../engine.js';

// Convert the structured dataRequirements object into readable bullet strings.
function formatDataRequirements(dr) {
  if (!dr) return [];
  const lines = [];
  if (dr.dataType)                  lines.push(`Data: ${dr.dataType}`);
  if (dr.variables != null)         lines.push(`Variables required: ${dr.variables}`);
  if (dr.seriesLimit != null)       lines.push(`Maximum series: ${dr.seriesLimit}`);
  if (dr.categoryLimit != null)     lines.push(`Up to ~${dr.categoryLimit} categories recommended`);
  if (dr.minimumDataPoints != null) lines.push(`Minimum data points: ${dr.minimumDataPoints}`);
  if (dr.mustBeNonNegative)         lines.push('Values must be non-negative');
  if (dr.requiresOrdering)          lines.push('Data must be ordered');
  if (dr.interactionRequired)       lines.push('Interactive tooltips recommended');
  return lines;
}

function GuidanceAccordionSection({ label, items }) {
  if (!items?.length) return null;
  return (
    <AccordionPanel
      label={
        <Text size="xsmall" weight="bold" color="text-weak" margin={{ vertical: 'xsmall' }}>
          {label}
        </Text>
      }
    >
      <Box pad={{ bottom: 'xsmall' }} gap="xxsmall">
        {items.map((item, i) => (
          <Text key={i} size="xsmall" color="text-weak">— {item}</Text>
        ))}
      </Box>
    </AccordionPanel>
  );
}

export function GuidancePanel() {
  return (
    <Box gap="small">
      <Box>
        <Heading level={3} margin={{ bottom: 'xsmall' }}>
          Explore by intent
        </Heading>
        <Text size="small" color="text-weak">
          Not sure where to start? Browse charts organised by what you&apos;re trying to show.
        </Text>
      </Box>
      <Box background="background-front" round="small" pad="small">
      <Accordion>
        {GUIDANCE_GROUPS.map(({ intent, vizIds }) => (
          <AccordionPanel
            key={intent.id}
            label={
              <Box pad={{ vertical: 'xsmall' }}>
                <Text weight="bold">{intent.term}</Text>
                <Text size="xsmall" color="text-weak">{intent.description}</Text>
              </Box>
            }
          >
            <Box pad={{ horizontal: 'xsmall', bottom: 'small' }} gap="medium">
              {vizIds.map((vizId) => {
                const viz = schemaById[vizId];
                if (!viz) return null;
                const rec = viz.recommendation ?? {};
                const drLines = formatDataRequirements(viz.dataRequirements);
                return (
                  <Box
                    key={vizId}
                    pad={{ left: 'small' }}
                    border={{ side: 'left', color: 'brand', size: 'small' }}
                    gap="xsmall"
                  >
                    <Text weight="bold" size="small">{viz.term}</Text>
                    <Text size="small" color="text-weak">{viz.description}</Text>
                    <Accordion>
                      <GuidanceAccordionSection label="Data requirements" items={drLines} />
                      <GuidanceAccordionSection label="When to use"       items={rec.useWhen} />
                      <GuidanceAccordionSection label="Use with caution"  items={rec.useCaution} />
                      <GuidanceAccordionSection label="Avoid when"        items={rec.avoidWhen} />
                    </Accordion>
                  </Box>
                );
              })}
            </Box>
          </AccordionPanel>
        ))}
      </Accordion>
      </Box>
    </Box>
  );
}
