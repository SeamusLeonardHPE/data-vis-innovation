# DataVis Explorer

A guided learning and decision-support tool to help designers choose appropriate data visualisations — built with React, Grommet, and the HPE theme.

---

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [pnpm](https://pnpm.io/) — install with `npm install -g pnpm`

---

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Using in CodeSandbox

Import the repository URL directly at [codesandbox.io](https://codesandbox.io). In the DevBox terminal run `npm install && npm run dev` — CodeSandbox uses npm rather than pnpm.

---

## Deploying to GitHub Pages

The GitHub Actions workflow builds and deploys the app to GitHub Pages whenever changes are pushed to `main`.

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Push or merge a change to `main`, or manually run **Deploy to GitHub Pages** from the **Actions** tab.

Do not use **Deploy from a branch** for this Vite app: the workflow publishes the built `dist` output, not the repository's source files. It uses pnpm 9, and `pnpm-workspace.yaml` must include the root package (`.`) so dependency caching and installation can run.

After the workflow succeeds, the site is available at `https://seamusleonardhpe.github.io/data-vis-innovation/`. The Vite base path is set for this GitHub Pages project URL during the Actions build.

---

## Entry points

| Mode | How it works |
|---|---|
| **Goal-first** | Click an intent chip → refine with a task button → see schema-driven chart recommendations |
| **Narrative-first** | Type what you're trying to show → deterministic keyword scoring → chart recommendations |
| **Exploration-first** | Click **Not sure** → browse all charts organised by intent with usage guidance |

---

## Tech stack

| Package | Purpose |
|---|---|
| React 18 | UI framework |
| Grommet v2 | Component library |
| grommet-theme-hpe | HPE design token theme |
| ECharts + echarts-for-react | Chart rendering (Phase 4) |
| Vite | Build tool |

---

## Project structure

```
src/
  index.jsx               Main component — schema traversal, recommendation engine, UI
  App.jsx                 Thin wrapper (entry for Vite)
  main.jsx                Vite entry point
  refined-schema-v2.json  Chart / task / intent schema — source of truth (do not edit)
  guidance-data.js        Structured guidance content by intent (populates "Not sure" panel)
  sample-chart-data.js    ECharts option objects per chart type — reviewed before Phase 4 integration

project-files/            Original source files kept for reference
instructions/             Design and schema guidance documents
```

---

## Architecture notes

- `refined-schema-v2.json` is the single source of truth for chart names, descriptions, relationships, strengths, and availability. The UI does not duplicate this logic.
- Recommendation logic lives in `src/index.jsx` — schema traversal functions `getRecommendationsForTask` and `getRecommendationsForIntent`.
- `guidance-data.js` is a pre-structured JS export of `ds-guidance-draft.md` content — no markdown parser dependency.
- `sample-chart-data.js` is standalone and not imported until Phase 4 live preview integration.
