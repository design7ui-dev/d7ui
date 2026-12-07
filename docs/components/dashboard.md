# DashboardLayout

A responsive 12-column grid of titled panels. Panels hold any content (`Grid`, `Chart`, `Gauge`, KPI cards).

```tsx
import { DashboardLayout, Chart, Gauge } from '@design7/react';

<DashboardLayout
  aria-label="Sales overview"
  columns={12}
  panels={[
    { id: 'rev', title: 'Revenue', colSpan: 8, content: <Chart type="area" data={revenue} /> },
    { id: 'sla', title: 'SLA', colSpan: 4, content: <Gauge value={97} /> },
  ]}
/>
```

| Prop | Type | Description |
| --- | --- | --- |
| `panels` | `DashboardPanel[]` | Required. `id`, `content`, optional `title`, `subtitle`, `headerExtra`, `colSpan`, `rowSpan` |
| `columns` | `number` | Grid columns (default 12) |
| `gap` | `number \| string` | Space between panels |

Panels stack to a single column on narrow screens. Focus moves through panels and their controls in reading order with `Tab`.
