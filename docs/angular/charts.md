# Angular Chart, FinancialChart, Sparkline & Gauge

`@design7/angular` ships the same **Canvas 2D & SVG** chart suite as `@design7/react`: `<d7-chart>` (all 43 chart types; with sparkline, gauge and world map that makes 46 charts), `<d7-financial-chart>`, `<d7-sparkline>` and `<d7-gauge>`. They are standalone components that use signal inputs, so you can bind signals or plain values. This page shows the Angular examples from the playground and lists every input and output.

```ts
import {
  D7ChartComponent,
  D7FinancialChartComponent,
  D7GaugeComponent,
  D7SparklineComponent,
} from '@design7/angular';
```

## Chart

### Chart type and period switcher

Bind `[type]` to a signal to switch between bar, line, area, pie and donut charts. Use a second signal to change the time period.

```ts
import { Component, computed, signal } from '@angular/core';
import { D7ButtonComponent, D7ButtonGroupComponent, D7ChartComponent, type ChartDatum, type ChartType } from '@design7/angular';

// Your data: one entry per month, oldest first.
const MONTHLY_ARR = [
  { month: 'Jan', arr: 410 },
  { month: 'Feb', arr: 432 },
  { month: 'Mar', arr: 455 },
  // …
];

@Component({
  standalone: true,
  imports: [D7ChartComponent, D7ButtonComponent, D7ButtonGroupComponent],
  template: `
    <d7-button-group aria-label="Chart type">
      @for (t of types; track t) {
        <d7-button size="sm" [variant]="type() === t ? 'primary' : 'outline'" (click)="type.set(t)">{{ t }}</d7-button>
      }
    </d7-button-group>
    <d7-chart
      [type]="type()"
      title="SaaS ARR ($K)"
      [data]="data()"
      curve="smooth"
      [valueFormatter]="dollarK"
      [showToolbar]="true"
      [interactive]="true"
      (pointClick)="selected.set($event.label + ': ' + $event.value)"
    />
  `,
})
export class ArrChartComponent {
  readonly types: ChartType[] = ['bar', 'line', 'area', 'pie', 'donut'];
  readonly type = signal<ChartType>('bar');
  readonly months = signal(12);
  readonly selected = signal('');
  readonly data = computed<ChartDatum[]>(() =>
    MONTHLY_ARR.slice(-this.months()).map((m) => ({ label: m.month, value: m.arr })),
  );
  readonly dollarK = (v: number) => `$${v}K`;
}
```

### Several series compared

Use `[series]` with `[categories]` to compare several series. `type="combo"` mixes bars and lines, `[stacked]` stacks bars or areas, `stackMode="percent"` shows each series as a share of 100%, and a series with `yAxis: 'right'` uses the right axis.

```html
<d7-chart
  type="combo"
  title="H2 Financial Performance"
  [categories]="['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']"
  [series]="[
    { name: 'Revenue', data: [420, 450, 480, 520, 560, 610] },
    { name: 'Costs', data: [310, 320, 330, 350, 360, 380] },
    { name: 'Margin %', data: [26, 29, 31, 33, 36, 38], seriesType: 'line', yAxis: 'right' }
  ]"
  curve="smooth"
  rightYAxisTitle="Margin %"
  [rightValueFormatter]="pct"
  [valueFormatter]="dollarK"
  [showToolbar]="true"
  [interactive]="true"
/>
```

### Charts side by side

Place charts in cards inside a `<d7-layout-grid>` to build analytics panels.

```html
<d7-layout-grid [columns]="2" minChildWidth="360px" [gap]="3">
  <d7-card padding="md">
    <d7-chart type="donut" title="Acquisition Channels" [height]="220" [data]="channels" [interactive]="true" />
  </d7-card>
  <d7-card padding="md">
    <d7-chart type="bar" title="Revenue by Plan" [height]="220" [data]="plans" [showDataLabels]="true" />
  </d7-card>
</d7-layout-grid>
```

The [chart guides](/components/charts/bar-line) have more examples for each chart type. Every example there has an Angular tab.

### Chart inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `ChartType` | required | Any of 43 chart types (`bar`, `line`, `area`, `step-line`, `range-bar`, `range-area`, `baseline`, `pie`, `donut`, `scatter`, `radar`, `radar-area`, `radial-bar`, `radial-column`, `nightingale`, `waterfall`, `combo`, `funnel`, `cone-funnel`, `pyramid`, `heatmap`, `bubble`, `candlestick`, `hollow-candlestick`, `ohlc`, `hlc`, `high-low`, `heikin-ashi`, `histogram`, `boxplot`, `treemap`, `sunburst`, `sankey`, `chord`, `spike-ring`, `petal`, `radial-tree`, `edge-bundle`, `variable-sunburst`, `equi-volume`, `volume-profile`, `quadrant`, `org-chart`) |
| `renderer` | `'auto' \| 'canvas' \| 'svg'` | `'auto'` | Renders via HiDPI Canvas 2D or SVG (`'auto'` switches above `canvasThreshold` points) |
| `canvasThreshold` | `number` | `2000` | Threshold point count for automatic Canvas 2D promotion |
| `xAxisType` / `yAxisType` | `'category' \| 'linear' \| 'time' \| 'log'` | auto | Explicit axis scaling |
| `enableZoom` | `boolean` | `false` | Wheel/drag zoom & pan (emits `(zoomChange)`) |
| `rangeData` / `sunburstData` / `sankeyData` / `chordData` | typed structures | `undefined` | Specialized payloads for range, hierarchy, and flow charts |
| `bollingerPeriod` / `bollingerStdDev` / `showVwap` | `number` / `boolean` | `undefined` | Additional financial overlays on OHLC charts |
| `data` | `readonly ChartDatum[]` | `[]` | Single-series points: `label`, `value`, optional `x` and `size` |
| `series` | `readonly ChartSeries[] \| undefined` | `undefined` | Several series, each with optional `seriesType`, `yAxis` and `curve` |
| `categories` | `readonly string[] \| undefined` | `undefined` | Category axis labels for `series` |
| `title` / `subtitle` | `string \| undefined` | `undefined` | Header title and subtitle |
| `summary` | `string \| undefined` | `undefined` | Summary line shown above the plot |
| `width` / `height` | `number` | `480` / `240` | SVG viewBox size in pixels (the chart scales to its container) |
| `showGrid` | `boolean` | `true` | Axis gridlines |
| `showLegend` | `boolean \| undefined` | auto | Interactive series legend (shown automatically for several series) |
| `stacked` | `boolean` | `false` | Stacks bars and areas |
| `stackMode` | `'normal' \| 'percent'` | `'normal'` | `'percent'` scales each stack to 100% |
| `curve` | `'linear' \| 'smooth' \| 'step'` | `'linear'` | Line interpolation; `'smooth'` is a monotone spline |
| `showDataLabels` | `boolean` | `false` | Value labels on bars and points |
| `interactive` | `boolean` | `false` | Hover crosshair, click to pin the tooltip, and `(pointClick)` |
| `referenceLines` | `readonly ChartReferenceLine[] \| undefined` | `undefined` | Horizontal reference lines |
| `annotations` | `readonly ChartAnnotation[] \| undefined` | `undefined` | Threshold bands and vertical markers |
| `valueFormatter` / `rightValueFormatter` | `((value: number) => string) \| undefined` | `undefined` | Formatters for the left and right axes, tooltips and the data table |
| `xAxisTitle` / `yAxisTitle` / `rightYAxisTitle` | `string \| undefined` | `undefined` | Axis titles |
| `showToolbar` | `boolean` | `false` | "Chart options" menu |
| `allowTableToggle` / `allowExport` | `boolean` | `true` / `true` | Toolbar items: view as a data table; download CSV, SVG or PNG |
| `showNavigator` | `boolean` | `false` | Overview brush with range presets |
| `downsampleThreshold` | `number \| undefined` | `undefined` | Downsamples long line series (LTTB) above this many points |
| `heatmapRows` / `heatmapCols` / `heatmapData` | `readonly string[]` / `readonly ChartHeatmapCell[]` | `[]` | Heatmap axes and cells |
| `ohlcData` | `readonly ChartOhlcDatum[] \| undefined` | `undefined` | Candlestick and OHLC data |
| `smaPeriod` / `emaPeriod` | `number \| undefined` | `undefined` | Moving-average overlays for financial charts |
| `showVolume` | `boolean \| undefined` | `undefined` | Volume pane under financial charts |
| `rawValues` / `binCount` | `readonly number[]` / `number` | `undefined` | Histogram samples and number of bins |
| `boxPlotData` | `readonly ChartBoxPlotDatum[] \| undefined` | `undefined` | Box plot quartiles |
| `syncId` | `string \| undefined` | `undefined` | Charts with the same id share the hover crosshair |
| `className` | `string \| undefined` | `undefined` | Extra CSS class |
| `aria-label` | `string \| undefined` | title | Accessible name |

### Chart outputs

| Output | Payload | Description |
| --- | --- | --- |
| `pointClick` | `ChartPointEvent` (`seriesName`, `label`, `value`, `index`) | A bar, point or slice was clicked or activated with the keyboard (needs `[interactive]="true"`) |

Keyboard: with an interactive chart focused, the arrow keys move between points and Enter activates the current point. Every chart also has a hidden data table for screen readers.

## Sparkline

### KPI cards

```html
<d7-layout-grid [columns]="3" minChildWidth="220px" [gap]="3">
  @for (kpi of kpis; track kpi.label) {
    <d7-card padding="md">
      <d7-stack [gap]="1">
        <span class="d7-text-muted">{{ kpi.label }}</span>
        <strong>{{ kpi.value }}</strong>
        <d7-sparkline
          [values]="kpi.trend"
          variant="area"
          curve="smooth"
          [showMinMax]="true"
          [width]="220"
          [height]="44"
          [aria-label]="kpi.label + ' trend'"
        />
      </d7-stack>
    </d7-card>
  }
</d7-layout-grid>
```

### Trends inside a table

Give each sparkline its own `aria-label` so screen readers can tell them apart.

```html
<table>
  <thead><tr><th>Ticker</th><th>Price</th><th>30 days</th><th>Win/loss</th></tr></thead>
  <tbody>
    @for (row of watchlist; track row.ticker) {
      <tr>
        <td>{{ row.ticker }}</td>
        <td>{{ row.price }}</td>
        <td><d7-sparkline [values]="row.prices" [referenceValue]="row.open" [aria-label]="row.ticker + ' price, 30 days'" /></td>
        <td><d7-sparkline [values]="row.dailyMoves" variant="winloss" [aria-label]="row.ticker + ' up and down days'" /></td>
      </tr>
    }
  </tbody>
</table>
```

### Sparkline inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `values` | `readonly number[]` | `[]` | Samples in order |
| `variant` | `'line' \| 'area' \| 'bar' \| 'winloss'` | `'line'` | Chart style; `'winloss'` draws up and down bars by sign |
| `curve` | `'linear' \| 'smooth'` | `'linear'` | Line interpolation for `line` and `area` |
| `width` / `height` | `number` | `140` / `36` | Size in pixels |
| `color` | `string` | `'var(--d7-color-accent)'` | Stroke or bar colour (any CSS colour or `--d7-*` token) |
| `strokeWidth` | `number` | `2` | Line width in pixels |
| `showEndpoint` | `boolean` | `true` | Marks the latest value |
| `showMinMax` | `boolean` | `false` | Marks the lowest and highest values |
| `showCrosshair` | `boolean` | `true` | Hover line showing the value under the pointer |
| `referenceValue` | `number \| undefined` | `undefined` | Dashed reference line (for example an opening price or a target) |
| `className` | `string \| undefined` | `undefined` | Extra CSS class |
| `aria-label` | `string \| undefined` | `'Sparkline'` | Accessible name; set a different one on each sparkline |

The sparkline has no outputs.

## Gauge

### Live reading with thresholds

```ts
import { Component, signal } from '@angular/core';
import { D7GaugeComponent, D7SliderComponent, type SliderValue } from '@design7/angular';

@Component({
  standalone: true,
  imports: [D7GaugeComponent, D7SliderComponent],
  template: `
    <d7-gauge [value]="load()" label="CPU Cluster Load" [thresholds]="{ warning: 75, danger: 90 }" [showScaleLabels]="true" />
    <d7-slider label="Simulated load" [min]="0" [max]="100" [value]="load()" (valueChange)="setLoad($event)" />
  `,
})
export class ClusterLoadComponent {
  readonly load = signal(62);
  setLoad(v: SliderValue) {
    if (typeof v === 'number') this.load.set(v);
  }
}
```

### Bullet, linear and full-circle gauges

```html
<d7-gauge
  variant="bullet"
  [value]="78"
  [target]="90"
  label="API Availability"
  [segments]="[
    { to: 60, color: 'var(--d7-color-danger)' },
    { to: 85, color: 'var(--d7-color-warning)' },
    { to: 100, color: 'var(--d7-color-success)' }
  ]"
/>
<d7-gauge variant="linear" [value]="342" [max]="500" unit=" GB" label="Storage used" />
<d7-gauge [value]="0.87" [max]="1" [fullCircle]="true" label="Uptime" [formatValue]="asPercent" />
```

### Gauge inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | required | Current reading |
| `min` / `max` | `number` | `0` / `100` | Scale bounds |
| `variant` | `'radial' \| 'bullet' \| 'linear'` | `'radial'` | Arc dial, bullet bar with target, or plain bar |
| `target` | `number \| undefined` | `undefined` | Target marker |
| `showScaleLabels` | `boolean` | `false` | Minimum, middle and maximum labels |
| `label` / `subtitle` | `string \| undefined` | `undefined` | Heading and caption |
| `unit` | `string` | `'%'` | Suffix after the value |
| `color` | `string \| undefined` | `undefined` | Fixed bar colour (overrides thresholds) |
| `thresholds` | `GaugeThresholds \| undefined` | `undefined` | `{ warning, danger }` values that change the colour |
| `formatValue` | `((value: number, pct: number) => string) \| undefined` | `undefined` | Custom reading text |
| `size` | `number` | `150` | Diameter (radial) or width in pixels |
| `segments` | `readonly GaugeSegment[] \| undefined` | `undefined` | Coloured ranges on the track (`{ to, color }`) |
| `fullCircle` | `boolean` | `false` | 360-degree dial |
| `className` | `string \| undefined` | `undefined` | Extra CSS class |
| `aria-label` | `string \| undefined` | label | Accessible name |
| `knob` | `boolean \| undefined` | `undefined` | Round knob at the end of the arc |
| `pointer` | `'none' \| 'line' \| 'taper' \| 'arrow' \| undefined` | `undefined` | Needle on a hub, or a small arrow inside the arc |
| `ticks` / `tickCount` | `'none' \| 'lines' \| 'dots'` / `number` | `undefined` / `21` | Tick marks inside the arc |
| `scaleNumbers` | `readonly number[] \| boolean \| 'bands'` | `undefined` | Numbers around the arc |
| `gradient` | `boolean \| readonly string[]` | `undefined` | Colour the arc smoothly along its length |
| `fillStyle` | `'arc' \| 'bars' \| 'blocks'` | `'arc'` | Solid arc, thin radial bars or rounded blocks |
| `segmentGap` | `number` | `undefined` | Gap in degrees between segments |
| `delta` / `stateLabel` / `callout` | `number` / `string` / `string` | `undefined` | Change above the value, word under it, and a leader-line note |
| `trackWidth` | `number` | `10` | Arc thickness |

Setting any of the dial-style inputs (`knob` to `trackWidth`) switches the half-circle gauge to the styled dial. It does not apply to `fullCircle`.

The gauge has `role="meter"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`. It has no outputs.

### Additional chart inputs

These match the React `Chart` props of the same name.

| Input | Applies to | Description |
| --- | --- | --- |
| `peakLabels` | line, area | Mark this many highest peaks per series with a leader line, dot and label |
| `lastValueTag` | line, area, financial | Tag at the last value with a dashed guide across the plot |
| `yAxisPosition` | cartesian | `'left'` (default) or `'right'` for the value-axis labels |
| `polarGlow` | nightingale, radial-column | Fade each sector from a soft centre and add a glow |
| `radarBands` / `radarShape` | radar | Alternating ring bands; `'polygon'` or `'circle'` rings |
| `categoryIcons` | radar | Icon per axis (SVG path on a 24-unit grid, or a short symbol) |
| `barShape` / `barTrack` / `mirrored` | bar | Pill-shaped bars, a background track behind each bar, and up/down bars around a centre line |
| `sankeyColumnLabels` / `sankeyGradient` | sankey | Column headings and source-to-target gradient links |

Data points also accept an `icon` (an SVG path or short symbol) shown in the legend, on radial-bar ring labels and in petal charts. Pie and donut charts show percent labels when `showDataLabels` is on.
