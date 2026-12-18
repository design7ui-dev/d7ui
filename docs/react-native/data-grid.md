# Data Grid and the shared grid JSON

One JSON document describes a grid: its columns, rows and view. The React `Grid`, the Angular `d7-grid` and the React Native `DataGrid` all take that document and show the same rows in the same order.

<RnPhone example="rn-datagrid" page="data-grid" title="DataGrid with 10,000 orders on a phone" />

## The document

```ts
import { createGridDoc } from '@design7/core';

const doc = createGridDoc(
  'id', // the field that holds each row's unique key
  [
    { field: 'id', visible: false },
    { field: 'name', header: 'Name', editable: true },
    { field: 'team', header: 'Team' },
    { field: 'age', header: 'Age', type: 'number', align: 'right' },
  ],
  [
    { id: 1, name: 'Asha', team: 'Design', age: 31 },
    { id: 2, name: 'Ben', team: 'Eng', age: 44 },
  ],
  { sort: [{ field: 'age', direction: 'desc' }], pageSize: 25 },
);
```

| Field | Meaning |
| --- | --- |
| `rowKey` | Field holding each row's unique key |
| `columns` | `field`, `header`, `type`, `width`, `align`, `visible`, `sortable`, `frozen: 'left'`, `resizable`, `editable` |
| `rows` | Plain JSON rows: string, number, boolean or `null` values. Dates are ISO strings |
| `sort`, `filters`, `search` | The view: same shapes as the core `SortEntry` and `FilterCondition` |
| `page`, `pageSize` | Zero-based page, and rows per page (no paging when left out). A page past the end shows the last page |
| `groupBy`, `collapsed` | Fields to group by, and the keys of collapsed groups (`|team=Eng`) |

`validateGridDoc(value)` lists what is wrong with a value that should be a document. `gridDocView(doc)` returns the visible rows (`keys`, `rows`, `items` with group headers, `totalFiltered`, `pageCount`), the same way on every platform.

## React and Angular

```tsx
<Grid doc={doc} onDocChange={setDoc} />
```

```html
<d7-grid [doc]="doc" (docChange)="doc = $event" />
```

`onDocChange` / `docChange` give back the updated document after a sort, filter, search, page, grouping, column change or cell edit (columns with `editable: true`). Pass a new document to replace the view.

## React Native

```tsx
import { DataGrid } from '@design7/react-native';

<DataGrid doc={doc} label="People" selectionMode="multiple" groupable onDocChange={save} />
```

- Tap a header to sort (ascending, descending, none). Rows are virtualized at a fixed height.
- Search, a per-column filter row (**Filters**), paging and row selection with select all.
- Frozen columns stay in view while the rest scroll sideways.
- Resize a column by dragging the handle on its header, or with the adjustable accessibility action.
- **Reorder** adds move-left and move-right buttons to each header.
- Tap an editable cell to edit it. Text that does not fit the column type (for example letters in a number column) is rejected and the old value stays.
- Group headers collapse on tap. Set `groupable` to add a **Group by** picker.

`DataGrid` ships in `@design7/react-native` `0.1.0`.
