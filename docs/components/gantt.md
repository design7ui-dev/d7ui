# Gantt

A project-planning Gantt chart: a task grid on the left, a scrollable timeline on the right, with summary bars, dependencies, baselines, a working calendar, a task editor and undo/redo. `Gantt` is fully **controlled**: it never changes your data. It calls back with what the user did, and you update your own task list.

<div class="shot-light">

![Gantt with a task grid, a weekly timeline, summary bars, a milestone and dependency arrows (light theme)](/images/gantt-light.png)

</div>
<div class="shot-dark">

![The same Gantt in the dark theme](/images/gantt-dark.png)

</div>

```tsx
import { Gantt, useUndoableState, type GanttTask } from '@design7/react';

const history = useUndoableState<GanttTask[]>([
  { id: 'p1', name: 'Discovery', start: 0, duration: 1, startDate: '2026-03-02' },
  { id: 'a', parentId: 'p1', name: 'Interviews', start: 0, duration: 1, startDate: '2026-03-02', endDate: '2026-03-06', progress: 100 },
  { id: 'b', parentId: 'p1', name: 'Sign-off', start: 0, duration: 1, startDate: '2026-03-06', endDate: '2026-03-11', dependencies: ['a'] },
]);

<Gantt
  aria-label="Project plan"
  tasks={history.value}
  zoom="week"
  height={460}
  rollups
  calendar={{ holidays: ['2026-04-03'] }}
  onTaskEdit={(id, patch) => history.set(p => p.map(t => (t.id === id ? { ...t, ...patch } : t)))}
  onDependencyAdd={(pred, succ) =>
    history.set(p => p.map(t => (t.id === succ ? { ...t, dependencies: [...(t.dependencies ?? []), pred] } : t)))}
  onDependencyRemove={(pred, succ) =>
    history.set(p => p.map(t => (t.id === succ ? { ...t, dependencies: (t.dependencies ?? []).filter(d => d !== pred) } : t)))}
  onUndo={history.undo}
  onRedo={history.redo}
  canUndo={history.canUndo}
  canRedo={history.canRedo}
/>
```

## Tasks

Give tasks `startDate` / `endDate` (ISO `YYYY-MM-DD`, end exclusive) for a real calendar axis, or numeric `start` / `duration` for a unit axis (`Day 1`, `Wk 3`…). Tasks are listed parent-first; set `parentId` to nest them. Parent (summary) tasks take their dates from their sub-tasks.

| `GanttTask` field | Type | Description |
| --- | --- | --- |
| `id`, `name` | `string` | Required identity and label |
| `start`, `duration` | `number` | Numeric schedule, in timeline units |
| `startDate`, `endDate` | `string` | ISO dates; override `start` / `duration` |
| `progress` | `number` | 0–100. Parents without one roll up a duration-weighted % from their sub-tasks |
| `status` | `'planned' \| 'in-progress' \| 'completed' \| 'at-risk'` | Bar colour; derived from progress when omitted |
| `parentId` | `string` | Nests the task under a parent |
| `dependencies` | `string[]` | Predecessor ids |
| `dependencyOptions` | `Record<predId, { type?, lag? }>` | Link type (`'FS'` default, `'SS'`, `'FF'`, `'SF'`) and lag in days (negative = lead) per predecessor |
| `constraintType`, `constraintDate` | `'SNET' \| 'MSO' \| 'FNLT'`, ISO date | Start no earlier than, must start on, finish no later than (date mode) |
| `milestone` | `boolean` | Draws a diamond |
| `criticalPath` | `boolean` | Highlights the bar |
| `group`, `assignee` | `string` | Phase label and owner |
| `baselineStartDate`, `baselineEndDate` (or `baselineStart`, `baselineDuration`) | | Draws the baseline bar behind the task |

A task marked `unscheduled`, or a record with neither `start` nor `startDate`, keeps its row but has no bar or dates and stays out of the timeline (0.18.0).

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tasks` | `GanttTask[]` | — | Task list |
| `zoom` | `'day' \| 'week' \| 'month' \| 'quarter' \| 'year'` | `'month'` | Timeline zoom |
| `density` | `'comfortable' \| 'compact'` | `'comfortable'` | Compact vs standard row height |
| `virtualizeRows` | `boolean` | `true` | Windowed row rendering when visible tasks exceed 60 |
| `showGrid` | `boolean` | `true` | Show the left task grid |
| `gridWidth` | `number` | `400` | Maximum initial grid width in px. Until you drag the divider, the grid takes at most about 42% of the component |
| `height` | `number \| string` | `420` | Overall height |
| `todayMarker` | `number` | — | Timeline offset of the "today" line |
| `resourceCapacity` | `Record<string, number>` | full time for everyone | Capacity per resource for the workload histogram, for example `{ Lena: 0.5 }` for half time |
| `todayDate` | `string` | current date | Status date (`YYYY-MM-DD`) for the today line in date mode. The line is hidden when the date is outside the timeline |
| `rollups` | `boolean` | `false` | Draw a collapsed parent's sub-tasks as small bars and diamonds on its summary row |
| `calendar` | `GanttCalendar` | — | Working calendar (date mode); see below |
| `timeRanges` | `GanttTimeRange[]` | — | Shaded, optionally labelled date bands (date mode); see below |
| `criticalPath` | `'manual' \| 'auto'` | `'manual'` | `'auto'` derives the critical path (zero-slack tasks) from the dependency network instead of the `criticalPath` flags |
| `persistKey` | `string` | — | Saves column widths, visible columns and Fit zoom in `localStorage` under this key |
| `exportable` | `boolean` | `true` | Shows the Export menu |
| `totalUnits`, `unitLabel` | `number`, `string` | — | Numeric-axis length and label |

## Callbacks

Each callback turns on its feature; leave it out and the feature is hidden.

| Prop | Signature | Enables |
| --- | --- | --- |
| `onTaskClick` | `(task) => void` | Click a bar |
| `onTaskUpdate` | `(id, newStart, newDuration) => void` | Drag, resize and inline Start / Duration editing |
| `onTaskNameChange` | `(id, name) => void` | Inline name editing |
| `onTaskEdit` | `(id, patch: GanttTaskPatch) => void` | Task editor dialog (double-click a bar, or "Edit task…") |
| `onTaskAdd` | `(refId, 'above' \| 'below' \| 'child') => void` | Context-menu "Add task" |
| `onTaskDelete`, `onTaskIndent`, `onTaskOutdent` | | Context-menu actions |
| `onDependencyAdd` | `(predecessorId, successorId) => void` | Drag the handle on a bar's right end onto another bar. Self-links, duplicates and cycles are blocked first |
| `onDependencyRemove` | `(predecessorId, successorId) => void` | Click an arrow, then "Remove dependency" |
| `onUndo`, `onRedo`, `canUndo`, `canRedo` | | Toolbar buttons and Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z (Ctrl+Y) |
| `onCollapse` | `(id, collapsed) => void` | Reports expand / collapse |
| `onSelectionChange` | `(ids: string[]) => void` | Reports click, Ctrl/Cmd-click, Shift-click and Shift+arrow selection |
| `onTaskMove` | `(id, refId, 'above' \| 'below' \| 'child') => void` | Drag a row's grip to reorder or re-parent it |

`GanttTaskPatch` holds any `GanttTask` field except `id`; merge it with `{ ...task, ...patch }`.

## Working calendar

```tsx
<Gantt calendar={{ workingDays: [1, 2, 3, 4, 5], holidays: ['2026-12-25'] }} tasks={tasks} />
```

| `GanttCalendar` field | Type | Default | Description |
| --- | --- | --- | --- |
| `workingDays` | `number[]` | `[1, 2, 3, 4, 5]` | Working weekdays, 0 = Sunday |
| `holidays` | `string[]` | — | Non-working ISO dates |

Non-working days are shaded, and Duration is shown and edited in **working days**: entering 5 starting on a Thursday ends the following Wednesday. Dragging or resizing a bar snaps it to the calendar: it starts on a working day and ends after one.

## Time ranges

```tsx
<Gantt timeRanges={[{ name: 'Code freeze', startDate: '2026-04-13', endDate: '2026-04-18', color: '#d97706' }]} tasks={tasks} />
```

| `GanttTimeRange` field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Optional key |
| `name` | `string` | Label shown at the top of the band |
| `startDate` | `string` | ISO start date (inclusive) |
| `endDate` | `string` | ISO end date (exclusive); defaults to one day |
| `color` | `string` | Any CSS colour; defaults to the accent colour |

## Scheduling

Dependencies draw arrows and can drive dates. Four link types are supported, each with an optional lag: finish-to-start (`FS`), start-to-start (`SS`), finish-to-finish (`FF`) and start-to-finish (`SF`). Click an arrow to change its type or lag, or edit them in the task editor's Predecessors tab.

Gantt does not change your data, so scheduling is a pure helper you call when tasks change:

```tsx
import { scheduleTasks, computeCriticalPath, findScheduleConflicts } from '@design7/react';

const next = scheduleTasks(tasks, { calendar, asap: false });
```

| Helper | Returns |
| --- | --- |
| `scheduleTasks(tasks, { calendar?, asap? })` | A new task list with start/end dates moved so every link and constraint holds. Tasks are only pushed later unless `asap` is `true`. With a `calendar`, tasks keep their length in working days and start on working days |
| `computeCriticalPath(tasks)` | `Set` of ids with zero total slack; parents are critical when a sub-task is |
| `findScheduleConflicts(tasks)` | `Map` of task id to messages, such as a start before a predecessor allows or a missed constraint. Gantt outlines these bars and lists them in the tooltip |

## Selection and reordering

Click a row to select it, Ctrl/Cmd-click to toggle, Shift-click to select a range, and Shift+Up / Down to extend with the keyboard. Delete removes every selected task once (a selected parent covers its sub-tasks). Set `onTaskMove` to show a grip on each row for drag-to-reorder: drop above, below or onto a row to make the task its child.

## Grid columns and zoom

The grid takes at most about 42% of the component until you drag the divider, and the Task column shrinks first so Start, Duration and % stay readable. The toolbar is grouped: history, navigation (Today, Expand / Collapse all), view (Tasks / Resources) and output (Export, Columns), with the zoom buttons on the right. Summary bars are drawn as a soft grey bracket, and the today line is a thin line with a flag on the timeline header.

Drag a column header edge to resize it. The **Columns** menu shows or hides Start, End, Duration, % and Assignee. **Fit** scales the timeline so the whole schedule fits the width. Set `persistKey` to keep these choices between visits.

## Resource view

When tasks have an `assignee`, a **Tasks / Resources** switch appears. The resource view shows one row per assignee with their tasks laid out on the timeline. Overlapping tasks stack and are outlined in red, and the row shows how many are scheduled at once. Tasks with no assignee are grouped under "Unassigned".

### Workload histogram

<div class="shot-light">

![Resources view with a workload histogram under each person; one resource is over capacity and drawn in red (light theme)](/images/gantt-workload-light.png)

</div>
<div class="shot-dark">

![The same Resources view in the dark theme](/images/gantt-workload-dark.png)

</div>

Under each resource's tasks the Resources view draws a workload histogram: one bar per day, week or month (following the zoom), as tall as the busiest day in it, drawn against a dashed capacity line. Bars turn red where the load is above the resource's capacity, and the row header reports the number of days over capacity (or the peak). The histogram is also exposed to assistive technology as an image with a text summary.

- A task needs `allocation` of its assignee's time while it runs. The default is `1` (100%); use `0.5` for a task that takes half a person's day. The task editor has an **Allocation (%)** field next to Assignee; it is only stored when it differs from 100%.
- Set `resourceCapacity` for part-time resources. Everyone else is full time.
- Only working days carry load, so weekends, holidays and the working calendar are respected.
- A task assigned to several people (`assignee: 'Ada, Grace'`) appears in each person's row and counts toward each person's load. Summary tasks and milestones carry no load.

The same numbers are available without a UI from `@design7/core`:

```ts
import { computeProjectLoad } from '@design7/core';

const loads = computeProjectLoad(tasks, { calendar, capacity: { Lena: 0.5 }, bucket: 7 });
// [{ resource: 'Ada', capacity: 1, peak: 2, overallocatedUnits: 3, buckets: [{ start: 0, units: 7, load: 2 }, ...] }]
```

`computeResourceLoad(tasks, options)` does the same for tasks that already use timeline offsets.

## Export

The **Export** menu offers:

- **CSV:** the task table (WBS, name, dates, duration, progress, status, assignee, predecessors).
- **PNG image:** the task table and timeline, including bars, dependency arrows, time ranges and the today line.
- **Print / PDF:** prints the chart; choose "Save as PDF" in the print dialog.

## Project model

`useProjectModel` (React) holds the whole plan for you: the task tree, dependencies, working calendar, automatic rescheduling and undo history. Spread `ganttProps` onto the Gantt and every interaction (drag, keyboard move, inline rename, add, delete, move, indent, outdent, link, unlink, undo, redo) is handled.

```tsx
import { Gantt, useProjectModel } from '@design7/react';

function Plan() {
  const project = useProjectModel({
    tasks,                                   // GanttTask[]
    calendar: { holidays: ['2027-03-29'] },  // optional working calendar
  });

  return <Gantt {...project.ganttProps} aria-label="Delivery plan" rollups criticalPath="auto" />;
}
```

The Angular equivalent is `createProjectState`, which exposes signals and one handler per output:

```ts
protected readonly project = createProjectState({ tasks, calendar: { holidays: ['2027-03-29'] } });
```

```html
<d7-gantt
  [tasks]="project.tasks()" [calendar]="project.calendar()" [editable]="true"
  [showUndoRedo]="true" [canUndo]="project.canUndo()" [canRedo]="project.canRedo()"
  (undoClick)="project.undo()" (redoClick)="project.redo()"
  (taskUpdate)="project.taskUpdate($event)" (taskNameChange)="project.taskNameChange($event)"
  (taskEdit)="project.taskEdit($event)" (taskAdd)="project.taskAdd($event)"
  (taskDelete)="project.taskDelete($event)" (taskMove)="project.taskMove($event)"
  (taskIndent)="project.taskIndent($event)" (taskOutdent)="project.taskOutdent($event)"
  (dependencyAdd)="project.dependencyAdd($event)" (dependencyRemove)="project.dependencyRemove($event)" />
```

Both are thin wrappers over `createProjectModel` from `@design7/core`, which has no UI dependency, so the same plan logic can run outside a component (for example in a service or a test). Its options are `tasks`, `calendar`, `asap`, `defaultStart`, `defaultDuration` (days for a newly added dated task, default `3`) and `historyLimit` (default `100`). The model exposes `getState()` (`tasks`, `calendar`, `canUndo`, `canRedo`), `subscribe(listener)`, and the actions `rename`, `update`, `edit`, `add` (returns the new task id), `remove`, `move`, `indent`, `outdent`, `link`, `unlink`, `setTasks(tasks, calendar?)` (replaces the plan and optionally its calendar as one undoable step), `undo` and `redo`. Removing a task also removes its sub-tasks and any dependency that pointed at them, and a task cannot be moved into its own sub-tree.

## Importing a project plan

`parseProjectXml(xml)` reads a plan exported in the MSPDI XML format (`.xml`) and returns `{ name, tasks, calendar, warnings }`. Pass the result to a project model with `setTasks`; the import is one undo step.

```tsx
import { parseProjectXml, useProjectModel } from '@design7/react';

const project = useProjectModel({ tasks: [] });

async function onFile(file: File) {
  const { tasks, calendar, warnings } = parseProjectXml(await file.text());
  project.model.setTasks(tasks, calendar);
  if (warnings.length > 0) console.warn(warnings);
}
```

It imports:

| In the file | Becomes |
| --- | --- |
| Task outline (`OutlineLevel`) | `parentId` hierarchy |
| Start, finish, duration | `startDate`, `endDate` (the last working day is converted to the model's exclusive end date) and `duration` in working days |
| Percent complete | `progress` and `status` |
| Milestones | `milestone: true` |
| Predecessor links | `dependencies` and `dependencyOptions` (type `FS`, `SS`, `FF`, `SF` and lag in days) |
| Constraints | `constraintType` and `constraintDate` for start-no-earlier-than, must-start-on and finish-no-later-than |
| First baseline | `baselineStartDate`, `baselineEndDate` |
| Resource assignments | `assignee` (several resources are joined with commas) |
| Base calendar | `calendar` with `workingDays` and `holidays` |

The project summary row and empty rows are skipped. Constraints the Gantt does not support, links to tasks that are not in the file, and over-long calendar exceptions are reported in `warnings` rather than failing the import. A file that is not a project XML export throws an `Error`. Binary `.mpp` files are not supported: export the plan as XML first.

## Undo / redo

`useUndoableState(initial, limit = 100)` is `useState` with history. It returns `{ value, set, undo, redo, canUndo, canRedo }`; pass those straight to the `Gantt` undo props, as in the example above.

## Interactions

- **Hover** a bar for a tooltip with dates, duration, progress, assignee, predecessors and baseline variance.
- **Keyboard:** focus the Gantt, then Up / Down / Home / End move the selected row, Left / Right collapse and expand a parent (Left on a child selects its parent), Enter or F2 edits the name (or opens the task editor when only `onTaskEdit` is set), and Delete calls `onTaskDelete`.
- **Right-click** a row or bar for the context menu.
- **Double-click** a bar for the task editor (General, Predecessors and Baseline tabs).
- **Keyboard move and resize:** focus a bar, then Alt+Left / Right moves it by one unit and Alt+Shift+Left / Right changes its length. Changes go through `onTaskUpdate` and respect the working calendar.
- **Drag** a bar to move it, or its ends to resize it, when `onTaskUpdate` is set, or drag a bar link handle to connect a dependency (`Escape` cancels link preview).
  Dragging near the left or right edge of the timeline scrolls it automatically.
- **Resize grid columns** by dragging the right edge of a column header. When the columns are wider than the grid panel, the grid scrolls horizontally; drag the divider to change the panel width. The divider has a visible grip and is keyboard operable: focus it and press Left or Right.
- **Drag feedback:** while you drag a bar, a badge above it shows its length and, without a working calendar, its start date.

## Moving a task without dragging

Select a task, then use **Move task** in the toolbar: Move earlier, Move later, Shorter or Longer. Alt+Arrow keys do the same from a focused bar.

## Accessibility

The task list is exposed as an ARIA `grid` (`aria-label="Task list"`) with `row`, `columnheader` and `gridcell` roles, and the Gantt itself is a labelled region: pass `aria-label` to name it. It is keyboard operable (see Interactions), shows a visible focus ring, and meets WCAG 2.2 AA contrast in the Light and Dark themes.

## Columns, templates and methods

`columns` chooses the grid columns (`field`, `header`, `width`, `visible`, `render`). `renderTaskbar`, `renderLabel`, `renderTooltip` and `taskbarClass` change the bars; Angular uses the `d7GanttCell`, `d7GanttTaskbar`, `d7GanttLabel` and `d7GanttTooltip` templates.

```html
<d7-gantt [tasks]="tasks" [columns]="columns">
  <ng-template d7GanttTaskbar let-task>{{ task.progress }}%</ng-template>
</d7-gantt>
```

React takes an `apiRef`; Angular exposes the same methods on the component: `expandAll`, `collapseAll`, `scrollToDate`, `nextTimeSpan`, `previousTimeSpan`, `refresh`, `clearSelection`, `getExportData`, `csvExport` and `pdfExport`. `getExportData` returns the columns and rows to pass to `@design7/excel-export` for an `.xlsx` file.

## Checking changes and fixed columns

`beforeEdit` runs before the user starts to edit a task or drag its bar, and `beforeSave` before a change is reported. Return `false` to stop it. A column with `resizable: false` keeps its width.

## Editing, paging and row height (0.18.0)

- The grid edits start, end, duration and progress. Changing the start date keeps the number of working days.
- `pageSize` adds a pager that keeps sub-tasks with their parent. For server paging, pass `totalRows` and `page`, and follow `onPageChange` and `onPageSizeChange`.
- `wrapText` lets task names take two lines, and `rowHeight` sets the row height.
