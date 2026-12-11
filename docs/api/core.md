# `@design7/core` API Reference

`@design7/core` provides framework-agnostic grid state, pure reducers, data processing, CSV export, and JSON state persistence.

```sh
pnpm add @design7/core
```

## Initialization & External Store

### `createInitialState(columns, options?)`

Creates a complete `GridState` from `ColumnDef<T>[]`.

```ts
import { createInitialState } from '@design7/core';

const state = createInitialState(columns, {
  editMode: 'cell',
  pageSize: 25,
  groupBy: ['department'],
});
```

### `GridStore`

Framework-agnostic observable store compatible with React's `useSyncExternalStore`:

- `store.getState(): GridState`
- `store.setState(next: GridState): void`
- `store.subscribe(listener: () => void): () => void`

## Data Processing Pipeline

- `processData(data, state, columns)` → `{ rows, filteredSorted, totalFiltered, aggregates }`
- `applyFilter(data, filterState)` → filtered `T[]`
- `applyGlobalSearch(data, query, columns)` → searched `T[]`
- `applySort(data, sortEntries, columns)` → sorted `T[]`
- `applyPagination(data, paginationState)` → current page slice `T[]`
- `buildGroupedRows(data, groupFields, collapsedKeys, columns)` → flattened `GridRowItem<T>[]`
- `computeAggregates(data, columns)` → `Record<string, unknown>`
- `getUniqueValues(data, field)` → sorted unique string values for set filters
- `exportToCsv(rows, columns)` → CSV string
- `toDisplayString(value)` → string representation for cells

## Pure State Reducers

Every reducer accepts `(state: GridState, ...)` and returns a new immutable `GridState`:

### Sorting & Filtering
- `toggleSort(state, field, multiSort)` / `clearSort(state)`
- `setFilterCondition(state, condition)` / `removeFilterCondition(state, field)` / `clearAllFilters(state)`
- `setFilterLogic(state, logic)` (`'and' | 'or'`) / `setGlobalSearch(state, query)`

### Pagination & Selection
- `setPage(state, page)` / `setPageSize(state, pageSize)` / `setTotal(state, total)`
- `setSelectionMode(state, mode)` / `toggleRowSelection(state, key)` / `selectRange(state, keys)` / `clearSelection(state)` / `selectAll(state, keys)`

### Columns, Grouping & Detail
- `resizeColumn(state, field, width)` / `reorderColumns(state, fromIndex, toIndex)` / `setColumnVisibility(state, field, visible)` / `pinColumn(state, field, frozen)`
- `addGroupField(state, field)` / `removeGroupField(state, field)` / `setGroupFields(state, fields)` / `toggleGroupCollapse(state, groupKey)` / `expandAllGroups(state)` / `collapseAllGroups(state, groupKeys)`
- `toggleRowExpand(state, key)` / `setExpandedKeys(state, keys)`

### Inline Editing
- `setEditMode(state, mode)`
- `startCellEdit(state, rowKey, field, initialValue)` / `startRowEdit(state, rowKey, initialDraft)`
- `updateDraftValue(state, rowKey, field, value)` / `setCellError(state, rowKey, field, message)`
- `cancelEdit(state)` / `commitEdit(state, rowKey)`

## Persistence & Range Helpers

```ts
import { createInitialState, serializeState, deserializeState } from '@design7/core';

// Save user layout (columns, sort, filter, grouping, pageSize)
const snapshot = serializeState(state);
localStorage.setItem('grid-prefs', JSON.stringify(snapshot));

// Restore safely onto a fresh initial state
const base = createInitialState(columns);
const restored = deserializeState(base, JSON.parse(localStorage.getItem('grid-prefs') ?? 'null'));
```

- `formatTsv(matrix)` / `parseTsv(text)` → read and write spreadsheet-compatible tab-separated text (cells with tabs, newlines or quotes are quoted)
- `createBlockCache({ fetchBlock, blockSize?, maxBlocks?, debounceMs? })` → server-side block cache (`getRange`, `getTotalRows`, `isLoading`, `getError`, `retry`, `invalidate`, `subscribe`, `dispose`); `blockQueryKey(query)` builds a stable cache key
- `normalizeRange(range)` → `{ startRow, endRow, startCol, endCol }`
- `isCellInRange(rowIndex, colIndex, range)` → `boolean`

## Headless Component Logic (`0.4.0`)

All pure, DOM-free scheduling, calendar, geometry, board reducer, formula, and icon utilities are exported from `@design7/core` (and re-exported by `@design7/react` where applicable):

- **Project model:** `createProjectModel(options)` holds a Gantt plan (task tree, dependencies, working calendar), reschedules after every change and keeps undo history; actions match the Gantt callbacks. Also `subtreeEnd`, plus `ProjectModel`, `ProjectModelOptions`, `ProjectState`, `ProjectPosition`, `ProjectTaskPatch`. See [Gantt](../components/gantt.md#project-model).
- **Resource workload:** `computeProjectLoad(tasks, options)` and `computeResourceLoad(tasks, options)` return each resource's load per day, week or month against its capacity, plus `splitAssignees` and the `ResourceLoad`, `ResourceLoadBucket`, `ResourceLoadOptions` and `ResourceLoadTask` types. See [Gantt](../components/gantt.md#workload-histogram).
- **Project import:** `parseProjectXml(xml)` reads a plan exported in the MSPDI XML format into `GanttTask[]`, a calendar and a list of warnings (`ProjectImportResult`). See [Gantt](../components/gantt.md#importing-a-project-plan).
- **Gantt scheduling, calendar & export models:** `scheduleTasks`, `computeCriticalPath`, `findScheduleConflicts`, `resolveCalendar`, `workingDaysBetween`, `addWorkingDays`, `toCsv`, plus `GanttTask`, `GanttCalendar`, `ScheduleOptions`, `CsvRow`, `PngBar`, `PngModel`.
- **Calendar & Scheduler date math:** `parseIsoDate`, `toIsoDate`, `getTodayIso`, `generateCalendarMonthCells`, `generateSchedulerDays`, `stepSchedulerDate`, `enumerateIsoDateRange`, `expandSchedulerRecurrence`, `parseTimeToMinutes`, `minutesToTime`, `formatSchedulerHour`.
- **Chart, Sparkline & Gauge SVG geometry:** `polarToCartesian`, `describeArcSlice`, `describeDonutSlice`, `computeChartPlotBounds`, `computeWaterfallExtent`, `computeRadarPolygonPoints`, `computeChartLinePoints`, `computeSparklineGeometry`, `computeGaugeGeometry`.
- **Kanban column & WIP reducers:** `resolveOrderedKanbanColumns`, `reorderKanbanColumnKeys`, `filterKanbanCards`, `moveKanbanCard`, `computeKanbanCardReorderIndex`, `reorderKanbanCardsInColumn`, `isKanbanColumnOverWip`, `getKanbanColumnMetrics`.
- **Spreadsheet formula engine:** `spreadsheetColumnName`, `parseSpreadsheetRef`, `expandSpreadsheetRange`, `evaluateSpreadsheetCell`, `formatSpreadsheetValue`.
- **SVG icon descriptors:** `ICON_DESCRIPTORS`, `getIconDescriptor`, `IconDescriptor`, `IconElementDescriptor`, `IconName`.

## History, Validation & Time Axis (`0.6.0`)

New in `@design7/core` 0.6.0. All framework-free.

### History: `createHistory(initial, options?)`

Undo and redo over immutable snapshots of any state.

- Options: `limit` (default 100), `mergeWindowMs`, `equals`, `now`, `snapshot` (restore a serialised history).
- `push(next, { key?, label? })` records a step; consecutive pushes with the same `key` merge into one step (within `mergeWindowMs` when set). `replace(next)` changes the present without a step.
- `undo()`, `redo()`, `begin()` / `end(label?)` / `cancel()` or `batch(fn, label?)` for a transaction that records one step, `clear()`, `serialize()`.
- `getState()` → `{ present, canUndo, canRedo, undoDepth, redoDepth, undoLabel, redoLabel, inTransaction }`; `subscribe(listener)`.

`createProjectModel()` keeps its undo history with it.

### Before-change validation

A validator receives `(change, context)` and returns `accept()`, `reject(reason)`, `adjust(change)` or `undefined` (accept).

- `validateChange(validator, change, context)` → `{ ok: true, change, adjusted }` or `{ ok: false, reason, change }`.
- `composeValidators(...validators)` chains them: adjustments flow on, the first rejection wins.
- `validateChangeAsync` and `composeValidatorsAsync` accept validators that return a promise.
- `createProjectModel({ beforeChange, onChangeRejected })` validates every edit as a typed `ProjectChange` (`{ type: "rename" | "update" | "edit" | "add" | "remove" | "move" | "indent" | "outdent" | "link" | "unlink" | "setTasks", … }`) with `{ tasks, calendar }` as context; `onChangeRejected(change, reason)` reports blocked edits. Undo and redo are not validated.

```ts
import { composeValidators, createProjectModel, reject } from '@design7/core';

const project = createProjectModel({
  tasks,
  beforeChange: composeValidators((change) =>
    change.type === 'remove' ? reject('Tasks cannot be deleted in review mode') : undefined,
  ),
  onChangeRejected: (change, reason) => showToast(reason),
});
```

### Time axis: `createTimeAxis(options)`

The engine behind any timeline view: time to pixels and back, header rows, snapping and non-working time. Times are epoch milliseconds and all calendar math is UTC (a day is always 24 hours; shift by a zone offset for local wall-clock time).

- Options: `start`, `end`, `preset` (a preset object or a built-in id), `msPerPx` (continuous zoom), `weekStartsOn` (default 1, Monday), `calendar` (a `GanttCalendar`), `formatLabel(cellStart, row, rowIndex)`.
- Returns `width`, `timeToX(time)`, `xToTime(x)`, `snap(time, 'nearest' | 'floor' | 'ceil', { unit, step }?)`, `headerRows()` (up to three rows of `{ start, end, x, width, label }` cells, clipped to the range), `nonWorkingRanges()` (weekends and holidays, merged) and `toConfig()` (plain JSON to persist).
- `TIME_AXIS_PRESETS`: `hour`, `day-hour`, `day`, `week`, `month`, `quarter`, `year`. A preset is plain JSON (`{ id, rows: [{ unit, step?, label? }], tickUnit, tickStep?, tickWidth, snap? }`); `isTimeAxisPreset(value)` validates stored ones and `getTimeAxisPreset(id)` looks one up.
- `fitTimeAxis(start, end, viewportWidth)` fits a range into a viewport with the closest preset; `zoomTimeAxis(axis, factor, { anchorX })` zooms around the cursor and switches presets with the scale.
- Helpers: `floorTime(time, unit, step?, weekStartsOn?)`, `addTime(time, unit, count)` (month units clamp to shorter months), `isoWeekNumber(time)`, `formatTimeAxisLabel(time, unit, style?)`, `nearestPreset(msPerPx)`, `presetMsPerPx(preset)`, `TIME_UNIT_MS`. Units: `minute`, `hour`, `day`, `week`, `month`, `quarter`, `year`.

```ts
import { createTimeAxis, fitTimeAxis, zoomTimeAxis } from '@design7/core';

let config = fitTimeAxis(Date.UTC(2027, 0, 1), Date.UTC(2027, 3, 1), 960);
let axis = createTimeAxis({ ...config, calendar: { holidays: ['2027-01-01'] } });
axis.headerRows();             // month / week / day cells with x and width
axis.snap(axis.xToTime(300));  // nearest day boundary under pixel 300
config = zoomTimeAxis(axis, 2, { anchorX: 300 }); // zoom in around the cursor
```
