# Chart

Dependency-free SVG charts: `bar` (grouped or stacked), `line`, `area`, `pie`, `donut`, `scatter`, `radar` and `waterfall`. Every chart ships a hidden data table (`aria-describedby`) so screen readers can read the values. `Sparkline` and `Gauge` are companion components for small trends and single readings.

```tsx
import { Chart } from '@design7/react';

<Chart
  type="bar"
  title="Revenue by quarter"
  categories={['Q1', 'Q2', 'Q3', 'Q4']}
  series={[{ name: '2026', data: [168, 228, 308, 414] }]}
  valueFormatter={v => `$${v}K`}
  onPointClick={e => select(e)}
/>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `type` | `ChartType` | Required: `'bar' \| 'line' \| 'area' \| 'pie' \| 'donut' \| 'scatter' \| 'radar' \| 'waterfall'` |
| `data` | `ChartDatum[]` | Single series (`label`, `value`); used by pie and donut |
| `series` / `categories` | `ChartSeries[]` / `string[]` | Multi-series data |
| `title`, `width`, `height` | | Heading and size |
| `showGrid`, `showLegend`, `showDataLabels`, `stacked` | `boolean` | Presentation |
| `referenceLines` | `{ value, label?, color?, dashed? }[]` | Target lines |
| `valueFormatter` | `(value) => string` | Axis, label and tooltip text |
| `xAxisTitle` / `yAxisTitle` | `string` | Axis titles |
| `onPointClick` | `(event) => void` | Makes points focusable and clickable |

## Keyboard

With `onPointClick` set: `Tab` onto the chart, arrow keys move between points, `Home` / `End` jump to the first / last point, `Enter` or `Space` activates the point.
