# Area & Combo Charts

Gradient-filled **Area** plots, 100% normalized composition stacks, dual-axis Bar + Line **Combo** charts (`type="combo"`), and interactive draggable **Brush Navigator** zoom windows.

## 100% Stacked Area & Dual-Axis Combo

::: code-group

```tsx [React]
import { Chart } from '@design7/react';

<Chart
  type="area"
  curve="smooth"
  stacked
  stackMode="percent"
  title="Revenue Mix Share"
  categories={['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
  series={mixSeries}
/>

<Chart
  type="combo"
  curve="smooth"
  title="Revenue vs Margin %"
  categories={['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
  series={[
    { name: 'Gross Revenue ($K)', data: [94, 102, 112, 124, 138, 152], seriesType: 'bar', yAxis: 'left' },
    { name: 'Net Margin (%)', data: [44, 47, 48, 51, 53, 55], seriesType: 'line', yAxis: 'right' },
  ]}
  rightYAxisTitle="Margin %"
  valueFormatter={(v) => `$${v}K`}
  rightValueFormatter={(v) => `${v}%`}
  showNavigator
/>
```

```html [Angular]
<d7-chart
  type="area"
  curve="smooth"
  [stacked]="true"
  stackMode="percent"
  title="Revenue Mix Share"
  [categories]="months"
  [series]="revenueMixSeries"
/>

<d7-chart
  type="combo"
  curve="smooth"
  title="Revenue vs Margin %"
  [categories]="months"
  [series]="comboSeries"
  rightYAxisTitle="Margin %"
  [valueFormatter]="dollarKFormatter"
  [rightValueFormatter]="pctFormatter"
  [showNavigator]="true"
/>
```

:::

## Series & Navigator Options

| Option | Type | Description |
| --- | --- | --- |
| `series[].seriesType` | `'bar' \| 'line' \| 'area'` | Mixed geometry per series inside `type="combo"` |
| `series[].yAxis` | `'left' \| 'right'` | Binds series values to the primary left or secondary right Y-axis |
| `stackMode` | `'normal' \| 'percent'` | Normal value sums or 100% percentage contribution stacking |
| `showNavigator` | `boolean` | Renders mini overview sparkline, draggable window handles & `All` / `Last 50%` / `Last 25%` presets |

Live demos: [React Area & Combo](https://d7ui.com/playground?doc=chart-area-combo) · [Angular Area & Combo](https://d7ui.com/angular/playground/chart-area-combo)
