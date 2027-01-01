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

## Sheet Editing

`editMode="sheet"` gives spreadsheet keys on editable cells: type to replace, `Enter` moves down, `Tab` moves across, `Delete` clears, `Escape` restores, and `Ctrl`/`Cmd`+`Z` undoes. Paste and the fill handle apply as one undo step. Available in React (`editSession`) and Angular (`[editSession]`).

```tsx
import { createEditSession, createRestEditAdapter } from '@design7/core';

const session = createEditSession({
  adapter: createRestEditAdapter({ url: '/api/items' }),
  onApply: (values) => setRows((rows) => applyValues(rows, values)), // your code
});

<Grid data={rows} columns={columns} rowKey={(r) => r.id} editMode="sheet" editSession={session} />;
```

A change shows at once and is written in row order. A refused value is rolled back and marked with an icon and text; a conflict offers **Keep mine** or **Take theirs**. `beforeChange` can veto or shorten a batch.

`createRestEditAdapter` sends `PATCH <url>/<rowKey>` with `{ field, value, version }` and expects `200 { version }`, `422 { errors: [{ field, message }] }` or `409 { value, version }`. With `batch: true` it sends one `PATCH <url>` with `{ changes }` and expects `{ results }`.

### Clipboard and Tab in a sheet grid

From suite 0.18.0, `Ctrl`/`Cmd`+`C` copies a single cell, `Ctrl`/`Cmd`+`X` cuts, and pasting one value fills the selected cells. In Angular, set `[tabToNextCell]="true"` to make `Tab` move from cell to cell. The [Sheet Grid demo page](https://d7ui.com/playground?doc=sheetgrid) shows cell editing, keyboard entry and batch save.

## Row Events, Formats & Classes

- `onRowClick` / `onRowDoubleClick` (Angular `rowClick` / `rowDblClick`) report `{ row, rowIndex, column, event }`. Clicks on controls inside a cell are ignored.
- `ColumnDef.format` takes `Intl` number or date options, or a function. Sorting, editing and export keep the raw value.
- `type: 'currency'` with `currency` and `locale` formats and right-aligns amounts. `type: 'status'` with `statusMap` shows a badge and edits as a list.
- `rowClass(row, rowIndex)` and `cellClass(row, column)` add your own class names.

## Reordering Without Dragging

The column menu (right-click a header, or Shift+F10) has **Move column left** and **Move column right**. Clicking a row's drag handle opens **Move up** and **Move down**; Alt+Up and Alt+Down still work.

## Keyboard Entry, Lookup Cells and Saving Together

Added in React and core 0.16.0.

- **Keyboard entry:** on a sheet grid, `enterKey="next"` makes Tab and Enter save and open the next editable cell, and Escape leaves. `onAddRow` runs after the last cell of the last row; add a row to `data` there. Angular: `enterKey="next"` and `(addRow)`.
- **Lookup cells:** a column with `editorType: 'lookup'` and `lookup.search(text)` searches as you type and stores the picked result. `lookup.fill(result)` sets other cells of the row.
- **Save together:** `saveMode="batch"` (with `editMode="sheet"` and `rowKey`) holds changes until the user presses Save all. `onSaveAll` returns the refused ones, which stay marked. Angular: `saveMode="batch"` and `[saveAll]`.

```tsx
const columns: ColumnDef<Line>[] = [
  {
    field: 'item',
    editorType: 'lookup',
    lookup: {
      search: async (text) => (await findItems(text)).map((i) => ({ value: i.id, label: i.name, detail: i.batch })),
      fill: (result) => ({ rate: priceOf(result.value) }),
    },
  },
  { field: 'quantity', type: 'number' },
];
```

## Importing Rows from CSV

`GridImport` (Angular `<d7-grid-import>`) takes the user from choosing a file through matching columns to checking rows, and offers the refused rows as a file to correct. It takes `open`, `columns` and `onImport(rows)` (Angular `[importRows]` and `(closed)`); column `type` and `validator` check every row.

```tsx
<GridImport open={open} onClose={() => setOpen(false)} columns={columns} onImport={saveRows} />
```

## Database View

`DatabaseView` (Angular: `d7-database-view`) is a table people can shape. It combines saved views, a grid with inline editing, columns that can be added, renamed, retyped and deleted, and rows that open as a side panel or a full page.

```tsx
const { dataset } = useDataset({ properties, rows });

<DatabaseView aria-label="Jobs" dataset={dataset} views={views} onViewsChange={setViews}
  activeViewId={active} onActiveViewChange={setActive} editableColumns editableViews />
```

Both `editableColumns` and `editableViews` are off unless you set them. Column types are text, number, money, date, date range, select, multi-select, status, person, checkbox, link and email. Changing a type converts the values and says how many will be cleared; `dataset.undo()` brings them back. `RowPage` (Angular: `d7-row-page`) is the row panel on its own.

People can add a view as a table, a board, a calendar or a gallery. A board groups cards by a select or status column; a calendar places rows by the first date or date range column. Both show the same filtered and searched rows, and a card or event opens the row page. On a narrow screen the table becomes labelled cards, a **Columns** button opens the column actions in a bottom sheet, and rows open full screen.

A gallery shows rows as cards. Its **Cards** button sets the picture column, the card size and which columns appear, and the choice is saved on the view as `gallery`:

```ts
{ id: 'proofs', name: 'Proofs', type: 'gallery', state: {}, gallery: { picture: 'proof', size: 'medium', fields: ['status', 'due'] } }
```

Pictures come from a link column. Web addresses, `data:image/` values and paths on your own site are loaded; anything else shows **No picture**. There is no file upload.

## Sheet Look

A grid with `editMode="sheet"` shows gridlines, column letters and row numbers. Drag or hold Shift with the arrow keys to select a block; the line under the grid gives the range, the number of cells and the sum. Delete clears the block and Ctrl or Cmd+C copies it.

## Saved Views

`ViewBar` (Angular: `d7-view-bar`) sits above a grid and shows view tabs, filter and sort chips, grouping, search and an optional **New** button. Give it the same `state` you give the grid.

```tsx
const [state, setState] = useState(() => createInitialState(columns));

<ViewBar views={views} onViewsChange={setViews} activeViewId={active} onActiveViewChange={setActive}
  columns={columns} state={state} onStateChange={setState} editableViews />
<Grid data={rows} columns={columns} rowKey={rowKey} state={state} onStateChange={setState} />
```

Your app stores the views; each is plain JSON with a `name` and a `state` (sort, filters, search, grouping and columns). Adding, renaming, moving, locking and deleting views is off unless you set `editableViews`. The helpers `captureView`, `applyView` and `isViewChanged` in `@design7/core` do the same work without the component.

## Cards on Narrow Screens

`cardsBelow={640}` (`[cardsBelow]="640"` in Angular) shows each row as a card when the grid is narrower than that. The first column is the title, the second the subtitle and the rest sit at the side. Search, selection, row clicks and paging keep working; editing, grouping and column actions need the table. In Angular, set `[cardsOpenable]="true"` to make card titles emit `rowClick`.

## Cell Range Selection, TSV Copy & Fill Handle

- Drag across cells (or hold `Shift` + Arrow keys) to select a rectangular `CellRange`.
- Press `Ctrl+C` / `Cmd+C` to copy the selected range (or the focused cell) as tab-separated values (TSV) that paste correctly into Excel and Google Sheets; add `Shift` to include a header row. `Ctrl+A` selects every cell.
- Provide `onRangePaste(startRowIndex, fields, values)` to receive pasted values (`Ctrl+V`), clipped to the visible rows and columns. A single value is repeated over a multi-cell selection. The grid never edits your data itself; apply the values in your own handler. Without the prop, paste does nothing.
- Provide `onRangeFill` to let users drag the fill handle from the bottom-right corner of a selected range to populate adjacent cells.

## Column Header Menu

Right-click a header, or press `Shift+F10` / the Menu key on a focused header, to open a menu with Sort ascending, Sort descending, Clear sort, Pin left, Pin right, Unpin, Autosize this column, Autosize all columns and Hide column. Autosize fits the header and the widest of the first 300 rows. Turn the menu off with `showHeaderMenu={false}`.

## Server-Side Row Model

For data sets that live on a server, set `serverSide`, pass the current page as `data`, the server's matching row count as `totalRows`, and `loading` while a page is in flight. The grid then skips its own sorting, filtering and paging and only shows what you give it (`aria-busy` is set and the body dims while loading). Sorting, filtering, search and page changes arrive through `onStateChange`.

`@design7/core` provides `createBlockCache` (a block-based LRU cache with in-flight de-duplication, debounce, abort and stale-response protection) and `@design7/react` provides `useBlockRows(cache, state)` to connect them:

```tsx
import { createBlockCache } from '@design7/core';
import { Grid, useBlockRows } from '@design7/react';

const cache = createBlockCache<Order>({
  blockSize: 100,
  fetchBlock: async ({ startRow, endRow, query }, signal) => {
    const res = await fetch(`/api/orders?from=${startRow}&to=${endRow}&q=${encodeURIComponent(JSON.stringify(query))}`, { signal });
    const { rows, total } = await res.json();
    return { rows, totalRows: total };
  },
});

function Orders() {
  const [state, setState] = useState(() => createInitialState(columns));
  const { rows, totalRows, loading } = useBlockRows(cache, state);
  return (
    <Grid serverSide data={rows} totalRows={totalRows} loading={loading}
      columns={columns} state={state} onStateChange={setState} />
  );
}
```

## Master-Detail, Row Reorder, Row Pinning & Context Menu

- **Master-detail:** Provide `detailTemplate={(row) => <DetailPanel row={row} />}` (and optional `onDetailExpand`).
- **Row reorder:** Set `showRowDrag` and handle `onRowReorder={(from, to) => ...}` (the drag handle is a button: `Alt + ArrowUp` / `Alt + ArrowDown` moves the row, and the move is announced; Angular uses `<d7-grid [showRowDrag]="true" (rowReorder)="..." />`).
- **Row pinning (top & bottom):** Pass `pinnedTopRows` and `pinnedBottomRows` (`[pinnedTopRows]` and `[pinnedBottomRows]` in Angular) to keep target, alert, or summary rows sticky at the top and bottom edges of the scroll container independently of paging and sorting.
- **Context menu:** Pass `contextMenuItems` (`{ key, label, icon?, disabled?, divider? }`) and `onContextMenuAction`.

## Virtual Grid (Virtualization for 100,000+ Rows)

For large datasets or wide tables, **Virtual Grid** (`<Grid virtualizeRows />` / `<d7-grid [virtualizeRows]="true">`) windows rows and columns with an explicit `height` and fixed `rowHeight`:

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

## Grid Methods

React takes an `apiRef`; Angular exposes the same methods on the component.

```tsx
const api = useRef<GridHandle<Order>>(null);
<Grid apiRef={api} data={orders} columns={columns} rowKey={(o) => o.id} onDataChange={setOrders} />;
api.current?.addRecord(order, 0);
```

The methods are `refresh`, `goToPage`, `search`, `getSelectedRows`, `clearSelection`, `selectRow`, `showColumns`, `hideColumns`, `getColumns`, `getVisibleRows`, `openColumnChooser`, `addRecord`, `deleteRecord`, `setCellValue`, `setRowData`, `closeEdit` and `pdfExport`. `onDataChange` (Angular `dataChange`) reports the rows after a change made this way.

`beforeSort`, `beforeFilter`, `beforePage`, `beforeEdit` and `beforeSave` can stop a change by returning `false`. Angular adds the `d7GridHeader` and `d7GridEdit` templates for header cells and cell editors.

## PDF Export

`pdfExport({ title, fileName, scope, pageSize, orientation })` downloads the visible columns as a PDF file. `scope` is `'all'` (rows matching the filters, the default) or `'view'` (the current page). `buildPdfTable(rows, columns, options)` from `@design7/core` returns the same file as bytes. The file uses the built-in Helvetica fonts, which cover Western European text; other characters appear as `?`.

## TreeGrid Sorting, Resizing & Paging

`sortable` sorts each level on its own; a column can turn it off with `sortable: false` or compare with `comparer`. `sort` and `onSortChange` (Angular `sortChange`) control it. `resizable` lets columns be resized, and `pageSize` with `page` and `onPageChange` pages by top-level branches.

## Sort arrow in narrow columns

The arrow is shown on the sorted column, and on hover or keyboard focus of any sortable column. It stays on the same line as the heading.

## Empty State

From suite 0.18.0 a grid with no data shows only an icon and a line of text, without headers, search or toolbar. **This changes the earlier default.** A search or filter that matches nothing still keeps the headers and search.

```tsx
<Grid
  data={[]}
  columns={columns}
  rowKey={(r) => r.id}
  emptyState={{
    title: 'No invoices yet',
    description: 'Invoices you raise appear here.',
    actions: <Button>New invoice</Button>,
  }}
/>
```

| `emptyState` field | Description |
| --- | --- |
| `icon` | Replaces the default icon (Angular: an icon name) |
| `title` | Defaults to "Nothing to show here yet" |
| `description` | A second line of text |
| `actions` | Buttons under the text (React) |
| `showHeader` | Keep the column headers, footer and pager while there is no data |
| `showToolbar` | Keep the search, Columns and Download controls while there is no data |
| `noMatchTitle` | Shown when a search or filter matches nothing. Defaults to "No matching records" |

To replace the whole message, use `renderEmpty={({ noMatch }) => …}` in React, or `<ng-template d7GridEmpty let-noMatch="noMatch">` in Angular.

## Your Own Toolbar Controls

Put your own controls at the start of the grid toolbar with the `toolbar` prop (React) or a `d7GridToolbar` template (Angular).

```tsx
<Grid data={rows} columns={columns} rowKey={(r) => r.id} toolbar={<Button>New order</Button>} />
```

```html
<d7-grid [columns]="columns" [data]="rows">
  <ng-template d7GridToolbar><d7-button>New order</d7-button></ng-template>
</d7-grid>
```

## Choice Looks and Long Text

- A column with `expandOnFocus` shows the whole text of a focused cell without moving the rows.
- `fillCell` colours the whole cell with the chosen value's `background` or `className`, instead of a pill.
- In Angular, select options can carry an icon class, a class name, and text and background colours.
