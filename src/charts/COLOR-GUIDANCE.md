# HPE Data Visualisation Colour Guidance

This file is the single source of truth for all colours used in `src/charts/`.
Do not use colours that are not listed here unless explicitly approved.

---

## Rules

1. **Categorical data** (comparisons, series, groupings with no status meaning) → use the `dataVis.categorical` palette in sequence (C1 first, C2 second, etc.).
2. **Status/state data** (ok/error/warning/unknown) → use `foreground` status colours — these carry meaning and must not be used decoratively.
3. **Subtle status** (backgrounds, fills where a strong foreground colour would be overpowering) → use `background` status colours. Sankey nodes, area fills under status lines, and similar use cases.
4. Never mix categorical and status colours in the same chart.
5. Single-series charts always use C1 (`#0070f8`).
6. Gain/loss or increase/decrease → use `foreground.ok` (gain) and `foreground.critical` (loss).
7. Heatmap gradients → lightest neutral to C1 for categorical, or light background status to foreground status for state heatmaps.

---

## Categorical Palette — `hpe.color.dataVis.categorical`

Use in order. Do not skip colours.

| Slot | Token                          | Hex       | CSS Custom Property (resolved)         |
|------|-------------------------------|-----------|----------------------------------------|
| C1   | `dataVis.categorical.10`      | `#0070f8` | `--hpe-color-dataVis-categorical-10`   |
| C2   | `dataVis.categorical.20`      | `#009a71` | `--hpe-color-dataVis-categorical-20`   |
| C3   | `dataVis.categorical.30`      | `#7764fc` | `--hpe-color-dataVis-categorical-30`   |
| C4   | `dataVis.categorical.40`      | `#003cae` | `--hpe-color-dataVis-categorical-40`   |
| C5   | `dataVis.categorical.50`      | `#cc54a4` | `--hpe-color-dataVis-categorical-50`   |
| C6   | `dataVis.categorical.60`      | `#04909d` | `--hpe-color-dataVis-categorical-60`   |
| C7   | `dataVis.categorical.70`      | `#6c2b7c` | `--hpe-color-dataVis-categorical-70`   |
| C8   | `dataVis.categorical.80`      | `#d25f4b` | `--hpe-color-dataVis-categorical-80`   |

---

## Status Colours — Foreground

Use these when the colour carries a specific status meaning (success, failure, warning, unknown).

| Meaning  | Token                         | Hex       | Usage example                                 |
|----------|------------------------------|-----------|-----------------------------------------------|
| OK       | `foreground.ok`              | `#009a71` | Protected, Succeeded, Healthy, Available       |
| Critical | `foreground.critical`        | `#ec3331` | Failed, Unprotected, Error, Danger             |
| Warning  | `foreground.warning`         | `#d36d00` | Pending, Degraded, Caution                     |
| Unknown  | `foreground.unknown`         | `#7d8a92` | Unknown, Not configured, Stale                 |

---

## Status Colours — Background

Use when a full-strength foreground colour is too heavy — e.g. area fills, Sankey node colours, subtle badges.

| Meaning  | Token                         | Hex / Value            | Usage example                          |
|----------|------------------------------|------------------------|----------------------------------------|
| OK       | `background.ok`              | `#d1ffee`              | Sankey "Succeeded" node, area fill     |
| Critical | `background.critical`        | `#ffecec`              | Sankey "Failed" node, area fill        |
| Warning  | `background.warning`         | `#fff3dd`              | Sankey "Pending" node, area fill       |
| Unknown  | `background.unknown`         | `rgba(0, 0, 0, 0.04)`  | Unknown state fill                     |
| Info     | `background.info`            | `#e3f1ff`              | Neutral informational fill             |

---

## Chart-by-chart reference

| Chart               | Palette used           | Notes                                               |
|---------------------|------------------------|-----------------------------------------------------|
| bar-chart           | Categorical — C1       | Single series                                       |
| stacked-bar         | Status — foreground    | Succeeded/Failed/Pending                            |
| grouped-bar         | Status — foreground    | Succeeded/Failed                                    |
| lollipop-chart      | Categorical — C1       | Single series                                       |
| line-chart          | Categorical — C1, C2   | Two series                                          |
| area-chart          | Categorical — C1       | Single series                                       |
| stacked-area        | Status — foreground    | Protected/Unprotected/Pending                       |
| bump-chart          | Categorical — C1–C5    | Five ranked series                                  |
| waterfall-chart     | ok/critical + neutral  | `foreground.ok` gains, `foreground.critical` losses, `#888` totals |
| pie-chart           | Categorical — C1–C3    | Three segments, no status meaning                   |
| donut-chart         | Status — foreground    | Protected/Unprotected/Pending                       |
| treemap             | Categorical — C1–C8    | Full palette as ECharts `color` array               |
| histogram           | Categorical — C1       | Single series                                       |
| box-plot            | Categorical — C1       | Single series                                       |
| scatter-plot        | Categorical — C1       | Single series                                       |
| bubble-chart        | Categorical — C1       | Single series (size = third dimension)              |
| heatmap             | Categorical gradient   | Light blue (`#e5effd`) → C1 (`#0070f8`)             |
| radar-chart         | Categorical — C1, C2   | Two overlapping series                              |
| sankey-diagram      | Categorical — C1–C5, C8| Nodes coloured by type; "Failed" = C8               |
| funnel-chart        | Status — background    | Raised=info, Acknowledged=warning, Investigating=critical, Resolved=info, Closed=ok |
| dependency-graph    | Categorical — C1–C6    | Node colour encodes service type grouping           |
| tree-diagram        | n/a                    | No explicit colour — inherits theme default         |
| chord-diagram       | Categorical — C1–C6    | One colour per region node; gradient flows between pairs |
| map-chart           | Status — background    | ok/warning/critical/unknown as area fills; unmonitored = `#f0f0f0` |
| choropleth-map      | Sequential gradient    | `background.info` (`#e3f1ff`) → categorical C4 (`#003cae`); hover = C3 (`#7764fc`) |
