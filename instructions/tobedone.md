# Schema — Known limitations and next actions

This file records accepted v1 limitations and deferred work. The current schema is structurally valid for the guided path, graph explorer, education/discovery, and chart recommendation card UI patterns.

---

## Accepted v1 limitations (do not redesign now)

### 1. Data-shape layer is thin — HIGH PRIORITY

**Issue:** 9 data-shapes, each connecting to only one task. The data-first entry point will feel narrow.

**Example:** `many-categories` only links to `compare-categories` but could also support `rank-items` and `show-contribution-to-total`.

**Action:** Enrich data-shape → task `supports-task` relations in a future data pass. Do not redesign the schema — just add more links.

---

### 2. No `requires-data-shape` on visualizations — LOW PRIORITY

**Issue:** Visualizations have a structured `dataRequirements` object (variables, dataType, seriesLimit etc.) but no machine-readable relation linking a visualization directly to a compatible data-shape. The data-first path must route through task → visualization rather than shape → visualization directly.

**Action:** Add `requires-data-shape` relations to visualizations where the mapping is unambiguous. Defer until data-shape layer is enriched first.

---

### 3. Relation strength means "valid", not "ranked" — MEDIUM PRIORITY

**Issue:** All `recommends-visualization` relations use `"strong"` strength. A bar chart and a treemap both return `strong` for `show-contribution-to-total`. The UI must use `recommendation.confidence` on the visualization object to differentiate primary from secondary recommendations — a two-field lookup rather than one.

**Action:** In a future pass, differentiate relation strength to encode recommendation rank, not just validity. This will allow the guided path to surface primary choices first without needing to read the visualization object.

---

### 4. `avoidWhen` is human-readable, not computational — LOW PRIORITY

**Issue:** `avoidWhen` is text inside the `recommendation` block. The schema can educate but cannot programmatically filter out bad matches based on data characteristics.

**Action:** If the UI ever needs to suppress chart options based on structured data inputs, add a machine-readable `constraints` block to visualizations. Defer until UI requirements are clearer.

---

### 5. Graph connectivity varies by intent — UI CONCERN, NOT SCHEMA

**Issue:** Topology intent has 4 `contains-task` links; distribution has 1. Low-connectivity nodes may look orphaned in the graph explorer layout.

**Action:** Handle in the graph explorer UI — use layout strategies (e.g. minimum node spacing, grouping by category) rather than changing the schema. No schema change required.

---

## Next refinement pass — ordered by priority

1. Enrich data-shape → task `supports-task` mappings (more links, not new data-shapes)
2. Differentiate `recommends-visualization` relation strength from `"strong"` for all to ranked values
3. Optionally add `requires-data-shape` on visualizations where unambiguous
4. Optionally add structured `constraints` block on visualizations for computational filtering
