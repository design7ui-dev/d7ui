# Pie, Donut, Funnel & Treemap

Part-to-whole and pipeline visualizations featuring pop-out **Pie** slices, KPI-centered **Donut** rings, stage conversion **Funnel** trapezoids, and squarified hierarchical **Treemap** tiles.

## Example Usage

::: code-group

```tsx [React]
import { Chart } from '@design7/react';

<Chart type="donut" title="Acquisition Channels" data={channelData} />
<Chart type="pie" title="Regional Revenue Mix" data={regionData} valueFormatter={(v) => `${v}%`} />
<Chart type="funnel" title="Conversion Funnel" data={funnelData} />
<Chart type="treemap" title="Cloud Spend Breakdown" data={treemapData} valueFormatter={(v) => `$${v}K`} />
```

```html [Angular]
<d7-chart type="donut" title="Acquisition Channels" [data]="channelData" [interactive]="true" />
<d7-chart type="pie" title="Regional Revenue Mix" [data]="regionData" [valueFormatter]="pctFormatter" />
<d7-chart type="funnel" title="Conversion Funnel" [data]="funnelData" [interactive]="true" />
<d7-chart type="treemap" title="Cloud Spend Breakdown" [data]="treemapData" [valueFormatter]="dollarKFormatter" />
```

:::

## Behavior & Layout Notes

- **`donut`**: Displays formatted dataset total in the center cutout and pops hovered segments outward smoothly.
- **`funnel`**: Uses `@design7/core` `computeFunnelStages` to draw continuous tapered trapezoids with overall & step conversion percentages and width-aware inline labels. Its data table lists **% of first stage** and **Step conversion** columns, matching the chart labels and hover tooltip.
- **`treemap`**: Computes balanced aspect-ratio tiles via `@design7/core` `computeTreemapLayout` and displays area share percentages on hover and inside fitting tiles.

Live demos: [React Pie & Funnel](https://d7ui.com/playground?doc=chart-funnel-pie) · [Angular Pie & Funnel](https://d7ui.com/angular/playground/chart-funnel-pie)
