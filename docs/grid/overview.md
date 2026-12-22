# Data Grid & `ColumnDef<T>`

The `<Grid>` component in `@design7/react` is powered by `@design7/core` and supports both **uncontrolled** state (default) and **controlled** state (`state` + `onStateChange` or `useGrid`).

## Basic Usage

```tsx
import '@design7/themes/light.css';
import { Grid } from '@design7/react';
import type { ColumnDef } from '@design7/core';

interface Order {
  id: number;
  customer: string;
  total: number;
  paid: boolean;
  createdAt: string;
}

const columns: ColumnDef<Order>[] = [
  { field: 'id', header: 'Order #', type: 'number', width: 90, frozen: 'left' },
  { field: 'customer', header: 'Customer', type: 'text', editable: true },
  { field: 'total', header: 'Total', type: 'number', align: 'right', aggregate: 'sum' },
  { field: 'paid', header: 'Paid', type: 'boolean', filterType: 'set', editable: true },
  { field: 'createdAt', header: 'Date', type: 'date' },
];

export function OrdersGrid({ orders }: { orders: Order[] }) {
  return (
    <Grid
      data={orders}
      columns={columns}
      rowKey={(row) => String(row.id)}
      showCheckbox
      showFilterRow
      showSearch
      showFooter
      aria-label="Orders"
    />
  );
}
```

## `GridProps<T>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `T[]` | **required** | Source data array |
| `columns` | `ColumnDef<T>[]` | **required** | Column definitions |
| `rowKey` | `(row: T, index: number) => string` | row index | Stable unique string key per row |
| `state` | `GridState` | — | Controlled grid state |
| `onStateChange` | `(next: GridState) => void` | — | Controlled state change callback |
| `showCheckbox` | `boolean` | `false` | Show row selection checkbox column |
| `showPager` | `boolean` | `true` (`false` when `virtualizeRows`) | Show pagination bar |
| `showFilterRow` | `boolean` | `false` | Show inline filter inputs below column headers |
| `showFilterMenu` | `boolean` | `true` | Show per-column filter menu button in header |
| `showGroupPanel` | `boolean` | `false` | Show drag-to-group bar above the grid |
| `showColumnChooser` | `boolean` | `false` | Show column visibility chooser in toolbar |
| `showSearch` | `boolean` | `false` | Show global search input above the grid |
| `showExport` | `boolean` | `false` | Show CSV export buttons in toolbar |
| `showFooter` | `boolean` | `true` if any column has `aggregate` | Show grand total aggregate footer row |
| `editMode` | `'none' \| 'cell' \| 'row'` | `'none'` | Inline editing mode |
| `onRowSave` | `(updatedRow: T, key: string, originalRow: T) => void \| Promise<void>` | — | Called when an edited cell or row passes validation |
| `detailTemplate` | `(row: T) => ReactNode` | — | Render expandable master-detail panel per row |
| `onDetailExpand` | `(row: T, key: string, expanded: boolean) => void \| Promise<void>` | — | Called when a detail row is expanded or collapsed |
| `virtualizeRows` | `boolean` | `false` | Enable row virtualization for large datasets |
| `virtualizeColumns` | `boolean` | `false` | Enable horizontal column virtualization |
| `rowHeight` | `number` | `38` | Fixed row height (px) when `virtualizeRows` is `true` |
| `overscan` | `number` | `6` | Extra rows rendered above and below viewport |
| `colOverscan` | `number` | `2` | Extra columns rendered left and right of viewport |
| `height` | `number \| string` | — | Scroll viewport height (recommended with virtualization/sticky headers) |
| `exportFileName` | `string` | `'design7-grid-export.csv'` | Default CSV download filename |
| `exportGrouped` | `boolean` | `false` | Keep the grouping in the CSV: a line per group with its label, count and aggregates, then its rows (collapsed groups are exported in full) |
| `onExportCsv` | `(csv: string, scope: 'view' \| 'all') => void` | — | Override default CSV browser download |
| `columnGroups` | `Array<{ key: string; header: string }>` | — | Multi-column spanned group headers matching `ColumnDef.group` |
| `showRowDrag` | `boolean` | `false` | Show drag handle column for row reordering |
| `onRowReorder` | `(from: number, to: number) => void` | — | Called on row drag-and-drop or keyboard reorder |
| `pinnedTopRows` / `pinnedBottomRows` | `T[]` | — | Rows kept at the top or bottom edge, independent of paging and sorting |
| `onRangeFill` | `(startRowIndex, endRowIndex, fields, values) => void` | — | Called when dragging the cell range fill handle |
| `contextMenuItems` | `ContextMenuItem[]` | — | Right-click context menu items for rows |
| `onContextMenuAction` | `(row: T, rowIndex: number, itemKey: string) => void` | — | Called when a row context menu item is clicked |
| `className` | `string` | — | Additional root CSS class |
| `aria-label` / `aria-labelledby` | `string` | — | Accessible name for the grid |

## `ColumnDef<T>`

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| `field` | `keyof T & string` | **required** | Property key in each data row |
| `header` | `string` | `field` | Header text |
| `type` | `'text' \| 'number' \| 'date' \| 'boolean'` | `'text'` | Hint for sorting, filter operators, and editors |
| `width` | `number` | `150` | Initial pixel width |
| `minWidth` / `maxWidth` | `number` | — | Resize bounds |
| `align` | `'left' \| 'center' \| 'right'` | — | Horizontal cell text alignment |
| `visible` | `boolean` | `true` | Initial visibility |
| `frozen` | `'left' \| 'right'` | — | Pin column while scrolling horizontally |
| `sortable` | `boolean` | `true` | Allow column sorting |
| `filterable` | `boolean` | `true` | Allow column filtering |
| `filterType` | `'menu' \| 'set'` | `'menu'` | `'menu'` shows operator + value; `'set'` shows value checklist |
| `resizable` | `boolean` | `true` | Allow drag resizing |
| `groupable` | `boolean` | `true` | Allow dragging column to the group panel |
| `editable` | `boolean` | `false` | Allow inline editing |
| `editorType` | `'text' \| 'number' \| 'date' \| 'boolean' \| 'select'` | matches `type` | Built-in editor widget |
| `editorOptions` | `readonly EditorOption[]` | — | Options (`{ label, value }`) when `editorType` is `'select'` |
| `validator` | `(value: unknown, row: T) => string \| null \| undefined \| Promise<...>` | — | Sync or async validation returning an error message or nullish |
| `aggregate` | `'sum' \| 'count' \| 'avg' \| 'min' \| 'max' \| ((rows: T[], field: string) => unknown)` | — | Aggregate calculation for group and grand total footers |
| `sortComparer` | `(a, b) => number` | — | Custom sort comparator |
| `cellTemplate` | `(value, row, rowIndex) => unknown` | — | Custom cell renderer |
| `headerTemplate` | `(column) => unknown` | — | Custom header renderer |
| `groupHeaderTemplate` | `(group: GroupInfo<T>) => unknown` | — | Custom group header renderer |
| `tooltip` | `string \| ((value, row) => string)` | — | Cell tooltip text |
| `group` | `string` | — | Key matching `GridProps.columnGroups` |

## Controlled State with `useGrid`

Use `createInitialState` and `GridState` when you want external control over filters, sorting, pagination, or persistence:

```tsx
import { useState } from 'react';
import { createInitialState, type GridState } from '@design7/core';
import { Grid } from '@design7/react';

export function ControlledGrid({ data, columns }) {
  const [state, setState] = useState<GridState>(() =>
    createInitialState(columns, { pageSize: 20, editMode: 'cell' }),
  );

  return (
    <Grid
      data={data}
      columns={columns}
      state={state}
      onStateChange={setState}
      rowKey={(r) => String(r.id)}
    />
  );
}
```
