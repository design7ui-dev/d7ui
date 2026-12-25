# Heatmap, Stats & Synced Telemetry

Analytical visualizations for multi-dimensional matrices (**Heatmap**, **Bubble**, **Scatter**), statistical distributions (**Histogram**, **Box Plot**), and synchronized telemetry channels (`syncId`).

## Heatmap & Bubble Matrix

::: code-group

```tsx [React]
import { Chart } from '@design7/react';

<Chart
  type="heatmap"
  title="Cluster Load Heatmap"
  heatmapRows={['Mon', 'Tue', 'Wed']}
  heatmapCols={['06:00', '12:00', '18:00']}
  heatmapData={cells}
  valueFormatter={(v) => `${v}%`}
/>

<Chart
  type="bubble"
  title="Feature Adoption Matrix"
  xAxisTitle="Weekly Active Score"
  data={[
    { label: 'Core Grid', x: 82, value: 91, size: 120 },
    { label: 'Charts Suite', x: 68, value: 86, size: 95 },
  ]}
/>
```

```html [Angular]
<d7-chart
  type="heatmap"
  title="Cluster Load Heatmap"
  [heatmapRows]="heatmapRows"
  [heatmapCols]="heatmapCols"
  [heatmapData]="heatmapData"
  [valueFormatter]="pctFormatter"
/>

<d7-chart
  type="bubble"
  title="Feature Adoption Matrix"
  xAxisTitle="Weekly Active Score"
  [data]="bubbleChartData"
  [interactive]="true"
/>
```

:::

## Histogram, Box Plot & Synced Crosshairs

- **`histogram`**: Automatically buckets raw samples (`rawValues` + optional `binCount`) via `@design7/core` `computeHistogramBins`.
- **`boxplot`**: Renders min/max whiskers, P25–P75 IQR boxes, median bar, and 1.5× IQR outlier circles from `boxPlotData` (`computeBoxPlotStats`).
- **`syncId`**: Links hover crosshairs and inspection tooltips across multiple charts sharing the same `syncId` via `@design7/core` `publishChartSync` / `subscribeChartSync`.

Live demos: [React Heatmap & Stats](https://d7ui.com/playground?doc=chart-analytics) · [Angular Heatmap & Stats](https://d7ui.com/angular/playground/chart-analytics)

## Error bars

`errorBars` draws a stem and two caps for every value of line, area and grouped bar series. It is not drawn on stacked charts. The same prop works in `@design7/react` `<Chart>`, `@design7/angular` `<d7-chart [errorBars]>` and `@design7/react-native` `<Chart>`.

```tsx
<Chart
  type="line"
  categories={months}
  series={[{ name: 'North', data: [310, 335, 352] }]}
  errorBars={{ mode: 'percent', amount: 5 }}
/>
```

| `mode` | Size of each bar |
| --- | --- |
| `'fixed'` (default) | The value plus and minus `amount` |
| `'percent'` | The value plus and minus `amount` percent of the value |
| `'stddev'` | The value plus and minus `amount` sample standard deviations of the whole series |

`computeErrorBars` and `buildErrorBarSegments` in `@design7/core` give the same bars as plain data.

## Quadrant

`type="quadrant"` is a scatter plot cut in four by one vertical and one horizontal line. Each quadrant can be named and shows how many points it holds. Points come from `data`: `x` across, `value` up.

| Prop / Input | Type | Default | Description |
| --- | --- | --- | --- |
| `quadrantSplit` | `{ x?: number; y?: number }` | median of each axis | Where the dividing lines sit, in data values |
| `quadrantLabels` | `[string, string, string, string]` | none | Names of the quadrants: top right, top left, bottom left, bottom right |

```tsx
<Chart
  type="quadrant"
  data={[{ label: 'Search', x: 78, value: 84 }]}
  quadrantSplit={{ x: 50, y: 50 }}
  quadrantLabels={['Do next', 'Plan', 'Drop', 'Quick wins']}
  showDataLabels
/>
```

```html
<d7-chart type="quadrant" [data]="features" [quadrantSplit]="{ x: 50, y: 50 }" [quadrantLabels]="names" />
```
