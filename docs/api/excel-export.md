# `@design7/excel-export` API Reference

Zero-dependency pure TypeScript OpenXML (`.xlsx`) workbook builder and browser downloader designed for `@design7/core` and `@design7/react`.

```sh
pnpm add @design7/excel-export @design7/core
```

## Functions

### `downloadXlsx(rows, columns, options?)`

Builds an `.xlsx` workbook and triggers a file download in the browser.

```ts
import { downloadXlsx } from '@design7/excel-export';

downloadXlsx(employees, columns, {
  sheetName: 'Employees',
  fileName: 'employees.xlsx',
});
```

### `exportToXlsx(rows, columns, options?)`

Returns the raw `.xlsx` ZIP archive as a `Uint8Array` (usable in both browser and server/worker environments).

```ts
import { exportToXlsx } from '@design7/excel-export';

const bytes: Uint8Array = exportToXlsx(employees, columns, {
  sheetName: 'Employees',
});
```

### `exportStateToXlsx(allRows, gridState, columns, options?)`

Applies active filters and sorting from a `GridState` (respecting visible columns) before generating the `.xlsx` `Uint8Array`.

```ts
import { exportStateToXlsx } from '@design7/excel-export';

const bytes = exportStateToXlsx(allEmployees, gridState, columns, {
  sheetName: 'Filtered View',
});
```

## `ExcelExportOptions`

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `sheetName` | `string` | `'Sheet1'` | Worksheet tab name (truncated to 31 characters per Excel limits) |
| `fileName` | `string` | `'design7-grid-export.xlsx'` | Downloaded filename used by `downloadXlsx` |
| `styled` | `boolean` | `true` | Bold shaded header, borders and alignment; `false` writes a plain sheet |
| `columnFormats` | `Record<string, string>` | `{}` | Excel number format codes by field, for example `'#,##0.00'` |
| `freezeHeader` | `boolean` | `true` | Freeze the header row |
| `autoFilter` | `boolean` | `true` | Add a filter dropdown to every header |
| `autoWidth` | `boolean` | `true` | Fit column widths to content when `ColumnDef.width` is not set |

Columns with `type: 'date'` are written as real Excel dates (`yyyy-mm-dd`, or `yyyy-mm-dd hh:mm` when the value has a time).
