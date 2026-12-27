# Planning & Boards

Boards, schedules, timelines and calendars built for touch. A phone has no dragging, so moving is done with buttons, sheets and screen reader actions. Every component below is exported from `@design7/react-native`, and runs live in a phone frame in the [React Native demo](https://d7ui.com/react-native/components/react-native/planning).

::: info Version 0.x
`@design7/react-native` is published on npm under the `latest` tag. It is still a 0.x package, so APIs may change between minor releases.
:::

<RnPhone example="rn-kanban" page="planning" title="Planning & Boards on a phone" />

## Kanban

A board of columns and cards. Each card has a Move button that opens a sheet of columns.

```tsx
<Kanban
  columns={[{ key: 'todo', title: 'To do' }, { key: 'doing', title: 'Doing', wipLimit: 2 }, { key: 'done', title: 'Done' }]}
  cards={cards}
  onCardMove={(id, column) => move(id, column)}
  showFilterBar
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `KanbanColumn[]` | — | Column key, title and optional `wipLimit`. |
| `cards / defaultCards` | `KanbanCard[]` | — | Each card has `columnKey`, `title` and optional `description`, `labels`, `cover` (image address), `priority`, `dueDate`, `assignees` or `assignee`, `checklist`, `blocked`. |
| `onCardMove / onCardReorder` | `function` | — | Called from the Move sheet and the screen reader actions. |
| `onCardPress / onAddCard` | `function` | — | Open your own detail view, or add a card. |
| `showFilterBar` | `boolean` | `false` | Search field above the board. |
| `maxCardsPerColumn` | `number` | — | Cards shown before a Show all button. |

**Accessibility**

- Each card reads as one sentence: reference, title, priority, due state, people and checklist.
- A column over its limit says so in words, not only in colour.
- Move is a button and an accessibility action; moves are announced.

## Scheduler

Day, week, month, timeline and agenda views, recurring events and resources. Events move with Earlier and Later buttons.

```tsx
<Scheduler events={events} defaultView="week" defaultDate="2026-03-10"
  onEventMove={(id, date, start) => update(id, date, start)} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `events` | `SchedulerEvent[]` | — | Title, date, optional `startTime`, `endTime`, `endDate`, `resourceId` and `recurrence`. |
| `view / defaultView / onViewChange` | `SchedulerView` | `agenda` | `'agenda'`, `'day'`, `'week'`, `'month'` or `'timeline'` (one row per resource, time runs sideways). |
| `date / defaultDate / onDateChange` | `string` | today | Shown day as `YYYY-MM-DD`. |
| `onEventPress / onSlotPress` | `function` | — | An event or a day was pressed. |
| `onEventMove` | `(id, date, start?, details?) => void` | — | Adds Move, Earlier and Later to events. |
| `resources` | `SchedulerResource[]` | — | Rooms or people; events carry a `resourceId`. |

**Accessibility**

- Each event reads title, time and resource.
- Moving an event is announced.

## Gantt

Tasks on a timeline with dependencies, milestones, parent roll-up and a critical path. Pressing a task opens a detail sheet.

```tsx
<Gantt tasks={tasks} defaultZoom="week" criticalPath="auto"
  onTaskUpdate={(id, start, length) => update(id, start, length)} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tasks` | `GanttTask[]` | — | `id`, `name`, `start`, `duration`, optional `parentId`, `dependencies`, `progress`, `status`, `milestone`. |
| `zoom / defaultZoom / onZoomChange` | `day | week | month` | `week` | Timeline scale. |
| `criticalPath` | `'manual' | 'auto'` | `manual` | Find the critical path from the dependencies. |
| `onTaskPress / onTaskUpdate / onCollapse` | `function` | — | Press, change start and length from the sheet, collapse a parent. |
| `height / nameWidth` | `number` | `420` / `132` | Chart height and name column width. |

**Accessibility**

- Each task reads as a sentence with status, dates and dependencies.
- Status is a word as well as a colour.

## Calendar

A month grid to pick one day or a range.

```tsx
<Calendar mode="range" rangeValue={range} onRangeChange={setRange} weekStart={1} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `single | range` | `single` | One day or a start and an end. |
| `value / onChange` | `string | null` | — | Single day as `YYYY-MM-DD`. |
| `rangeValue / onRangeChange` | `CalendarRange` | — | Start and end, as a pair. |
| `min / max / weekStart` | `string / string / 0 | 1` | — / — / `0` | Limits and first column. |

**Accessibility**

- Each day is a 44 point button read as a full date.
- The start, end and days between are said in words.

## Timeline

Events in order, each with a status mark and word, a time and a detail.

```tsx
<Timeline items={[{ id: '1', title: 'Order placed', timestamp: '9:02', status: 'success' }]} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `TimelineItem[]` | — | `id`, `title`, optional `description`, `timestamp` and `status`. |

**Accessibility**

- Status is a mark and a word, never colour alone.

## Dashboards, Spreadsheets & Inline Charts (`0.11.0`)

- **`DashboardLayout` & `DashboardGrid`:** Responsive 12-column card dashboard with fold, expand-to-sheet, loading/error/empty states, and Move up/down reordering (`panels`, `editable?`, `onOrderChange?`).
- **`Spreadsheet`:** Multi-sheet formula grid (`rows?`, `cols?`, `value?`, `defaultValue?`, `sheets?`, `formats?`) powered by `@design7/core`.
- **`Sparkline` & `Gauge` (`@design7/react-native/charts`):** Inline `line` / `area` / `bar` / `winloss` sparklines and `radial` / `bullet` / `linear` gauges with target markers.

## Kanban on the platform looks (`0.11.0`)

On the iOS and Android looks, cards follow the platform shape and each card has a visible more button.

- **Drag:** press and hold a card to lift it, then drag it to another column or position. `onCardMove(cardId, toColumnKey)` and `onCardReorder(cardId, columnKey, newIndex)` report the drop. Columns also page by swiping, and the column switcher stays available. Screen readers announce lifting and the drop position.
- **Card menu:** `onCardEdit` adds an Edit row and `onCardDelete` adds a Delete row in the danger colour. Ask for confirmation in your delete handler.
- `onCardPress` opens your own detail view; `onAddCard`, `showFilterBar` and `maxCardsPerColumn` work as before.
