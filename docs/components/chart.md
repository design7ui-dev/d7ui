# Charts Overview

Zero-dependency **Canvas 2D & SVG** visualizations (46 charts: 43 chart types of `Chart`, plus sparkline, gauge and world map; `FinancialChart` adds stock tools) available for both **`@design7/react`** (`<Chart>`, `<FinancialChart>`) and **`@design7/angular`** (`<d7-chart>`, `<d7-financial-chart>`) with shared `@design7/core` math/scene engines and `@design7/themes` tokens (`--d7-chart-1..8`).

Every chart includes HiDPI Canvas 2D or crisp SVG mark rendering (`renderer: 'auto' | 'canvas' | 'svg'`), Time/Log/Ordinal axes, interactive zoom & pan, comparison crosshair (with optional cross-chart `syncId` synchronization), pin-on-click floating tooltip card, legend toggling, optional Data Table view (`CSV` / `SVG` / `PNG` downloads), draggable overview brush navigator with presets, and an accessible fallback `<table>` (`aria-describedby`).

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
| `type` | `ChartType` | `'bar'` | 43 chart types including Cartesian (`bar`, `line`, `area`, `combo`, `step-line`, `range-bar`, `range-area`, `baseline`, `scatter`, `bubble`, `waterfall`, `histogram`, `boxplot`, `heatmap`), Radial/Hierarchy/Flow (`pie`, `donut`, `radar`, `radar-area`, `radial-bar`, `radial-column`, `nightingale`, `funnel`, `cone-funnel`, `pyramid`, `treemap`, `sunburst`, `sankey`, `chord`), Financial (`candlestick`, `hollow-candlestick`, `ohlc`, `hlc`, `high-low`, `heikin-ashi`, `equi-volume`, `volume-profile`), and Analysis and Structure (`quadrant`, `org-chart`, `radial-tree`) |
| `renderer` | `'auto' \| 'canvas' \| 'svg'` | `'auto'` | Uses Canvas 2D above `canvasThreshold` points (default `2000`, `'canvas'` always draws on HiDPI `<canvas>`) |
| `canvasThreshold` | `number` | `2000` | Point threshold where `renderer="auto"` switches to Canvas 2D |
| `xAxisType` / `yAxisType` | `'category' \| 'linear' \| 'time' \| 'log'` | auto | Selects time, logarithmic, linear, or ordinal category scaling |
| `enableZoom` / `onZoomChange` | `boolean` / callback | `false` | Wheel/pinch/drag zoom & pan across axes |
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

## Reading charts from the keyboard

From suite 0.18.0 every chart with points can be read from the keyboard, with or without `onPointClick`: one `Tab` stop, arrow keys move between points and series, `Home` and `End` jump, and `Escape` closes. A ring and the value tip follow the point, and screen readers hear the same text.

## Bar value labels

With `showDataLabels`, `dataLabelPosition="outside"` puts each bar's value above the bar, so small values and zero show too. Stacked bars ignore it.

## Fixed axis limits

`yAxisMin`, `yAxisMax` and `yAxisInterval` set the value axis; marks outside the limits are cut off. The canvas renderer does not cut them.

In React Native a `combo` chart draws series with `yAxis: 'right'` on a second axis, each series can set `curve` and `fillOpacity`, and `drawings` adds price levels, trend lines, Fibonacci bands and boxes over line, bar, area and candlestick charts.
