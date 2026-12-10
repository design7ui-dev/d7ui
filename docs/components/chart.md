# Charts Overview

Zero-dependency SVG visualizations available for both **`@design7/react`** (`<Chart>`) and **`@design7/angular`** (`<d7-chart>`) with shared `@design7/core` math engines and `@design7/themes` tokens (`--d7-chart-1..8`).

Every chart includes an interactive comparison crosshair (with optional cross-chart `syncId` synchronization), pin-on-click floating tooltip card, legend toggling, optional Data Table view (`CSV` / `SVG` / `PNG` downloads), draggable overview brush navigator with presets, and an accessible fallback `<table>` (`aria-describedby`).

## Dedicated Chart Guides

- **[Bar & Line](/components/charts/bar-line)** — Single, grouped & stacked bars, smooth spline & step line curves, annotations, and high-density LTTB downsampling.
- **[Area & Combo](/components/charts/area-combo)** — Gradient area fills, 100% normalized stacking, dual-axis Bar + Line combo charts, and interactive brush range zoom.
- **[Pie & Funnel](/components/charts/pie-funnel)** — Pop-out pie wedges, donut KPI centers, conversion stage funnels, and squarified hierarchical treemaps.
- **[Candlestick & OHLC](/components/charts/financial)** — Bull/bear candlesticks, OHLC price ticks, volume sub-panes, and trailing SMA/EMA overlays.
- **[Heatmap & Stats](/components/charts/analytics)** — Matrix heatmaps, bubble scatter plots, binned histograms, 5-number box plots, and synchronized crosshair telemetry.
- **[Radar & Waterfall](/components/charts/radar-waterfall)** — Multi-axis radar profiles, waterfall variance bridges, and standalone scatter plots.
- **[Sparkline & Gauge](/components/charts/sparkline-gauge)** — Inline KPI micro-charts and accessible `role="meter"` gauges (`radial`, `bullet`, `linear`).

## Quick Workbench Example

::: code-group

```tsx [React]
import { Chart } from '@design7/react';

<Chart
  type="combo"
  title="Revenue & Margin"
  subtitle="Smooth splines, dual Y-axes & toolbar"
  curve="smooth"
  categories={['Q1', 'Q2', 'Q3', 'Q4']}
  series={[
    { name: 'Revenue ($K)', data: [168, 228, 308, 414], seriesType: 'bar', yAxis: 'left' },
    { name: 'Margin (%)', data: [42, 46, 51, 55], seriesType: 'line', yAxis: 'right' },
  ]}
  rightYAxisTitle="Margin %"
  valueFormatter={(v) => `$${v}K`}
  rightValueFormatter={(v) => `${v}%`}
  showToolbar
  onPointClick={(e) => select(e)}
/>;
```

```html [Angular]
<d7-chart
  type="combo"
  title="Revenue & Margin"
  subtitle="Smooth splines, dual Y-axes & toolbar"
  curve="smooth"
  [categories]="['Q1', 'Q2', 'Q3', 'Q4']"
  [series]="comboSeries"
  rightYAxisTitle="Margin %"
  [valueFormatter]="dollarKFormatter"
  [rightValueFormatter]="pctFormatter"
  [showToolbar]="true"
  [interactive]="true"
  (pointClick)="select($event)"
/>
```

:::

## Shared Chart Props

| Prop / Input | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `ChartType` | `'bar'` | Required in Angular (`'bar' \| 'line' \| 'area' \| 'pie' \| 'donut' \| 'scatter' \| 'radar' \| 'waterfall' \| 'combo' \| 'funnel' \| 'heatmap' \| 'bubble' \| 'candlestick' \| 'ohlc' \| 'histogram' \| 'boxplot' \| 'treemap'`) |
| `data` | `ChartDatum[]` | `[]` | Single series (`label`, `value`, plus optional `x`, `size`) |
| `series` / `categories` | `ChartSeries[]` / `string[]` | `undefined` | Multi-series data with optional `seriesType`, `yAxis`, and `curve` |
| `title`, `subtitle`, `summary` | `string` | `undefined` | Header title, subtitle, and KPI summary bar |
| `curve` / `stackMode` | `'linear' \| 'smooth' \| 'step'` / `'normal' \| 'percent'` | `'linear'` / `'normal'` | Monotone cubic spline smoothing, step lines, and 100% normalized stacking |
| `showGrid`, `showLegend`, `showDataLabels`, `stacked` | `boolean` | `true` / auto / `false` | Gridlines, legend visibility, data labels, and stacking |
| `showToolbar`, `allowTableToggle`, `allowExport` | `boolean` | `false` / `true` | A single "Chart options" menu with View data table and CSV, SVG & PNG downloads |
| `showNavigator`, `downsampleThreshold`, `syncId` | `boolean` / `number` / `string` | `undefined` | Draggable overview brush drawn as a miniature of the data (first and last labels shown), inline range presets (All, Last 50%, Last 25%) with the selected range, LTTB downsampling, and synced crosshair channel |
| `referenceLines` / `annotations` | array | `undefined` | Horizontal threshold bands, reference lines, and vertical milestones |
| `valueFormatter` / `rightValueFormatter` | `(value: number) => string` | `String` | Left and right Y-axis, tooltip, and table formatters |
| `xAxisTitle` / `yAxisTitle` / `rightYAxisTitle` | `string` | `undefined` | Primary and secondary axis titles |
| `onPointClick` / `(pointClick)` | callback / output | `—` | Point activation handler & pins tooltip on click |

## Keyboard

With `onPointClick` (or `interactive`) enabled: `Tab` focuses chart points, arrow keys navigate between points, `Home` / `End` jump to the first / last point, `Enter` or `Space` activates the focused point, and `Escape` clears a pinned tooltip.

Live demos: [React Charts Overview](https://d7ui.com/playground?doc=chart) · [Angular Charts Overview](https://d7ui.com/angular/playground/chart)
