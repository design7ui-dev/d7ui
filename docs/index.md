---
layout: home

hero:
  name: Design7 UI
  text: Multi-Framework Enterprise DataGrid & UI Suite
  tagline: Zero-dependency React and Angular components built over a strict TypeScript core with 46 charts (43 chart types, plus sparkline, gauge and world map) drawn with Canvas 2D and SVG, WCAG 2.2 AA accessibility, Light/Dark CSS tokens, and OpenXML Excel export.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: React Playground
      link: https://d7ui.com/playground
    - theme: alt
      text: Angular Playground
      link: https://d7ui.com/angular/playground
    - theme: alt
      text: Charts Guide
      link: /components/chart

features:
  - title: Enterprise Data Grid
    details: Sorting, menu & set filters, grouping, aggregates, frozen columns, inline editing, range clipboard/fill, server-side blocks, 100k+ virtualization, and CSV/XLSX export.
  - title: 43 Chart Types, Canvas 2D & SVG
    details: Smooth/step curves, stacked & dual-axis combo, funnel, heatmap, bubble, candlestick & OHLC with Volume/SMA/EMA, histogram, box plot, treemap, Sparkline, and radial/bullet Gauge.
  - title: React & Angular Parity
    details: Shared headless @design7/core engine and @design7/themes Light & Dark tokens across @design7/react and standalone signal-driven @design7/angular.
  - title: Accessible by Default
    details: WAI-ARIA roles, keyboard navigation across grids, charts, and rich apps (Scheduler, Kanban, Gantt, MarkdownViewer), and WCAG 2.2 AA contrast tokens.
---

## Quick Install

::: code-group

```sh [React]
pnpm add @design7/react @design7/core @design7/themes
```

```sh [Angular]
pnpm add @design7/angular @design7/core @design7/themes
```

:::

Optional packages:

```sh
pnpm add @design7/excel-export   # Styled .xlsx workbook export
pnpm add @design7/tokens         # Typed Light/Dark token objects for JS/TS
```

## DataGrid Quick Example

::: code-group

```tsx [React]
import '@design7/themes/light.css';
import { Grid } from '@design7/react';
import type { ColumnDef } from '@design7/core';

interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
}

const columns: ColumnDef<Employee>[] = [
  { field: 'id', header: 'ID', type: 'number', width: 70, frozen: 'left' },
  { field: 'name', header: 'Name', type: 'text', editable: true },
  { field: 'department', header: 'Department', type: 'text', filterType: 'set' },
  { field: 'salary', header: 'Salary', type: 'number', aggregate: 'avg' },
];

export function App({ data }: { data: Employee[] }) {
  return (
    <Grid
      data={data}
      columns={columns}
      rowKey={(row) => String(row.id)}
      showCheckbox
      showFilterRow
      showGroupPanel
      showColumnChooser
      showExport
      showFooter
      editMode="cell"
      aria-label="Employees"
    />
  );
}
```

```ts [Angular]
import { Component } from '@angular/core';
import { D7GridComponent } from '@design7/angular';
import type { ColumnDef } from '@design7/core';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [D7GridComponent],
  template: `
    <d7-grid
      [data]="data"
      [columns]="columns"
      [rowKey]="rowKey"
      [showCheckbox]="true"
      [showFilterRow]="true"
      [showGroupPanel]="true"
      [showExport]="true"
      aria-label="Employees"
    />
  `,
})
export class EmployeesComponent {
  rowKey = (r: { id: number }) => String(r.id);
  columns: ColumnDef<{ id: number; name: string; department: string; salary: number }>[] = [
    { field: 'id', header: 'ID', type: 'number', width: 70, frozen: 'left' },
    { field: 'name', header: 'Name', type: 'text', editable: true },
    { field: 'department', header: 'Department', type: 'text', filterType: 'set' },
    { field: 'salary', header: 'Salary', type: 'number', aggregate: 'avg' },
  ];
  data = [];
}
```

:::
