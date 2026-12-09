# Changelog

All notable changes to Design7 UI (`@design7/core`, `@design7/react`, `@design7/themes`, `@design7/tokens`, `@design7/excel-export`) are documented here.

## Unreleased — 0.4.0 (in development)

### `@design7/core`
- Added `formatTsv` / `parseTsv` (spreadsheet-compatible TSV), and `createBlockCache` / `blockQueryKey` for server-side data (block LRU cache with de-duplication, debounce, abort and stale-response protection).
- Exported framework-agnostic headless logic extracted from React UI components: Gantt scheduling & calendar helpers (`scheduleTasks`, `computeCriticalPath`, `findScheduleConflicts`, `resolveCalendar`, `workingDaysBetween`, `addWorkingDays`, `toCsv`), Calendar/Scheduler date math (`parseIsoDate`, `toIsoDate`, `getTodayIso`, `generateCalendarMonthCells`, `generateSchedulerDays`, `stepSchedulerDate`, `enumerateIsoDateRange`, `expandSchedulerRecurrence`, `parseTimeToMinutes`, `minutesToTime`, `formatSchedulerHour`), Chart SVG geometry (`polarToCartesian`, `describeArcSlice`, `describeDonutSlice`, `computeChartPlotBounds`, `computeWaterfallExtent`, `computeRadarPolygonPoints`, `computeChartLinePoints`, `computeSparklineGeometry`, `computeGaugeGeometry`), Kanban reducers (`resolveOrderedKanbanColumns`, `reorderKanbanColumnKeys`, `filterKanbanCards`, `moveKanbanCard`, `computeKanbanCardReorderIndex`, `reorderKanbanCardsInColumn`, `isKanbanColumnOverWip`, `getKanbanColumnMetrics`), Spreadsheet formula engine (`spreadsheetColumnName`, `parseSpreadsheetRef`, `expandSpreadsheetRange`, `evaluateSpreadsheetCell`, `formatSpreadsheetValue`), and SVG icon descriptors (`ICON_DESCRIPTORS`, `getIconDescriptor`).

### `@design7/tokens` (new)
- New zero-dependency package with the canonical Light and Dark design tokens: `lightTokens`, `darkTokens`, `tokensToCssVariables` and `formatThemeCss`. `@design7/themes` now compiles `light.css` and `dark.css` from it; the generated CSS is unchanged.

### `@design7/react` & `@design7/themes`
- **Grid:** `Ctrl/Cmd+C` copies the focused cell, `Ctrl/Cmd+Shift+C` adds a header row, `Ctrl/Cmd+A` selects all, and `onRangePaste` reports pasted values; a column header menu (`showHeaderMenu`: sort, pin, autosize, hide); a server-side row model (`serverSide`, `totalRows`, `loading`, `useBlockRows`).
- **Keyboard navigation:** `Spreadsheet` (Home/End, Page Up/Down), `TreeGrid`, `TreeView` (roving tabindex), `TreeSelect`, `Scheduler` month view (roving tabindex, arrows, Page Up/Down), `Gantt` (Ctrl+Home/End, Page Up/Down), `Chart` (Home/End), `PdfViewer`. See each component page for the full list.
- **Calendar semantics:** `Calendar` and the date pickers render an ARIA grid (`row` / `gridcell`). **Behaviour change:** day buttons are labelled with the full date ("Thursday, December 10, 2026") instead of the ISO string; select a day in tests with `data-iso`.
- **Fixes:** `Kanban` board layout restored (columns side by side under the filter bar); `Chart` screen-reader table no longer widens the page at 360px; `Scheduler` day cells no longer nest buttons inside a button, event times and the "+N more" button meet contrast and target-size rules; rich components set their own text colour so they stay readable in the dark theme.
- **React 19** is now tested in CI alongside React 18.

### `@design7/excel-export`
- Styled workbooks by default (bold shaded header, borders, alignment, frozen header, filters, auto column widths, real Excel dates). New options: `styled`, `columnFormats`, `freezeHeader`, `autoFilter`, `autoWidth`.

## `0.3.0` — 2026-12-07

### All packages
- **Licence:** switched to the Design7 Free Use Licence. The packages are free to use for any purpose, including commercial use. Only compiled, minified code is distributed and the source stays private. Version `0.1.0` remains under the MIT licence.

### `@design7/react` & `@design7/themes`
- Added extended component suite (`CommandPalette`, `QueryBuilder`, `EmptyState`, `Timeline`, `CodeBlock`, `CopyButton`, `Scheduler`, `Kanban`, `Gantt`, `Spreadsheet`, `RichTextEditor`, `PdfViewer`, `Chart`, `Sparkline`, `Gauge`, and more).
- Rebuilt `Gantt` as a project-planning chart: a task grid beside the timeline with a two-row date axis, weekend shading, summary (parent) bars, baselines and `zoom` (`'day' | 'week' | 'month'`). New props: `showGrid`, `gridWidth`, `height`, `rollups`, `calendar` (`GanttCalendar`: `workingDays`, `holidays`; durations in working days), and the callbacks `onTaskUpdate`, `onTaskNameChange`, `onTaskEdit` (task editor dialog), `onTaskAdd`, `onTaskDelete`, `onTaskIndent`, `onTaskOutdent`, `onDependencyAdd` (drag to link, with cycle blocking), `onDependencyRemove`, `onUndo` / `onRedo` / `canUndo` / `canRedo`. Parent tasks roll up dates and progress from sub-tasks. Bars auto-scroll the timeline when dragged near an edge and snap to the working calendar; grid columns are resizable and the grid scrolls horizontally. Keyboard navigation (arrows, Enter / F2, Delete) and `timeRanges` (shaded date bands, `GanttTimeRange` type). The task list is an accessible ARIA `grid`. Dependency types (`FS`/`SS`/`FF`/`SF`) with lag via `dependencyOptions`, scheduling constraints, and the `scheduleTasks`, `computeCriticalPath` and `findScheduleConflicts` helpers; `criticalPath="auto"`; multi-select, `onTaskMove` row reordering, Fit zoom, a column chooser with End and Assignee columns and `persistKey`; a resource view with over-allocation; and CSV, PNG and print/PDF export. Added the `useUndoableState` hook and the `GanttTaskPatch` and `GanttCalendar` types. See the [Gantt guide](/components/gantt).
- Enhanced `Kanban` with pointer drag-and-drop, column `wipLimit`, `defaultCards`, and card priority/assignee/due-date metadata.
- Enhanced `RichTextEditor` with 18 formatting commands (SVG toolbar icons), `toolbarMode`, and live word/character counter; `PdfViewer` with page navigation controls; `Gantt` with phase groups, status tracks, `milestone`, and `todayMarker`; `Chart` with `'donut'` type, multi-series `series`/`categories`, gridlines, and hover readout; `Sparkline` with `'line' | 'area' | 'bar' | 'winloss'` variants; `Gauge` with `thresholds`, custom `unit`, and `formatValue`.
- Enhanced `Kanban` for real boards: `height` fixes the board and each column scrolls on its own under a fixed header; `density="compact"` tightens cards and shows move buttons on keyboard focus only; `maxCardsPerColumn` with Show all; `onAddCard` per column; the whole card opens on click or Enter; cards can show several `assignees` (avatars), `labels`, `commentCount`, `attachmentCount`, `checklist` progress, `dueState` (overdue or soon) and a `blocked` flag; a dragged card now floats above the board instead of being clipped by a scrolling column. Cards now show colour-coded priority pills, icons for checklist, due date, attachments and comments, avatars at the foot, optional `cover`, `subtitle` and `progress`, and columns take a `color` dot with a header add button and a "See more" toggle. Added `CommentIcon`, `PaperclipIcon` and `ChecklistIcon`.
- Enhanced `Tooltip` (`open`, `defaultOpen`, CSS directional arrows) and `Popover` (`placement`, `defaultOpen`, `inline`); added `inline` default-preview mode to `Dialog`, `ConfirmDialog`, and `Sheet`; exported standalone `Toast` card and 18 additional SVG icons (43 total, including `BoldIcon`, `ItalicIcon`, `UnderlineIcon`, `StrikethroughIcon`, `CodeIcon`, `CodeBlockIcon`, `ListBulletedIcon`, `ListNumberedIcon`, `QuoteIcon`, `DividerIcon`, `LinkIcon`, `AlignLeftIcon`, `AlignCenterIcon`, `AlignRightIcon`, `ClearFormatIcon`, `CopyIcon`, `DownloadIcon`, `SparklesIcon`).
- **Accessibility (WCAG 2.2 AA):** full keyboard navigation across all interactive components — `Accordion`, `Stepper`, `Sidebar`, `TreeGrid`, `Gantt`, `Scheduler`, `PdfViewer`, and `Charts`. Gantt bars and milestone markers converted to `<button>` elements with `aria-label`; Charts expose a hidden `<table>` via `aria-describedby` for screen reader enumeration. `:focus-visible` ring added to Gantt bars, TreeGrid rows, and Scheduler cells via `--d7-color-accent` (themes).

## `0.1.0` — Initial Public Release

### `@design7/core`
- Framework-agnostic `ColumnDef<T>` and `GridState` models with strict TypeScript types.
- Pure state reducers for sorting, filtering (`menu` operators and `set` values), global search, pagination, row/range selection, column resize/reorder/pin/visibility, grouping, inline editing, and master-detail expansion.
- `GridStore` external store compatible with React's `useSyncExternalStore`.
- Data pipeline (`processData`, `applySort`, `applyFilter`, `applyGlobalSearch`, `applyPagination`, `buildGroupedRows`, `computeAggregates`, `getUniqueValues`, `exportToCsv`).
- JSON state serialization (`serializeState`, `deserializeState`) and range helpers (`normalizeRange`, `isCellInRange`).

### `@design7/react`
- **Data Grid:** `Grid`, `useGrid`, `FilterMenu`, `SetFilterMenu`, `FilterRow`, `GroupPanel`, `ColumnChooser`, `CellEditor`, `GridFooter`, `ContextMenu`.
- **Grid features:** Multi-column sorting, menu & set filtering, global search, pagination, drag-to-group with aggregate footers, frozen left/right columns, column groups, row & column virtualization, cell/row inline editing with sync/async validation, cell range selection, TSV clipboard copy, fill handle (`onRangeFill`), row reordering, master-detail rows, and CSV export.
- **Foundation & Layout:** `Button`, `Alert`, `ToastProvider`, `useToast`, `ProgressBar`, `Spinner`, `Card`, `Badge`, `Separator`, `Stack`, `LayoutGrid`.
- **Inputs:** `TextBox`, `TextArea`, `NumericTextBox`, `Checkbox`, `RadioButton`, `RadioGroup`, `Switch`, `Slider`.
- **Dropdowns:** `DropdownList`, `ComboBox`, `AutoComplete`, `MultiSelect`.
- **Overlays & Pickers:** `DatePicker`, `Dialog`, `Sheet`, `Tabs`.
- **Icons:** 23 built-in SVG icon components (`IconProps`).
- WCAG 2.2 AA accessibility support with WAI-ARIA roles and keyboard navigation.

### `@design7/themes`
- Plain CSS custom-property stylesheets (`light.css`, `dark.css`, `base.css`) with zero runtime JavaScript.
- Tokenized typography, spacing, border radii, surface/row/header colors, and semantic status colors (`data-d7-theme="light"` / `data-d7-theme="dark"`).

### `@design7/excel-export`
- Zero-dependency pure TypeScript `.xlsx` OpenXML generator (`exportToXlsx`, `exportStateToXlsx`, `downloadXlsx`).
