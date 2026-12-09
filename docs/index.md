---
layout: home

hero:
  name: Design7 UI
  text: Zero-Dependency React Data Grid & UI Suite
  tagline: Strict TypeScript, WCAG 2.2 AA accessible components, plain CSS variable themes, typed design tokens, and pure TypeScript Excel export.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: Live Playground
      link: https://d7ui.com
    - theme: alt
      text: Data Grid Docs
      link: /grid/overview
    - theme: alt
      text: Components
      link: /components/foundation

features:
  - title: Enterprise Data Grid
    details: Sorting, menu & set filters, grouping, aggregates, frozen columns, inline editing, range clipboard/fill, server-side blocks, virtualization, and CSV/XLSX export.
  - title: Zero Runtime Dependencies
    details: All five @design7/* packages ship minified tree-shakeable ESM builds with zero third-party runtime dependencies (React 18+ peer dependency for @design7/react).
  - title: Light & Dark CSS Themes + Tokens
    details: Plain CSS custom properties via @design7/themes (light.css, dark.css, base.css) compiled from typed @design7/tokens with zero CSS-in-JS runtime overhead.
  - title: Accessible by Default
    details: WAI-ARIA roles, keyboard navigation across grids and rich components, focus management in modals/sheets, and WCAG 2.2 AA contrast tokens across Light and Dark themes.
---

## Quick Install

```sh
pnpm add @design7/react @design7/core @design7/themes
```

Optional packages:

```sh
pnpm add @design7/excel-export   # Styled .xlsx workbook export
pnpm add @design7/tokens         # Typed Light/Dark token objects for JS/TS (0.4.0)
```

```tsx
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
