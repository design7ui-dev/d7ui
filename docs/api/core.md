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
