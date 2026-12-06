---
layout: home

hero:
  name: Design7 UI
  text: Zero-Dependency React Data Grid & UI Suite
  tagline: Strict TypeScript, WCAG 2.2 AA accessible components, plain CSS variable themes, and pure TypeScript Excel export.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: Data Grid Docs
      link: /grid/overview
    - theme: alt
      text: Components
      link: /components/foundation

features:
  - title: Enterprise Data Grid
    details: Sorting, menu & set filters, grouping, aggregates, frozen columns, inline editing, range fill, virtualization, and CSV/XLSX export.
  - title: Zero Runtime Dependencies
    details: All four @design7/* packages ship minified ESM/CJS builds with zero third-party runtime dependencies (React 18+ peer dependency for @design7/react).
  - title: Light & Dark CSS Themes
    details: Plain CSS custom properties via @design7/themes (light.css, dark.css, base.css) with zero runtime CSS-in-JS overhead.
  - title: Accessible by Default
    details: WAI-ARIA roles, keyboard navigation, focus management in modals/sheets, and WCAG 2.2 AA contrast tokens across Light and Dark themes.
---

## Quick Install (`v0.2.0`)

```sh
pnpm add @design7/react @design7/core @design7/themes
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
