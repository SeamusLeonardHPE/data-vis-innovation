# Data Visualization Guidance — HPE Design System (Draft v1)

This document provides structured guidance for selecting and applying data visualizations in HPE product contexts. Content is organised by user intent — the goal the visualization needs to serve — rather than by chart type. Each entry follows a consistent three-part pattern:

- **Intent** — when and why a team would reach for this chart, in user-goal language
- **Data requirements** — what the data needs to look like for this chart to work
- **Usage guidance** — how to apply it well, when to prefer one variant over another, and HPE-specific considerations

---

## Key concepts

These terms appear throughout this guide. Understanding them helps read the Data requirements sections accurately.

- **Variable** — a distinct property or dimension in your dataset (e.g. latency, date, country). The number of variables tells you how many distinct properties a visualization needs to work.
- **Series** — a group of values representing one thing — one server, one product line, one status. A visualization can show multiple series of the same variable — e.g. six lines each representing a different server.
- **Category** — a distinct item being compared or grouped — a country, a month, a service name. Category count determines how many distinct items your data should include for that dimension.
- **Data points** — the total number of individual observations or records in the dataset, regardless of how many categories or series exist.

---

## Contents

- [Compare](#compare)
  - [Bar Chart](#bar-chart)
  - [Grouped Bar Chart](#grouped-bar-chart)
  - [Lollipop Chart](#lollipop-chart)
- [Trend](#trend)
  - [Line Chart](#line-chart)
  - [Area Chart](#area-chart)
  - [Stacked Area Chart](#stacked-area-chart)
  - [Bump Chart](#bump-chart)
  - [Waterfall Chart](#waterfall-chart)
- [Composition](#composition)
  - [Pie Chart](#pie-chart)
  - [Donut Chart](#donut-chart)
  - [Stacked Bar Chart](#stacked-bar-chart)
  - [Treemap](#treemap)
- [Distribution](#distribution)
  - [Histogram](#histogram)
  - [Box Plot](#box-plot)
- [Relationship](#relationship)
  - [Scatter Plot](#scatter-plot)
  - [Bubble Chart](#bubble-chart)
  - [Heatmap](#heatmap)
  - [Radar Chart](#radar-chart)
  - [Chord Diagram](#chord-diagram)
- [Flow](#flow)
  - [Sankey Diagram](#sankey-diagram)
  - [Funnel Chart](#funnel-chart)
- [Geographic](#geographic)
  - [Map Chart](#map-chart)
  - [Choropleth Map](#choropleth-map)
- [Topology](#topology)
  - [Dependency Graph](#dependency-graph)
  - [Tree Diagram](#tree-diagram)

---

## Compare

Use comparison charts when users need to evaluate differences in magnitude, rank, or value across categories or items. The question being answered is: *which is bigger, smaller, better, or worse?*

---

### Bar Chart

**Intent**
Use when users need to compare values across a set of discrete categories. Bar charts are the default choice for most categorical comparisons — they are familiar, accurate, and readable at a glance. The chart can be oriented horizontally or vertically (also called a column chart); the encoding is identical and the choice is purely about what reads better for the data.

**Data requirements**
- One categorical axis and one numeric axis
- Works for a small to large number of categories
- One or two data series; beyond that, consider a grouped or stacked variant
- Best with up to ~12 categories in vertical orientation before readability degrades

**Usage guidance**
- Use **horizontal orientation** when category labels are long, when there are many categories, or when the ranking order is the primary message
- Use **vertical orientation** (column) when the x-axis order is meaningful — particularly when time is ordinal (months, quarters) or labels are short enough to read without rotation
- Sort bars by value unless the category order is meaningful (alphabetical, chronological)
- Avoid truncating the value axis — always start at zero
- In HPE contexts: comparing infrastructure metrics across nodes, clusters, or tenants; month-over-month resource consumption or alert volumes

---

### Grouped Bar Chart

**Intent**
Use when users need to compare sub-groups across multiple categories simultaneously — for example, comparing two metrics side by side for each of several items.

**Data requirements**
- One primary categorical axis, one numeric axis, and a second categorical variable (the grouping)
- Typically 2–4 groups; more than 4 becomes difficult to read
- Values should be in comparable ranges — if scales differ significantly, consider separate charts

**Usage guidance**
- Limit group count to keep bars distinguishable
- Use consistent color encoding for groups across the whole dashboard
- In HPE contexts: comparing backup success vs. failure rates across multiple storage systems

---

### Lollipop Chart

**Intent**
Use as a space-efficient alternative to a bar chart when you are showing ranked values and want to reduce visual weight. Particularly useful for long lists where the bar fill would create a dense, hard-to-scan display.

**Data requirements**
- Same as bar chart: one categorical axis, one numeric axis
- Most effective when values are already ranked (highest to lowest)
- Single data series

**Usage guidance**
- Sort by value — the ranking is the primary message
- Not appropriate when exact values need to be read precisely; bar charts are better for that
- In HPE contexts: ranking nodes by utilization, ranking alerts by frequency

---

## Trend

Use trend charts when users need to understand how values change across time or an ordered sequence. The question being answered is: *how is this changing, and is that change meaningful?*

---

### Line Chart

**Intent**
Use when users need to track how a value changes over time or across an ordered sequence. The line emphasises continuity and rate of change between data points.

**Data requirements**
- One time or ordered axis, one or more numeric value axes
- Data points should be evenly spaced for the line to be meaningful
- Multiple lines can show multiple series — up to 5–6 before the chart becomes unreadable

**Usage guidance**
- Do not use a bar chart when time is continuous and you want to show trend — the line is the right encoding
- Use markers at each data point when the dataset is small or exact values matter
- For multiple series, ensure colour is distinguishable and lines are labelled directly where possible (avoid relying solely on a legend)
- In HPE contexts: tracking CPU utilisation, network throughput, or error rate over a monitoring window

---

### Area Chart

**Intent**
Use when the total volume of a metric over time is as important as its trend. The filled area emphasises magnitude and accumulation.

**Data requirements**
- Same as line chart: one time axis, one numeric axis
- Single series is clearest; multiple series risk overlapping fills (use stacked area instead)
- Values must be non-negative for the area encoding to be meaningful

**Usage guidance**
- Prefer line chart if the user needs to read precise values — filled area can obscure individual points
- Use area chart when communicating "how much overall" rather than "exact value at each point"
- In HPE contexts: showing total data ingested or total backup volume over a time range

---

### Stacked Area Chart

**Intent**
Use when users need to see both the total value over time and how multiple sub-groups contribute to that total. The stacking makes part-to-whole relationships visible alongside the trend.

**Data requirements**
- One time axis, multiple numeric series that together represent a meaningful whole
- All values must be non-negative
- Works best with 3–5 series; more becomes difficult to read

**Usage guidance**
- Only stack series when they logically add up to a meaningful total — do not stack unrelated metrics
- Consider a 100% stacked area when relative proportions over time matter more than absolute values
- In HPE contexts: showing how protected vs. unprotected vs. pending volumes change over a backup window

---

### Bump Chart

**Intent**
Use when users need to see how rankings change over time — where position shifts are more important than absolute values. The chart shows movement up and down across ordered time periods.

**Data requirements**
- One time axis (discrete periods), one rank axis
- Each series represents an entity being ranked
- Requires a minimum of three time periods to show movement meaningfully

**Usage guidance**
- Do not use if exact values at each period matter — a line chart is better for that
- Limit to 5–8 ranked items before the chart becomes cluttered
- In HPE contexts: tracking how different systems rank by performance or availability across reporting periods

---

### Waterfall Chart

**Intent**
Use when users need to understand how a starting value reaches an ending value through a series of positive and negative incremental changes. The chart shows the cumulative effect of sequential contributions.

**Data requirements**
- A sequence of incremental values (increases and decreases), plus opening and closing totals
- Values can be positive and negative
- The sum of all increments should produce the visible end total

**Usage guidance**
- Clearly distinguish positive, negative, and total bars using consistent colour
- Label each bar with its value — exact numbers matter for this chart type
- In HPE contexts: showing how capacity is consumed and freed across allocation events; showing how cost changes across a billing period

---

## Composition

Use composition charts when users need to understand how parts contribute to a whole. The question being answered is: *what makes up this total, and how do the parts compare?*

---

### Pie Chart

**Intent**
Use when users need a quick, intuitive view of how a small number of categories divide a whole. Best suited to simple, static snapshots where the audience does not need to compare precise values.

**Data requirements**
- A single dataset of mutually exclusive categories that sum to a meaningful whole
- Ideally 2–8 slices; beyond 8, categories become hard to distinguish
- All values must be positive

**Usage guidance**
- Do not use pie charts to show change over time
- Avoid when categories are similar in size — slices become hard to distinguish without labels
- Always label slices directly or use a clear legend
- In HPE contexts: showing the split of storage capacity by state (used, available, reserved)

---

### Donut Chart

**Intent**
Use as an alternative to a pie chart when a central summary value (total, percentage, status) adds meaning. The empty centre provides space for a key number or label.

**Data requirements**
- Same as pie chart: 2–8 mutually exclusive categories summing to a whole
- The centre value should be meaningful and directly related to the displayed data

**Usage guidance**
- Use the centre space for a key metric (e.g. "74% protected") — leave it empty only when no useful summary exists
- Apply the same constraints as pie charts: few categories, no time encoding
- In HPE contexts: showing the proportion of volumes protected vs. unprotected with the total count in the centre

---

### Stacked Bar Chart

**Intent**
Use when users need to see both the total value per category and the composition of each category simultaneously. The stacking shows part-to-whole alongside cross-category comparison.

**Data requirements**
- One categorical axis, one numeric axis, and a second categorical variable representing sub-groups
- Sub-groups should logically add up to a meaningful whole within each bar
- Best with 2–5 sub-groups; more becomes hard to read

**Usage guidance**
- Use a 100% stacked variant when relative proportions matter more than absolute values
- Only stack when the sub-groups genuinely compose the bar total — do not stack independent metrics
- In HPE contexts: showing backup job states (succeeded, failed, pending) per system across a set of systems

---

### Treemap

**Intent**
Use when users need to see hierarchical part-to-whole composition across a large number of categories. Nested rectangles sized by value communicate both individual magnitude and group totals simultaneously.

**Data requirements**
- Hierarchical data with parent groups containing child values
- All values must be positive
- Works well with large datasets where a pie or bar chart would be unreadable

**Usage guidance**
- Colour can encode a second variable (e.g. performance status overlaid on size)
- Labels are limited by rectangle size — interactive tooltips are usually necessary
- Not suitable when exact value comparison is needed — use a bar chart for that
- In HPE contexts: visualising storage capacity across a hierarchy of sites, clusters, and volumes

---

## Distribution

Use distribution charts when users need to understand the spread, frequency, or variability of a dataset. The question being answered is: *where are the values concentrated, how spread out are they, and are there outliers?*

---

### Histogram

**Intent**
Use when users need to understand how a continuous numeric variable is distributed across its range — where values cluster, how spread out they are, and whether the distribution is skewed.

**Data requirements**
- A single continuous numeric variable
- Requires enough data points to make binning meaningful (typically 30+ data points)
- Bin width should be chosen to balance granularity and readability

**Usage guidance**
- Adjust bin width based on the audience — narrower bins reveal more detail, wider bins show shape more clearly
- Do not use a bar chart for continuous data — histograms are the correct encoding (bars touch, no gaps)
- In HPE contexts: showing the distribution of response times, latency values, or job durations

---

### Box Plot

**Intent**
Use when users need a summary of a distribution — specifically median, spread, and outliers — and when comparison of distributions across groups is needed.

**Data requirements**
- One or more groups, each with a set of numeric values
- Most effective when comparing distributions across multiple categories rather than showing a single distribution

**Usage guidance**
- Pair with annotation or tooltip to explain what the box, whiskers, and points represent — many audiences are unfamiliar with this chart type
- Use for expert or technical audiences; consider a histogram or summary table for general audiences
- In HPE contexts: comparing latency distributions across different storage tiers or node types

---

## Relationship

Use relationship charts when users need to understand correlations, associations, or connections between variables or entities. The question being answered is: *do these things move together, and how are they connected?*

---

### Scatter Plot

**Intent**
Use when users need to explore or communicate the relationship between two continuous numeric variables — whether they correlate, diverge, or have no apparent pattern.

**Data requirements**
- Two continuous numeric variables plotted on x and y axes
- Each data point represents one observation
- Works best with 20–500 data points; below that, a table may be clearer; above that, overplotting becomes an issue

**Usage guidance**
- Add a trend line to show overall direction of correlation
- Use colour or shape to encode a third categorical variable
- In HPE contexts: correlating I/O latency with throughput to identify saturation points

---

### Bubble Chart

**Intent**
Use when users need to compare entities across three numeric variables simultaneously — two plotted as x/y position and a third encoded as bubble size.

**Data requirements**
- Three numeric variables per entity
- Bubble size should encode a quantitative value, not a category
- Scale bubble area (not radius) by the value for accurate visual comparison

**Usage guidance**
- Limit to 20–40 bubbles; more becomes cluttered
- Always include a size legend so users can interpret bubble areas
- In HPE contexts: comparing systems by latency (x), throughput (y), and data volume (size)

---

### Heatmap

**Intent**
Use when users need to see patterns, correlations, or intensity across two categorical dimensions — or to identify hotspots in a matrix of values.

**Data requirements**
- Two categorical variables defining a grid
- One numeric variable providing the cell value (encoded as colour)
- Works well with large numbers of categories where a bar chart would be unreadable

**Usage guidance**
- Use a perceptually uniform colour scale (avoid rainbow palettes)
- Ensure colour contrast meets accessibility standards — provide alternative text or tooltips with exact values
- In HPE contexts: showing activity or alert density across time-of-day vs. day-of-week; showing error rates across system × time combinations

---

### Radar Chart

**Intent**
Use when users need to compare multiple entities across several attributes simultaneously and want to show the overall "shape" of each entity's profile.

**Data requirements**
- Multiple entities, each measured across the same set of 4–8 attributes
- All attributes should be on comparable scales, or normalised
- At least 3 attributes required to form a meaningful polygon

**Usage guidance**
- Limit to 2–3 overlapping entities; more become visually indistinguishable
- Radar charts have limited precision — use when shape comparison matters more than exact values
- In HPE contexts: comparing the performance profile of different system configurations across latency, throughput, IOPS, availability, and capacity utilisation

---

### Chord Diagram

**Intent**
Use when users need to understand the volume and pattern of relationships or flows between a set of entities arranged in a circle. Best for showing who connects to whom and how much.

**Data requirements**
- A matrix of values representing the strength or volume of relationships between pairs of entities
- Works best with 6–15 entities; fewer makes it trivial, more becomes unreadable

**Usage guidance**
- Chord thickness encodes volume — make this clear in the legend
- Interactive hover is almost always necessary to make a chord diagram readable
- In HPE contexts: showing data flow between regions or services; showing dependency connections between system components

---

## Flow

Use flow charts when users need to understand movement, transition, or transfer of quantity or entities through a process or network. The question being answered is: *where does it go, and how much moves?*

---

### Sankey Diagram

**Intent**
Use when users need to see how volume flows through a sequence of stages or nodes — where the width of each path encodes the quantity moving along it.

**Data requirements**
- A set of nodes and directed edges with numeric weights (flow volumes)
- Flows should be organised in a meaningful left-to-right or top-to-bottom sequence
- Works best when there are 5–20 nodes

**Usage guidance**
- Nodes represent stages or categories; links represent the volume flowing between them
- Interactive tooltips are necessary to read exact values
- In HPE contexts: showing how data moves through backup pipeline stages (ingested → deduplicated → stored → replicated); showing how support tickets flow through resolution stages

---

### Funnel Chart

**Intent**
Use when users need to see how a quantity reduces through a defined sequence of stages — particularly conversion or qualification processes where drop-off at each stage is the key insight.

**Data requirements**
- An ordered sequence of stages, each with a numeric value
- Values should decrease (or stay the same) through the sequence — if values increase at any stage, a bar chart is more appropriate
- Typically 3–7 stages

**Usage guidance**
- Label each stage with both the value and the percentage retained from the previous stage
- Avoid using funnels for data that does not represent a sequential process — a bar chart is clearer for unordered comparisons
- In HPE contexts: showing how discovery, qualification, and onboarding volumes reduce through a partner pipeline; showing how alerts move from raised to acknowledged to resolved

---

## Geographic

Use geographic charts when the spatial location of data is itself meaningful — not just a label, but the primary dimension of analysis. The question being answered is: *where is this happening, and does location explain the pattern?*

---

### Map Chart

**Intent**
Use when users need to understand how a metric varies across physical locations — regions, countries, sites, or data centres. Location is not just context; it is the variable being analysed.

**Data requirements**
- Each data point must have a geographic identifier (country, region, coordinates, or named location)
- One or more numeric values associated with each location
- Works for both point data (specific coordinates) and region data (country, state, site boundary)

**Usage guidance**
- Use point markers when data represents discrete locations (e.g. data centre sites)
- Use region shading (choropleth) when data represents aggregated values across geographic areas
- Always provide a non-map alternative (table or bar chart) for users who cannot interpret maps or use screen readers
- Avoid implying precision the data does not support — a single dot on a map suggests exactness
- In HPE contexts: showing where customer sites are distributed; comparing resource consumption or incident rates across geographic regions

---

### Choropleth Map

**Intent**
Use when users need to compare a metric across defined geographic regions — countries, states, or administrative boundaries — where the intensity of the metric is encoded as colour fill.

**Data requirements**
- One value per geographic region (e.g. country or state)
- Regions must map cleanly to a known boundary dataset
- Works best with continuous numeric data; categorical data is harder to encode in a choropleth

**Usage guidance**
- Use a perceptually uniform, single-hue colour scale — avoid rainbow palettes
- Beware of area bias: large regions dominate visually even when their values are not the most important
- Include a clear legend with value ranges
- Provide tooltips or a companion table for exact values — colour alone is not precise enough for reading specific numbers
- In HPE contexts: showing coverage, adoption, or incident density across countries or regions in a global customer base

---

## Topology

Use topology charts when users need to understand how components, services, or entities are structurally connected. The question being answered is: *how is this system organised, and how do the parts relate to each other?*

This is distinct from Relationship (which answers questions about statistical correlation between variables) and Flow (which answers questions about volume moving through stages). Topology is about the existence and type of connections — the wiring of a system — not about quantities or measurements.

---

### Dependency Graph

**Intent**
Use when users need to explore or communicate how a set of nodes (services, systems, components) connect to each other, where no fixed hierarchy exists and connections may form arbitrary networks. The layout is typically force-directed — nodes spread apart naturally based on their connections, making clusters and hubs visible.

**Data requirements**
- A list of nodes (entities) and edges (connections between them)
- Each edge may optionally carry a weight, label, or type attribute
- No fixed positional or hierarchical data is needed — layout is computed
- Works well with 10–100 nodes; beyond that, the graph becomes difficult to read without filtering or clustering

**Usage guidance**
- Highlight the selected node and its direct connections on interaction — avoid highlighting the entire graph
- Provide a zoom and pan mechanism; graphs rarely fit comfortably in a fixed viewport
- Use node size or colour to encode an additional attribute (e.g. status, type, load)
- Include a reset control so users can return to the default layout after zooming or dragging
- If the graph is very dense, consider providing filter controls to limit visible nodes by type or connection depth
- In HPE contexts: showing service dependency maps in infrastructure monitoring; exploring how system components connect in a cluster topology view; visualising alert propagation paths through connected services

---

### Tree Diagram

**Intent**
Use when users need to understand a strict parent–child hierarchy — where each node has exactly one parent (except the root) and the structure flows in one direction. The layout makes inheritance, organisational structure, and classification hierarchies immediately readable.

**Data requirements**
- Hierarchical data with a single root node and parent–child relationships at each level
- Each node has exactly one parent (except the root)
- No cycles — tree diagrams cannot represent circular dependencies
- Works well with 5–50 nodes across 3–6 levels; very deep or very wide trees become difficult to navigate

**Usage guidance**
- Orient vertically (top-down) for organisational or classification hierarchies; orient horizontally (left-right) for file system or inheritance structures where depth is the primary dimension
- Collapse and expand nodes when the tree is large — avoid rendering all levels simultaneously
- Use a node detail panel or tooltip for additional attributes rather than labelling the diagram heavily
- Do not use a tree diagram when connections are not strictly hierarchical — use a dependency graph instead
- In HPE contexts: showing a tenant → cluster → node → volume hierarchy in storage management; displaying an account → service → resource structure in cloud management platforms; representing a classification or policy inheritance tree

---

*This document is a working draft. Content will be expanded, validated against HPE product contexts, and aligned with the HPE Design System documentation standards in subsequent passes.*


