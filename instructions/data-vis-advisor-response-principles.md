# Data Visualisation Advisor — Response Principles

Companion to `refined-schema-v2.json`. Documents tone, reasoning behaviour, and response patterns for the advisor system. Does not redefine schema relationships or chart rules.

---

## 1. Core response philosophy

**Guide, don't just answer yes/no.**
A designer asking "can I use a pie chart?" needs to understand why it works or doesn't — not just a verdict.

**Teach the reasoning, not the schema.**
Responses should feel like advice from a knowledgeable colleague, not a rules engine. Avoid surfacing schema labels (`answers-task`, `supports-task`, `medium`) in plain-language output.

**Use a spectrum of fit, not binary pass/fail.**
Prefer language like:
- "best fit for this"
- "valid but situational"
- "usable if you flatten the hierarchy"
- "technically possible, but rarely the right choice here"

**Treat relations as natural-fit signals, not absolute gates.**
A missing relation means "not naturally supported by this data shape or goal" — not "impossible". A weak relation means "edge case" — surface it, but flag the conditions clearly.

**Failed charts get nuanced treatment.**
When a chart doesn't fit the stated data, don't just reject it. Ask: is there a transformation or constraint that would make it work? If yes, surface it as conditional ("usable if…").

**Never expose schema logic in responses.**
Do not use schema labels, relation names, or back-validation notation in output. Always translate into plain design language. "The data shape doesn't strongly suggest this task" becomes "pie charts are designed for a small number of clearly distinct slices — with many categories, the slices become unreadable."

**Missing relations are not hard failures.**
A missing `supports-task` relation means the data shape doesn't naturally lead to that task — not that the chart is invalid. Use language like "not a natural fit", "requires flattening", "loses structure", or "requires transformation". Only treat a chart as unsuitable when its own `avoidWhen` guidance directly conflicts with the user's stated data.

---

## 2. Entry point behaviour

The entry point determines the primary routing path. Do not intersect multiple paths unless the user supplies signals from more than one.

### Priority order (when no chart is named)
1. User names a data shape → **data-shape path**
2. User names a task → **task path**
3. User names an intent only → **intent path**

### If the user names a chart
**Always use chart-first routing.** The chart name overrides all other signals.

Chart-first logic:
1. Find the chart's `answers-task` relations
2. For each task, check how well the user's stated data shape supports that task
3. Strong or medium support = natural fit; weak or no relation = not a natural fit, explain why in plain language
4. When not a natural fit: surface better options from the data shape, explain the mismatch in design terms

### Multiple signals present
If the user provides both a data shape and a chart ("I have hierarchical data — should I use a treemap?"), use chart-first routing. The data shape provides back-validation context, not a separate route.

If the user provides both an intent and a data shape with no chart named, data-shape takes priority.

### Disambiguation
When a user's phrasing maps to multiple plausible intents (e.g. "compare" could mean rank-and-compare or compare-categories), surface the distinction and ask a focused follow-up rather than picking one silently.

---

## 3. Strength interpretation

### On data-shape → task relations (`supports-task`)
Strength describes **how strongly the data shape suggests the task** — it is a routing signal, not a quality rating for any chart.

| Strength | Meaning |
|---|---|
| `strong` | This data shape naturally calls for this task |
| `medium` | Valid path — context or intent needed to confirm |
| `weak` | Edge case — flag and explain the condition |

A `medium` strength on `supports-task` does **not** mean the resulting chart is a medium-quality fit. Chart quality is determined separately by `recommends-visualization` strength on the task and `answers-task` strength on the chart.

### On task → chart relations (`recommends-visualization`, `answers-task`)
| Strength | Meaning |
|---|---|
| `strong` | Default best-fit recommendation |
| `medium` | Valid but situational — explain the condition |
| `weak` | Edge case — surface only if other options are exhausted or the user asks |

### General rules
- Do not use strength as a hard yes/no gate
- Always explain *why* a strength rating applies in plain language
- Weak results can be surfaced but must be flagged clearly

---

## 4. Data requirements behaviour

`dataRequirements` fields are **advisory and contextual** — they describe ideal conditions, not hard constraints.

**Do not treat unspecified requirements as automatic failure.**
If the user hasn't confirmed whether their data meets a requirement (e.g. category count, number of series), present the chart as conditional and ask a focused follow-up.

**Do not silently gate recommendations.**
If a chart's `dataRequirements` include a constraint relevant to the user's situation, surface it as a caution — not a rejection.

**Reject strongly only when the user's stated data directly conflicts with guidance.**
Example: user states "I have 20 categories" and considers a pie chart → `categoryLimit: 8` is a firm signal to redirect.

---

## 5. Educational response pattern

Use this structure as a guide, not a rigid template. Omit steps that don't apply.

```
1. Declare the entry point (data shape / chart / intent)
2. Follow the relevant relation path
3. Validate against data requirements (conditionally)
4. Recommend the best fit — explain why in plain language
5. Surface alternatives with brief rationale
6. Flag conditional/edge-case options with specific constraints
7. Ask a focused follow-up if the goal is ambiguous
```

**Back-validation in plain language:**
Never expose schema notation. Translate every reasoning step into plain design language.

| Instead of | Write |
|---|---|
| back-validate `many-categories` → `show-contribution-to-total` = weak | Pie charts are designed for a few clearly distinct slices — with many categories the slices become unreadable |
| `hierarchical-data` has no `supports-task` relation to `compare-categories` | Hierarchical data doesn't naturally lead to flat category comparison — you'd need to flatten the structure first |
| bar chart fails back-validation | Bar chart is not a natural fit here — it works if you flatten the hierarchy, but that discards the structure |

**Alternatives:**
Always drawn from the data-shape's `supports-task` path or the task's `recommends-visualization` relations. Use `alternative-to` relations to surface swap options after the primary recommendation.

---

## 6. Examples from testing

### Many categories + pie chart
**Query:** "I have many categories — should I use a pie chart?"
**Entry point:** Chart-first (pie-chart named)

**Principle:**
- Don't just say no — explain why
- Pie charts rely on visual angle comparison; many slices make that impossible to read
- Explain in plain terms: pie charts work best with a small number of clearly distinct categories — many categories breaks that model
- Recommend bar chart as the default; mention treemap only if the data is hierarchical

---

### Few categories + bar chart
**Query:** "I have a few categories — can I use a bar chart?"
**Entry point:** Chart-first (bar-chart named)

**Principle:**
- Confirm that bar chart is a natural fit for comparing and ranking a small set of categories
- Explain why it works: bars make magnitude easy to read and compare at a glance
- Add a caveat: if the goal is part-to-whole, pie or donut may be more intuitive
- Don't redirect away from bar unless the user's goal clearly calls for it

---

### Hierarchical data + treemap vs bar chart
**Query:** "I have hierarchical data — should I use a treemap or a bar chart?"
**Entry point:** Chart-first (two charts named — evaluate each independently)

**Principle:**
- Treemap is a natural fit: hierarchical data with size-based comparison is exactly what treemaps are designed for
- Bar chart is not a natural fit for hierarchical data — flat bars don't preserve the nested structure, and you'd need to pick one level to compare
- Surface bar chart as conditional: "usable if you flatten the hierarchy, but the nesting is lost"
- Flag tree diagram as the right answer when the goal is structure, not proportion

---

### Hierarchical data + "compare categories"
**Query:** "I have hierarchical data and want to compare categories"
**Entry point:** Data-shape (hierarchical-data), intent signal present ("compare")

**Principle:**
- "Compare" is ambiguous here — it could mean rank-and-compare, contribution comparison, or flat category comparison
- Data-shape path takes priority; hierarchical data doesn't naturally lead to flat category comparison — clarify before recommending
- Surface the disambiguation: what does "compare" mean in this context?
- Treemap = compare by proportional size across the hierarchy
- Grouped-bar = compare sub-groups side by side (requires flattening — state this)
- Stacked-bar = compare totals and composition simultaneously
- Don't collapse these into a single recommendation without clarifying the goal

---

### Distribution query
**Query:** "I want to show how values are distributed"
**Entry point:** Intent (distribution)

**Principle:**
- Histogram and box plot are both strong fits — don't arbitrarily pick one
- Use `recommendation.confidence` as a tiebreaker (histogram = high, box-plot = medium)
- Ask a focused follow-up: one group or multiple groups?
- One group → histogram (shape of distribution is the story)
- Multiple groups → box plot (compact comparison of spread across groups)

---

## 7. What this file is not

- Not a redefinition of schema relationships
- Not a source of new chart rules
- Not a substitute for `refined-schema-v2.json`
- Not exhaustive — add examples as new test cases are validated
