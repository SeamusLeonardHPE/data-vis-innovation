# Narrative Input Mapping — Instructions for Claude

## Purpose

Enable a **narrative input mode** where a user can describe what they want to show in plain language, and the system deterministically maps that input to:

- Intent
- Task
- Visualization recommendations

This must be implemented **without AI inference** — only rules, keyword matching, and schema traversal.

---

## Core Principle

The system must follow:

Free text → keyword scoring → intent/task match → schema traversal → chart recommendations

Do NOT:
- Guess user meaning
- Invent relationships
- Override schema logic

The JSON schema remains the **single source of truth** for recommendations.

---

## Step 1 — Normalize Input

Convert input to lowercase.

Example:

const input = text.toLowerCase();

---

## Step 2 — Define Keyword Dictionaries

### Intent Keywords

const INTENT_KEYWORDS = {
  compare: ['compare', 'difference', 'bigger', 'smaller', 'highest', 'lowest', 'vs'],
  trend: ['change', 'trend', 'over time', 'growth', 'increase', 'decrease'],
  composition: ['proportion', 'percentage', 'part of', 'share', 'breakdown'],
  distribution: ['spread', 'distribution', 'range', 'outliers', 'cluster'],
  relationship: ['relationship', 'correlation', 'related', 'impact'],
  flow: ['flow', 'funnel', 'drop off', 'movement', 'stage'],
  topology: ['structure', 'hierarchy', 'tree', 'dependency', 'connected'],
  geographic: ['location', 'region', 'map', 'geographic'],
};

### Task Keywords

const TASK_KEYWORDS = {
  'compare-categories': ['compare categories', 'by category', 'across groups'],
  'rank-and-compare': ['rank', 'top', 'bottom', 'order'],
  'show-change-over-time': ['over time', 'timeline', 'trend'],
  'track-multiple-metrics-over-time': ['multiple metrics', 'compare over time'],
  'show-contribution-to-total': ['percentage', 'share', 'part of total'],
  'show-distribution-of-values': ['distribution', 'spread', 'outliers'],
  'show-relationship-between-variables': ['correlation', 'relationship'],
  'show-movement-between-stages': ['funnel', 'drop off', 'stages'],
  'show-hierarchical-structure': ['hierarchy', 'tree'],
  'explore-network-connections': ['network', 'connections'],
};

---

## Step 3 — Score Matches

function scoreIntents(input) {
  const scores = {};
  for (const [intent, keywords] of Object.entries(INTENT_KEYWORDS)) {
    scores[intent] = keywords.reduce(
      (acc, word) => acc + (input.includes(word) ? 1 : 0),
      0
    );
  }
  return scores;
}

function scoreTasks(input) {
  const scores = {};
  for (const [task, keywords] of Object.entries(TASK_KEYWORDS)) {
    scores[task] = keywords.reduce(
      (acc, word) => acc + (input.includes(word) ? 1 : 0),
      0
    );
  }
  return scores;
}

---

## Step 4 — Select Strongest Matches

const intentScores = scoreIntents(input);
const taskScores = scoreTasks(input);

const topIntent = Object.entries(intentScores)
  .sort((a, b) => b[1] - a[1])[0]?.[0];

const topTask = Object.entries(taskScores)
  .sort((a, b) => b[1] - a[1])[0]?.[0];

---

## Step 5 — Resolve via Schema

if (topTask) {
  return getRecommendationsForTask(topTask);
}

if (topIntent) {
  return getRecommendationsForIntent(topIntent);
}

---

## Step 6 — Handle Ambiguity

return {
  needsClarification: true,
  suggestions: [
    'Compare values',
    'Show change',
    'Show parts of a whole'
  ]
};

---

## Narrative Input UI Concept

Add a free text input above guided options:

Describe what you’re trying to show
[text input]

Or choose an option:
[ Compare values ] [ Show change ]

---

## Key Constraints

- Do NOT hardcode chart outputs
- Always resolve through schema relations
- Keep logic deterministic and debuggable

---

## Outcome

- Natural user input supported
- Schema remains source of truth
- No AI dependency required
