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
- **Week start and formula errors (0.14.0):** `orderWeekdays(names, weekStartsOn)` and the `WeekStart` type; `describeSpreadsheetError(code)` gives a sentence for `#DIV/0!`, `#REF!` and the other codes.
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

## Recurring Events (`0.6.0`)

Recurrence rules in the iCalendar (RFC 5545) model, framework-free. Times are epoch milliseconds in UTC.

- `RecurringSeries`: `{ start, duration?, allDay?, rule?, exdates?, overrides? }`. `overrides` is keyed by the original start of an occurrence, as `String(epochMs)`, with `{ start?, duration?, data? }`.
- `RecurrenceRule`: `{ freq: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY', interval?, count?, until?, byDay?, byMonthDay?, byMonth?, bySetPos?, weekStart? }`. `byDay` entries are `{ weekday: 'MO' … 'SU', n? }`; `n` picks the nth weekday of the month or year (`-1` is the last).
- `expandRecurrence(series, windowStart, windowEnd, { max? })` returns only the occurrences that overlap the window, as `{ start, end, recurrenceId, index, isException, data? }`. Excluded dates are skipped and edited occurrences appear at their new time.
- `isOccurrence(series, recurrenceId)` and `nextOccurrence(series, after)`.

### Editing: this, this and following, all

`applyRecurrenceEdit(series, recurrenceId, scope, change)` applies an edit, where `scope` is `'this'`, `'following'` or `'all'` and `change` is `{ shift?, duration?, data? }`. It returns `{ series, added }`:

- `'this'` stores an override on the series.
- `'following'` ends the series before the occurrence and returns the rest as a new series in `added`.
- `'all'` changes the whole series.

`applyRecurrenceDelete(series, recurrenceId, scope)` is the matching delete. It returns `undefined` when nothing is left. The single steps are exported too: `editOccurrence`, `deleteOccurrence`, `splitSeries` and `editSeries`.

```ts
import { applyRecurrenceEdit, expandRecurrence, parseRRule } from '@design7/core';

const { rule } = parseRRule('FREQ=WEEKLY;BYDAY=MO,WE;COUNT=10');
let standup = { start: Date.UTC(2027, 0, 4, 9, 30), duration: 15 * 60_000, rule };

const week = expandRecurrence(standup, Date.UTC(2027, 0, 4), Date.UTC(2027, 0, 11));
// Move only the Wednesday meeting by an hour:
standup = applyRecurrenceEdit(standup, week[1]!.recurrenceId, 'this', { shift: 3_600_000 }).series!;
```

### RRULE and iCalendar

- `parseRRule(text)` returns `{ rule, unsupported }` and `formatRRule(rule, allDay?)` writes the rule back as text.
- `importICal(text)` reads the VEVENTs of an `.ics` file, with RRULE, EXDATE, RECURRENCE-ID overrides, DTEND or DURATION, and all-day dates. It returns `{ events, warnings }`, where each event is `{ uid, summary, description?, location?, series }`. Anything it skipped or approximated, such as time zones or unsupported rule parts, is listed in `warnings`.
- `exportICal(events, { prodId?, now? })` writes a VCALENDAR with lines folded at 75 octets.
- Helpers: `formatICalDate`, `parseICalDate` and `parseICalDuration`.
- `fromSchedulerRecurrence({ type, interval?, count? })` converts the Scheduler's simple `recurrence` field to a `RecurrenceRule`. `expandSchedulerRecurrence` is unchanged.

## Formula Engine (`0.6.0`)

The engine behind `Spreadsheet`, also usable without a UI.

- `parseFormula(text)` parses formula text into an AST (`FormulaNode`). It handles comparison, `&`, arithmetic, `^`, unary minus, `%`, text, booleans, error literals, `$A$1`, `A1:B5`, `Sheet2!A1`, `'Q1 plan'!B2:B9` and named ranges. `collectReferences(node)` lists the cells, ranges and names a formula reads.
- `FormulaWorkbook({ now?, compat? })` holds several sheets:
  - `setSheet(name, cells)`, `removeSheet(name)`, `setCell(sheet, ref, raw)`, and `syncSheet(sheet, cells)`, which applies only the differences.
  - `defineName(name, definition | undefined)` adds or removes a named range.
  - `getValue(sheet, ref)`, `getDisplay(sheet, ref)`, `getRaw(sheet, ref)`, `evaluate(formula, sheet?)` and `recalculate()`.
  - It keeps a dependency graph through cells, ranges and names, and a change recalculates only the formulas that depend on it.
  - Long chains of references do not grow the call stack, and circular references show `#CYCLE!`.
  - `compat: true` reproduces the behaviour of the 0.5 Spreadsheet engine where the two differ.
- `evaluateFormula(formula, { now? })` evaluates one formula on its own.
- Values are numbers, text, booleans, `null` (blank), `FormulaError` or `FormulaArray` (`{ kind: 'array', rows }`). Use `isFormulaError` and `isFormulaArray` to tell them apart, and `formatFormulaValue` to show one.
- Error codes (`FORMULA_ERROR_CODES`): `#DIV/0!`, `#REF!`, `#VALUE!`, `#NAME?`, `#N/A`, `#NUM!`, `#NULL!`, `#CYCLE!`, `#ERR!`.
- Functions: `FORMULA_FUNCTION_NAMES` lists about 100 of them, and `getFormulaFunction(name)` returns one. They cover:
  - math, statistics and logic;
  - text, including `TEXT` with number and date formats;
  - lookup: `VLOOKUP`, `HLOOKUP`, `INDEX`, `MATCH` and `XLOOKUP`;
  - conditional aggregates: `SUMIF(S)`, `COUNTIF(S)`, `AVERAGEIF(S)` and `MINIFS`/`MAXIFS`, with wildcards (`criteriaMatcher`);
  - dates as 1900-system serial numbers: `DATE`, `EDATE`, `EOMONTH`, `WEEKDAY`, `NETWORKDAYS`, `TODAY` and so on, with `dateToSerial` and `serialToDate`;
  - finance: `PMT`, `FV`, `PV`, `NPER`, `NPV` and `IRR`.
- Performance: a 100,000-cell sheet calculates in full in about 0.4 s, and one edit recalculates in about 30 ms. These were measured on a recent laptop.

```ts
import { FormulaWorkbook } from '@design7/core';

const wb = new FormulaWorkbook();
wb.setSheet('Prices', { A1: 'Widget', B1: '12.5' });
wb.setSheet('Orders', { A1: 'Widget', B1: '4', C1: '=B1*VLOOKUP(A1,Prices!A1:B9,2,FALSE)' });
wb.defineName('Tax', '0.2');
wb.setCell('Orders', 'D1', '=ROUND(C1*(1+Tax),2)');
wb.getDisplay('Orders', 'D1'); // "60"
wb.setCell('Prices', 'B1', '15'); // recalculates C1 and D1 only
```

## Resources & Assignments (`0.6.0`)

Opt-in resources for `createProjectModel()`. Plans without them behave as before.

- `ProjectResource`: `{ id, name?, maxUnits?, hoursPerDay? (8), calendar? }`. Working days in a resource's own `calendar` replace the project's working days. Its holidays are added to the project's.
- `ProjectAssignment`: `{ taskId, resourceId, units? (1), work? }`. `units` is the share of the resource's time, for example `0.5`. `work` is a fixed effort in hours.
- `createProjectModel({ resources, assignments })`:
  - The state carries `resources` and `assignments`.
  - `assign(assignment)`, `unassign(taskId, resourceId)` and `setResources(resources)` are undoable, and they go through `beforeChange` as `assign`, `unassign` and `setResources` changes.
  - Removing a task or a resource also removes its assignments.
- `computeProjectLoad(tasks, { assignments, resources, calendar, … })` computes workload from the assignments, using each resource's units, its `maxUnits` as capacity, and its own calendar. `computeResourceLoad` accepts per-task `assignments` and an `isWorkingFor(resource, unit)` predicate.
- Helpers:
  - `resourceCalendar(resource, projectCalendar)` returns a resource's effective calendar.
  - `assignmentWorkingDays(task, resource, calendar)` counts the days the resource works on the task.
  - `assignmentWork(assignment, task, resource, calendar?)` and `taskWork(task, assignments, resources, calendar?)` return effort in hours.
  - `effortDrivenDays(work, assignments, resources)` returns the working days needed to deliver `work` hours.
  - `resourceName(resource)` returns the resource's display name.

```ts
import { computeProjectLoad, createProjectModel } from '@design7/core';

const project = createProjectModel({
  tasks,
  calendar: { workingDays: [1, 2, 3, 4, 5] },
  resources: [
    { id: 'ada', name: 'Ada', maxUnits: 1 },
    { id: 'lin', name: 'Lin', hoursPerDay: 6, calendar: { workingDays: [1, 2, 3, 4] } },
  ],
});
project.assign({ taskId: 'design', resourceId: 'ada', units: 0.5 });
const { tasks: planned, assignments, resources, calendar } = project.getState();
const load = computeProjectLoad(planned, { assignments, resources, calendar, bucket: 7 });
```

## Charts Canvas, Scales & Financial Engines (`0.7.0`)

- **`buildChartScene(...)` & `renderChartSceneToCanvas(...)`**: Platform-independent HiDPI Canvas 2D + SVG scene graph covering Cartesian, Polar/Radial, Funnel/Pyramid/Sunburst, Sankey/Chord, and Financial OHLC marks.
- **Scales (`createTimeScale`, `createLogScale`, `createOrdinalScale`)**: Continuous UTC/local time ticks, base-10 logarithmic scaling, and band/point ordinal scales.
- **Financial & Indicator Math**: `computeHeikinAshi`, `computeBollingerBands`, `computeVwap`, `computeRsi`, `computeMacd`, `computeStochastic`, `computeAtr`, and `computeFinancialChartModel`.

## Attachments & UploadEngine (`0.7.0`)

- **`AttachmentDoc` (`d7.attachments` v1)**: Shared JSON attachment model (`toAttachmentRef`, `validateAttachmentCandidate`, `formatAttachmentBytes`).
- **`UploadEngine`**: Headless queue orchestrating validation, concurrency limits, XHR/byte progress, pause/resume/cancel/retry, speed/ETA telemetry, and snapshot subscriptions.
- **Built-in Adapters**: `createMockUploadAdapter`, `createFetchUploadAdapter`, `createXhrUploadAdapter`, `createChunkedUploadAdapter`, `createS3PresignedAdapter`, plus `resolveAttachmentIcon` & `EXTENSION_BADGE_MAP`.

## Comments & CommentEngine (`0.7.0`)

- **`CommentDoc` (`d7.comments` v3)**: Portable threaded comment JSON (`migrateCommentDocV2ToV3`, `validateCommentDoc`, `parseCommentDoc`).
- **`CommentEngine`**: Optimistic send, retry/discard offline queue, per-anchor drafts (`anchorDraftKey`), reaction toggles, delete tombstones, real-time merge/conflict handling, incremental text-anchor rebasing + orphan detection (`rebaseAnchorsOnTextChange`), and mention ranking (`rankMentionCandidates`).
- **Adapters**: `createInMemoryCommentAdapter`, `createRestCommentAdapter`, `createBroadcastCommentAdapter`.


## Navigation Tree & Motion (`0.10.0`)

- **`NavNode`**: One plain-data shape for navigation: `id`, `label`, `icon`, `badge`, `href`, `description`, `disabled` and `children`. The Sidebar, mega menu, admin layout and mobile drill-down menus read the same tree.
- **Reading the tree**: `navDepth`, `flattenNav`, `navLeaves`, `findNavPath` (also the breadcrumb trail), `findNavPathByHref` (exact match first, then the longest parent path, so `/orders/42` keeps Orders active) and `navAncestorIds` (the groups to keep open).
- **Shaping the tree**: `pruneNav` drops nodes you do not want and the groups they leave empty, `filterNav` searches labels and descriptions and keeps the parents of each hit.
- **Narrow screens**: `navDrillView(nodes, trail)` returns the items to list, the header title and whether a back button is needed.
- **Mega menu**: `navToMegaMenu` and `megaMenuToNav` convert between the tree and `MegaMenuItem[]`.
- **`MOTION_DURATIONS` and `MOTION_EASINGS`**: The duration scale (100, 200, 300, 500 ms) and the standard, enter and exit curves behind the `--d7-duration-*` and `--d7-ease-*` tokens.

## Sheet editing

- `createEditSession({ adapter, onApply, beforeChange?, getVersion?, onRejected?, undoLimit? })`: `apply`, `undo`, `redo`, `retry`, `resolve`, `getState`, `subscribe`.
- `createRestEditAdapter({ url, batch?, headers?, fetch? })`.

## HTML cleaning

- `sanitizeHtml(html)` removes scripts, event handlers, unsafe addresses and unknown markup.
- `sanitizePastedHtml(html, options?)` also drops source styles, classes and `data-` attributes.
