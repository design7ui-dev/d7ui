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
