# Data Visualisation Explorer Schema — Summary

## Purpose

This schema supports a designer-facing tool for choosing appropriate data visualisations.

The core principle is:

> Designers do not start with a chart. They start with a question.

The schema connects:

User intent → analytical task → data shape → visualisation choice

Its purpose is not only to recommend a chart, but to help designers understand:
- why a chart fits
- when it is risky
- what alternatives exist

This is a **decision system**, not just a lookup.

---

## Core schema layers

### 1. Intent (WHY)

High-level user goal.

Examples:
- Compare
- Trend
- Composition
- Distribution
- Relationship
- Flow
- Geographic
- Topology

Intent answers:
> What is the user trying to understand?

---

### 2. Task (QUESTION)

A specific analytical question within an intent.

Examples:
- Compare categories
- Rank items
- Show change over time
- Show contribution to total
- Show distribution of values
- Show relationship between variables
- Explore network connections

Task answers:
> What specific question needs to be answered?

Tasks are the **central decision layer**.

---

### 3. Data shape (INPUT)

The structure of the available data.

Examples:
- Time series
- Multiple time series
- Few categories
- Many categories
- Ranked values
- Continuous numeric values
- Two numeric variables
- Hierarchical data
- Network data

Data shape answers:
> What kind of data do we have?

---

### 4. Visualisation (OUTPUT)

The chart or visual form used to answer the task.

Examples:
- Bar chart
- Line chart
- Scatter plot
- Treemap
- Sankey diagram
- Map
- Dependency graph

Visualisation answers:
> How should this be shown?

---

## Relations model (HOW IT WORKS)

The schema is a graph, not a hierarchy.

### Key relationships

- intent → contains-task
- task → belongs-to-intent

- visualisation → answers-task
- task → recommends-visualisation

- data-shape → supports-task
- task → accepts-data-shape

- visualisation ↔ alternative-to

---

## Multiple entry points (CRITICAL FEATURE)

The system supports different starting points:

### 1. Intent-first (top-down)
User starts with a goal:
> “I want to compare things”

Flow:
Intent → Task → Visualisation

---

### 2. Task-first (guided)
User starts with a question:
> “I need to show change over time”

Flow:
Task → Visualisation (+ Data shape filtering)

---

### 3. Data-first (bottom-up)
User starts with their dataset:
> “I have two numeric variables”

Flow:
Data shape → Task → Visualisation

---

### 4. Visual-first (exploration)
User starts from a chart:
> “Can I use a bar chart here?”

Flow:
Visualisation → Tasks → Intents → Alternatives

---

## Purpose of relations

Relations do NOT just connect nodes.

They encode decision logic:

- answers-task → this is a valid solution
- recommends-visualisation → surfaced to user
- supports-task → data compatibility
- accepts-data-shape → task constraints
- alternative-to → trade-offs and exploration

---

## Strength model (next phase)

Relations support strength values:

- strong → default / best choice
- medium → valid alternative
- weak → edge case
- caution → risky / needs explanation

This enables:
- ranking
- filtering
- progressive disclosure

---

## Design goal

This is not a chart picker.

It is a **learning and discovery system**.

It helps designers:

- understand *why* a chart is appropriate
- explore alternatives
- learn constraints and trade-offs
- avoid incorrect visualisation choices

---

## Front-end implications

This schema supports multiple UI patterns:

### Graph explorer
- Node-based exploration (intent → task → chart)
- Visual connections between concepts

### Guided path (step UI)
- Step 1: What do you want to understand?
- Step 2: What data do you have?
- Step 3: Recommended charts

### Hybrid (recommended)
- Guided entry + exploratory graph
- “Why this chart?” explanations
- “See alternatives” branching

---

## Summary

You now have:

- A structured taxonomy (intent → task → data → visualisation)
- A graph-based relation model
- Multiple valid entry points
- A foundation for decision-making and education

Next step is not structural.

It is refining:
- recommendation strength
- decision clarity
- front-end experience
