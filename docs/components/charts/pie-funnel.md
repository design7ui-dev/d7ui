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
- **`funnel` / `cone-funnel` / `pyramid`**: Draws continuous tapered trapezoids, 3D-tapered cone funnels, and hierarchical pyramid tiers using `@design7/core` `computeFunnelStages`, showing overall & step conversion percentages in tooltips and the data table.
- **`treemap` / `sunburst`**: `treemap` computes balanced aspect-ratio tiles via `computeTreemapLayout`; `sunburst` renders concentric ring hierarchy nodes from `sunburstData`.

Live demos: [React Pie & Funnel](https://d7ui.com/playground?doc=chart-funnel-pie) · [Angular Pie & Funnel](https://d7ui.com/angular/playground/chart-funnel-pie)
