# Grid Features & Virtualization

## Sorting & Filtering

- **Multi-column sorting:** Click headers to cycle `asc` → `desc` → none; hold `Shift` while clicking to add secondary sort columns.
- **Global search:** Set `showSearch` to render a quick search input across visible columns.
- **Filter row:** Set `showFilterRow` for quick inline filtering beneath headers.
- **Menu & Set filters:** Columns default to `filterType: 'menu'` (operator + value inputs such as `contains`, `equals`, `gt`, `between`, `isTrue`). Set `filterType: 'set'` on categorical columns to show a searchable checkbox list of unique values.

## Grouping, Column Groups & Aggregates

Enable `showGroupPanel` so users can drag column headers into the group drop zone, or initialize grouping via `createInitialState(columns, { groupBy: ['department'] })`.

Columns with `aggregate` (`'sum' | 'count' | 'avg' | 'min' | 'max'` or custom reducer function) render summaries in both group rows and the grand total `GridFooter`.

To span headers over related columns, pass `columnGroups` and assign `group` on matching `ColumnDef` items:

```tsx
<Grid
  data={rows}
  columnGroups={[{ key: 'comp', header: 'Compensation' }]}
  columns={[
    { field: 'name', header: 'Name' },
    { field: 'salary', header: 'Salary', group: 'comp', aggregate: 'avg' },
    { field: 'bonus', header: 'Bonus', group: 'comp', aggregate: 'sum' },
  ]}
/>
```

## Inline Editing & Validation

Set `editMode="cell"` or `editMode="row"` alongside `editable: true` on editable columns:

```tsx
<Grid
  data={rows}
  columns={[
    {
      field: 'name',
      header: 'Name',
      editable: true,
      validator: (val) => (!val ? 'Name is required' : null),
    },
    {
      field: 'department',
      header: 'Department',
      editable: true,
      editorType: 'select',
      editorOptions: [
        { label: 'Engineering', value: 'Engineering' },
        { label: 'Product', value: 'Product' },
      ],
    },
  ]}
  editMode="cell"
  onRowSave={(updatedRow, key) => {
    setRows((prev) => prev.map((r) => (String(r.id) === key ? updatedRow : r)));
  }}
/>
```

## Cell Range Selection, TSV Copy & Fill Handle

- Drag across cells (or hold `Shift` + Arrow keys) to select a rectangular `CellRange`.
- Press `Ctrl+C` / `Cmd+C` to copy the selected range as tab-separated values (TSV).
- Provide `onRangeFill` to let users drag the fill handle from the bottom-right corner of a selected range to populate adjacent cells.

## Master-Detail, Row Reorder & Context Menu

- **Master-detail:** Provide `detailTemplate={(row) => <DetailPanel row={row} />}` (and optional `onDetailExpand`).
- **Row reorder:** Set `showRowDrag` and handle `onRowReorder={(from, to) => ...}`.
- **Context menu:** Pass `contextMenuItems` (`{ key, label, icon?, disabled?, divider? }`) and `onContextMenuAction`.

## Virtualization (100,000+ Rows)

For large datasets or wide tables, enable `virtualizeRows` and/or `virtualizeColumns` with an explicit `height` and fixed `rowHeight`:

```tsx
<Grid
  data={hundredThousandRows}
  columns={columns}
  rowKey={(r) => String(r.id)}
  virtualizeRows
  virtualizeColumns
  rowHeight={36}
  height={480}
  overscan={6}
  colOverscan={2}
/>
```

## Exporting (CSV & `.xlsx`)

- Set `showExport` on `<Grid>` for built-in CSV export of the current view or all filtered rows (or intercept with `onExportCsv`).
- For native `.xlsx` spreadsheets, pair `<Grid>` or `GridState` with [`@design7/excel-export`](/api/excel-export).
