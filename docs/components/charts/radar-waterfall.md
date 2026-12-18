# Radar & Waterfall

Multi-axis **Radar** profiles, **Waterfall** variance bridges, and standalone **Scatter** plots. All three share the common chart props, toolbar, legend toggles and accessible data table described in the [Charts Overview](/components/chart).

## Example Usage

::: code-group

```tsx [React]
import { Chart, type ChartDatum, type ChartSeries } from '@design7/react';

const categories = ['Performance', 'Accessibility', 'Theming', 'Bundle size', 'Keyboard', 'Docs'];
const series: ChartSeries[] = [
  { name: 'Design7', data: [92, 88, 95, 84, 90, 86] },
  { name: 'Category average', data: [70, 74, 68, 72, 66, 71] },
];
const deltas: ChartDatum[] = [
  { label: 'Q1 ARR', value: 240 },
  { label: 'New', value: 95 },
  { label: 'Churn', value: -42 },
];
const points: ChartDatum[] = [
  { label: 'A', x: 12, value: 18 },
  { label: 'B', x: 40, value: 52 },
  { label: 'C', x: 78, value: 90 },
];

<Chart type="radar" title="Capability Radar" categories={categories} series={series} />
<Chart type="waterfall" title="ARR Bridge ($K)" data={deltas} valueFormatter={(v) => `$${v}K`} />
<Chart type="scatter" title="Usage vs Adoption" data={points} />
```

```html [Angular]
<d7-chart type="radar" title="Capability Radar" [categories]="categories" [series]="series" />
<d7-chart type="waterfall" title="ARR Bridge ($K)" [data]="deltas" [valueFormatter]="dollarKFormatter" />
<d7-chart type="scatter" title="Usage vs Adoption" [data]="points" />
```

:::

## Behavior & Layout Notes

- **`radar` / `radar-area`**: One spoke per entry in `categories` and one polygon per `series` (`radar-area` emphasizes shaded filled hulls).
- **`radial-bar` / `radial-column` / `nightingale`**: Circular polar progress bars, circular columns, and rose sector plots.
- **`waterfall`**: Each `data` value is added to the running total, so the first entry acts as the opening balance and later entries are signed deltas. Positive and negative steps are coloured differently.
- **`scatter`**: Plots `x` against `value` for each datum. Use [`bubble`](/components/charts/analytics) when a third `size` dimension is needed.
- **`sankey` / `chord`**: Flow diagrams from `sankeyData` (multi-column nodes and ribbon links) and circular `chordData` relationship matrices.

Live demos: [React Radar & Waterfall](https://d7ui.com/playground?doc=chart-radar-waterfall) · [Angular Radar & Waterfall](https://d7ui.com/angular/playground/chart-radar-waterfall)
