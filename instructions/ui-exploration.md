# UI Brief — Data Visualisation Explorer

## Product goal

Help designers choose and understand appropriate data visualisations.

The tool is both:

- a recommendation system
- an educational discovery tool

## Supported user modes

### 1. Start with a question

Example:
“I want to compare things.”

Route:
Intent → Task → Visualisation

### 2. Start with data

Example:
“I have many categories.”

Route:
Data shape → Task → Visualisation

### 3. Start with a chart

Example:
“Can I use a pie chart?”

Route:
Visualisation → Tasks → Constraints → Alternatives

## Suggested UI pattern

Use one tool with multiple entry points:

[Question] [Data] [Chart]

All paths should land on the same result structure:

- recommended chart
- why it fits
- when to use
- cautions
- avoid when
- alternatives
- availability

## Important UI behaviour

Do not show all valid charts equally.

Rank by:

1. relation strength
2. recommendation confidence
3. dataRequirements fit
4. useCaution / avoidWhen guidance

## Result card model

Each chart result should show:

- chart name
- strength
- short reason
- use when
- use caution
- avoid when
- alternatives
- implementation availability