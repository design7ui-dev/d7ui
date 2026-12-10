# Packages Overview

Design7 UI is split into five focused, zero-dependency packages so you only install what your app uses.

| Package | Purpose | Peer / Runtime Deps |
| --- | --- | --- |
| `@design7/core` | Headless grid state, pure reducers, data pipeline, persistence, CSV export | None |
| `@design7/react` | `<Grid>`, inputs, dropdowns, overlays, layout primitives, SVG icons | `react >= 18`, `react-dom >= 18`, `@design7/core` |
| `@design7/angular` | *(Alpha, from `0.1.0`)* Standalone Angular (`17.1+`) `<d7-grid>`, inputs, dropdown, calendar, picker, dialog | `@angular/core >= 17.1`, `@angular/common >= 17.1`, `@angular/forms >= 17.1`, `@design7/core` |
| `@design7/themes` | Plain CSS custom-property stylesheets (`light.css`, `dark.css`, `base.css`) | None (pure CSS) |
| `@design7/excel-export` | Pure TypeScript OpenXML (`.xlsx`) workbook builder & browser downloader | `@design7/core` |
| `@design7/tokens` | Canonical Light and Dark design tokens (colour, typography, spacing, radius, elevation) as typed TypeScript objects (from `0.4.0`) | None |

## `@design7/core`

Framework-agnostic TypeScript state management and data engine:

- `ColumnDef<T>`, `GridState`, and typed slice interfaces
- `createInitialState` & `GridStore` (`subscribe` / `getState` / `setState` compatible with `useSyncExternalStore`)
- Pure reducers for sort, filter, global search, pagination, selection, columns, grouping, inline editing, and detail expansion
- `processData`, `applySort`, `applyFilter`, `applyGlobalSearch`, `applyPagination`, `buildGroupedRows`, `computeAggregates`, `getUniqueValues`, and `exportToCsv`
- `serializeState` / `deserializeState` for JSON persistence (e.g. `localStorage`)

See the [`@design7/core` API Reference](/api/core).

## `@design7/react`

Accessible React components built on top of `@design7/core` and styled via `@design7/themes`:

- **Data Grid:** `Grid`, `useGrid`, `FilterMenu`, `SetFilterMenu`, `FilterRow`, `GroupPanel`, `ColumnChooser`, `CellEditor`, `GridFooter`, `ContextMenu`
- **Foundation & Layout:** `Button`, `ButtonGroup`, `SplitButton`, `DropdownButton`, `FloatingActionButton`, `Chip`, `ChipList`, `Alert`, `ToastProvider`, `useToast`, `ProgressBar`, `Spinner`, `Card`, `Badge`, `Avatar`, `Skeleton`, `Separator`, `Stack`, `LayoutGrid`, `Splitter`, `DashboardLayout`, `Carousel`, `ListView`, `ListBox`, `TreeView`, `TreeGrid`, `PivotTable`, `Kanban`, `Gantt`, `useUndoableState`, `Spreadsheet`, `Accordion`, `Pager`, `Breadcrumb`, `Stepper`, `Toolbar`, `ToolbarGroup`, `ToolbarSpacer`, `Chart`, `Sparkline`, `Gauge`
- **Form Inputs:** `Form`, `useFormContext`, `TextBox`, `MaskedTextBox`, `TextArea`, `NumericTextBox`, `Rating`, `ColorPicker`, `OtpInput`, `RichTextEditor`, `Checkbox`, `RadioButton`, `RadioGroup`, `Switch`, `Slider`, `FileUpload`
- **Dropdowns:** `DropdownList`, `ComboBox`, `AutoComplete`, `MultiSelect`, `TreeSelect`
- **Pickers & Overlays:** `Calendar`, `DatePicker`, `DateRangePicker`, `TimePicker`, `DateTimePicker`, `Scheduler`, `PdfViewer`, `MarkdownViewer`, `Dialog`, `ConfirmDialog`, `Sheet`, `Tabs`, `Menu`, `Sidebar`, `Tooltip`, `Popover`
- **Icons:** 55 tree-shakeable SVG icons (`PlusIcon`, `SearchIcon`, `FilterIcon`, `CalendarIcon`, `ClockIcon`, `MenuIcon`, `BoldIcon`, `ItalicIcon`, `UnderlineIcon`, `StrikethroughIcon`, `CodeIcon`, `CodeBlockIcon`, `ListBulletedIcon`, `ListNumberedIcon`, `QuoteIcon`, `DividerIcon`, `LinkIcon`, `AlignLeftIcon`, `AlignCenterIcon`, `AlignRightIcon`, `ClearFormatIcon`, `CopyIcon`, `DownloadIcon`, `SparklesIcon`, `CommentIcon`, `PaperclipIcon`, `ChecklistIcon`, etc.)

## `@design7/themes`

Minified CSS stylesheets exposing three entry exports:

- `@design7/themes/light.css` — Base component styles (`base.css`) + `:root` / `[data-d7-theme="light"]` tokens
- `@design7/themes/dark.css` — `[data-d7-theme="dark"]` token overrides (layer on top of `light.css`)
- `@design7/themes/base.css` — Structural component styles without token values (when providing a fully custom token stylesheet)

See [Theming & CSS Tokens](/guide/theming).

## `@design7/tokens`

Added in `0.4.0`. The zero-dependency source of truth for the design tokens that `@design7/themes` compiles into `light.css` and `dark.css`:

- `lightTokens` and `darkTokens`: typed token maps for colour, typography, spacing, radius and elevation
- `tokensToCssVariables` and `formatThemeCss`: turn a token map into `--d7-*` CSS custom properties

Most apps only need `@design7/themes`. Install `@design7/tokens` when you want the raw values in JavaScript or TypeScript, for example to feed a charting library or generate your own theme. See the [`@design7/tokens` API Reference](/api/tokens).

## `@design7/excel-export`

Zero-dependency OpenXML `.xlsx` generator that works in browsers and server runtimes:

- `exportToXlsx(rows, columns, options)` — Returns `.xlsx` bytes (`Uint8Array`)
- `exportStateToXlsx(allRows, gridState, columns, options)` — Exports rows respecting the active `GridState` filter and sort
- `downloadXlsx(rows, columns, options)` — Generates and triggers a browser file download

See the [`@design7/excel-export` API Reference](/api/excel-export).
