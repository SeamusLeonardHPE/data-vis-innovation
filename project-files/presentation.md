# Data Visualization Decision Framework
### HPE Design System — Innovation Sprint · May 2026

---

## 1. The challenge

> *How might we help teams with data-rich experiences decide what visualization to use, when to use it, how to apply it accessibly, and how to create a consistent HPE experience — without waiting for a fully mature charting framework?*

Product teams at HPE work with deeply data-rich experiences — infrastructure monitoring, capacity planning, fleet health, incident response. Every team faces the same question repeatedly: **what chart should I use here?**

Today that question is answered inconsistently. Teams reach for familiar chart types rather than the most informative one. Guidance is scattered, not connected to intent, and not grounded in what the data actually supports.

This sprint set out to change that.

---

## 2. What this is — and what this is not

### What this is

- **An experiment in intent-first guidance** — testing whether starting from "what are you trying to communicate?" produces better decisions than starting from a visualization catalogue
- **An exploration of multiple entry points** — designers can arrive via natural language search, a guided intent flow, or direct alphabetical browse; no single forced path
- **A reusable, structured schema** — data requirements, intent relationships, recommendation logic, and library availability all live in one machine-readable source of truth, not scattered docs
- **A foundation for modular interfaces** — the schema is UI-agnostic; the same data could power a Figma plugin, a Slack bot, a documentation page, or a CLI tool
- **A step toward agent and LLM usage** — the intent → task → chart hierarchy, structured fields, and confidence signals are already designed to be queryable by an agent or MCP tool
- **A proof of concept that AI can compress sprint cycles** — research, schema design, contradiction auditing, and a working React app delivered in 4 days
- **A shared vocabulary** — a starting point for teams to talk about visualization decisions consistently across HPE products

### What this is not

- **Not a finalised UI** — the tool is an exploration surface, not a production-ready design
- **Not a replacement for the HPE charting framework** — it doesn't ship components, it helps you decide which ones to use
- **Not prescriptive** — it's guidance with confidence levels, not enforcement rules; teams still apply judgment
- **Not a complete accessibility audit** — accessibility considerations are noted but not yet systematically mapped per chart
- **Not finished agent tooling** — the schema is designed toward LLM/MCP usage, but no live agent integration exists yet
- **Not a static document** — the schema is intended to be extended, versioned, and connected to real product scenarios over time
- **Not team- or product-specific** — it's a horizontal framework; GLV and product-specific scenarios are the next layer to build on top

---

## 3. Goals and sprint scope

**Outcome**
Help product teams choose and apply the right visualization for their user's intent, data shape, and decision-making context using practical HPE Design System guidance.

The goal is to create useful guidance for humans today while structuring the foundation so it can support agent-assisted workflows over time.

**Sprint MVP — what we committed to building**
- A lightweight “choose the right visualization” model
- A prioritized 80/20 chart or visualization inventory
- 1 GLV / GL-Viz scenario used as a sanity check
- Open questions and recommended next steps


**In scope**
- Intent-first decision model (what are you trying to communicate?)
- Data requirements per chart type
- Recommendation guidance: best for, use when, use with caution, avoid when
- HPE library availability (Grommet, ECharts)
- 21+ chart types across 8 intent categories

**Out of scope (this sprint)**
- Full accessibility audit per chart
- GLV/GL-Viz production integration
- Agent API connections

---

## 4. How we used AI

Speed, research, and build quality were all accelerated by working with AI as a collaborator throughout the sprint — not just for code generation, but for structured thinking.

**Research and schema design**
- Used AI to draft and critique the intent taxonomy — iterating on 8 top-level intent categories (Compare, Trend, Composition, Distribution, Relationship, Flow, Geographic, Topology)
- AI helped identify where chart guidance in common frameworks contradicts itself (e.g. pie chart category limits stated inconsistently across descriptions and data requirements)
- Each chart entry's `dataRequirements`, `recommendation`, and `availability` fields were drafted and reviewed collaboratively

**Build acceleration**
- The full interactive tool (React + Grommet + HPE theme + ECharts) was scaffolded and iterated within the sprint window
- AI drove implementation of: intent → task → chart recommendation engine, search with debounce, alphabetical browse, data requirements panel with tooltips, two-column layout, breadcrumb navigation, and the welcome/home state
- Schema contradictions were caught and fixed systematically (bar chart series limit, pie/donut category range, bubble chart lower bound)

**What AI could not replace**
- Judgment calls on chart guidance — what actually works in HPE's product context
- Domain knowledge of HPE product scenarios (GLV, infrastructure, security)
- Stakeholder alignment on scope and priorities

---

## 5. What we built

### The schema
A structured JSON schema (`data-schema.json`) covering 21+ chart types, each with:
- **Intent and task relationships** — which user goals each chart serves
- **Data requirements** — variables, data types, series limits, category ranges, ordering constraints
- **Recommendation guidance** — best for, use when, use with caution, avoid when
- **HPE library availability** — Grommet and ECharts status per chart

The schema is designed to be the single source of truth — human-readable, machine-queryable, and extensible for agent tooling.

### The decision framework
An intent-first model structured around the question users are actually asking:

| Intent | The question being answered |
|---|---|
| Compare | Which is bigger, smaller, better, or worse? |
| Trend | How is this changing, and is that change meaningful? |
| Composition | What makes up this total? |
| Distribution | Where are the values concentrated? |
| Relationship | Do these things move together? |
| Flow | Where does it go, and how much moves at each stage? |
| Geographic | Where is this happening? |
| Topology | How is this system organised? |

### The interactive tool
A live, shareable React application that makes the framework explorable:
- **Search by description** — describe what you want to show in plain language
- **Browse by intent** — guided path from goal to chart recommendation
- **Browse all visualizations** — alphabetical directory with full detail
- **Chart detail** — preview, guidance panels (best for / use when / caution / avoid), data requirements with tooltips, and HPE library availability

---

## 6. User intent model and discovery methods

**The core insight: intent before chart type**

Most existing guidance starts with the chart — "here's how to use a bar chart." We inverted this. The framework starts with what the user is trying to communicate, then surfaces the chart that best serves that goal given the data shape.

This reflects how real teams work: the question is never "should I use a pie or a donut?" — it's "I need to show how our storage capacity is distributed across regions."

**Intent → Task → Chart**
The three-level hierarchy allows specificity without overwhelming choices at the first step:
- **Intent** — the high-level goal (e.g. Compare)
- **Task** — the specific framing of that goal (e.g. Compare categories vs Rank and compare)
- **Chart** — the recommended visualization with confidence level

**Data requirements as a decision gate**
Each chart includes structured data requirements — how many variables, what types, what limits on categories and series. These act as a practical gate: if your data doesn't match, the chart won't work even if the intent fits.

**Narrative search**
An additional entry point allows teams to describe their scenario in plain language ("show how server errors changed over the last month") and receive a matched recommendation — a foundation for future agent-driven workflows.

---

## 7. Next steps

**Alignment on visualization inclusion**
Are we happy to publish guidance for visualization types not yet available in Grommet? The schema currently includes ECharts-only and community chart types. We need a shared position on whether the framework covers intent-level guidance only, or also points to non-Grommet implementations.

**Alignment on guidance content**
For each visualization, we need to agree on two things: the usage recommendations (use when, use with caution, avoid when) and the data requirements (variable count, data types, series and category limits). Both are currently drafted based on general best practice. The next step is to review them against HPE product scenarios and sign off on what we're comfortable publishing.

**Alignment on recommendation logic**
The tool uses a scoring engine to rank and surface visualizations based on intent, task, and data shape. The weights and rules that determine what gets recommended — and with what confidence — need to be reviewed and agreed. This is the logic that would underpin any future agent-driven or automated recommendation, so getting it right matters beyond the current UI.

---

*Sprint: May 2026 · Team: [names] · Stack: React 18, Grommet 2.54, HPE Theme, ECharts, Vite*
