# Bar & Line Charts

Single-series, grouped, stacked, and 100% percent-stacked **Bar** charts paired with linear, smooth monotone spline (`curve="smooth"`), step (`curve="step"`), and LTTB-downsampled (`downsampleThreshold`) **Line** charts.

## Grouped Bar & Step Line with Annotations

::: code-group

```tsx [React]
import { Chart } from '@design7/react';

<Chart
  type="bar"
  title="Sprint Delivery"
  subtitle="Completed vs planned story points"
  categories={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']}
  series={[
    { name: 'Completed', data: [42, 58, 65, 71, 84, 92], color: 'var(--d7-chart-1)' },
    { name: 'Planned', data: [48, 55, 62, 74, 80, 90], color: 'var(--d7-chart-4)' },
  ]}
  showDataLabels
/>

<Chart
  type="line"
  curve="step"
  title="Cluster Capacity Scaling"
  categories={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']}
  series={[{ name: 'Active Nodes', data: [12, 12, 18, 24, 24, 32] }]}
  annotations={[{ axis: 'y', value: 28, label: 'Max Quota (28)' }]}
/>
```

```html [Angular]
<d7-chart
  type="bar"
  title="Sprint Delivery"
  subtitle="Completed vs planned story points"
  [categories]="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']"
  [series]="throughputSeries"
  [showDataLabels]="true"
  [interactive]="true"
/>

<d7-chart
  type="line"
  curve="step"
  title="Cluster Capacity Scaling"
  [categories]="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']"
  [series]="stepSeries"
  [annotations]="[{ axis: 'y', value: 28, label: 'Max Quota (28)' }]"
  [interactive]="true"
/>
```

:::

## High-Density LTTB Downsampling

Largest-Triangle-Three-Buckets (`downsampleThreshold`) keeps SVG DOM nodes lightweight while preserving key peaks and troughs across dense streams:

```tsx
<Chart
  type="line"
  curve="smooth"
  title="High-Density API Telemetry"
  downsampleThreshold={24}
  showToolbar
  data={denseValues}
/>
```

## Key Props

| Prop / Input | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'bar' \| 'line' \| 'step-line' \| 'range-bar' \| 'baseline'` | `'bar'` | Vertical categorical bars, trend lines, explicit step lines, min/max range bars, or zero/threshold baseline fills |
| `curve` | `'linear' \| 'smooth' \| 'step'` | `'linear'` | Straight segments, Fritsch-Carlson monotone splines, or step transitions |
| `renderer` | `'auto' \| 'canvas' \| 'svg'` | `'auto'` | Renders onto HiDPI Canvas 2D when data points exceed `canvasThreshold` or when `'canvas'` is selected |
| `stacked` / `stackMode` | `boolean` / `'normal' \| 'percent'` | `false` / `'normal'` | Grouped, stacked totals, or 100% normalized series bars |
| `downsampleThreshold` | `number` | `undefined` | Applies `@design7/core` `downsampleLTTB` when single-series points exceed N |
| `annotations` | `ChartAnnotation[]` | `undefined` | Horizontal threshold bands/lines (`axis: 'y'`) and vertical markers (`axis: 'x'`) |

Live demos: [React Bar & Line](https://d7ui.com/playground?doc=chart-bar-line) · [Angular Bar & Line](https://d7ui.com/angular/playground/chart-bar-line)
