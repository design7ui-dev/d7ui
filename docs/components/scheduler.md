# Scheduler

A month, week, day and agenda event calendar. `Scheduler` is controlled by `date` and `view` (or uncontrolled with `defaultDate` and `defaultView`) and never changes your events: it calls back and you update your list.

```tsx
import { Scheduler, type SchedulerEvent, type SchedulerView } from '@design7/react';

const [view, setView] = useState<SchedulerView>('month');
const events: SchedulerEvent[] = [
  { id: 'e1', title: 'Stand-up', date: '2026-12-07', startTime: '09:30', endTime: '09:45', variant: 'info' },
];

<Scheduler
  aria-label="Team calendar"
  events={events}
  defaultDate="2026-12-07"
  view={view}
  onViewChange={setView}
  maxEventsPerCell={3}
  onEventClick={ev => openEditor(ev.id)}
  onSlotClick={iso => createEventOn(iso)}
/>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `events` | `SchedulerEvent[]` | Required. `id`, `title`, `date`, optional `endDate`, `startTime`, `endTime`, `variant`, `resourceId`, `recurrence`, `rrule`, `exdates` |
| `date` / `defaultDate` / `onDateChange` | `string` (ISO) | Visible period |
| `view` / `defaultView` / `onViewChange` | `'month' \| 'week' \| 'day' \| 'timeline' \| 'agenda'` | Visible layout (`'timeline'` is enabled in `@design7/angular` when `resources` are passed) |
| `onEventClick` | `(event) => void` | An event was activated |
| `onSlotClick` | `(isoDate) => void` | A day was activated |
| `maxEventsPerCell` | `number` | Month view: events shown before "+N more" (default 3) |
| `onMoreClick` | `(isoDate, hiddenEvents) => void` | "+N more" activated |
| `gridStartHour` / `gridEndHour` | `number` | Visible hours in week, day, and timeline views |
| `allowEventDrag` / `onEventMove` / `eventMove` | `boolean` / handler | Drag timed or timeline events across hours, days, and resources |
| `allowEventResize` / `eventResize` | `boolean` / handler | Resize event duration in 15-minute increments (`@design7/angular`) |
| `resources` | `SchedulerResource[]` | Resource columns in Day/Week views and rows in Timeline view |

## Recurring events

The `recurrence` field (`{ type: 'daily' | 'weekly' | 'monthly', interval?, count? }`) repeats an event in the Scheduler.

For full iCalendar rules, use the recurrence engine in `@design7/core` (0.6.0). It supports BYDAY with ordinals such as the second Tuesday, BYMONTHDAY, BYSETPOS and UNTIL. It also handles "this occurrence / this and following / all" edits, and `.ics` import and export. Expand only the visible range and pass the occurrences to the Scheduler as events:

```ts
import { expandRecurrence, parseRRule } from '@design7/core';

const { rule } = parseRRule('FREQ=MONTHLY;BYDAY=2TU;COUNT=12');
const series = { start: Date.UTC(2027, 1, 9, 14), duration: 3_600_000, rule };
const events = expandRecurrence(series, Date.UTC(2027, 1, 1), Date.UTC(2027, 2, 1)).map((o) => ({
  id: `review-${o.recurrenceId}`,
  title: 'Monthly review',
  date: new Date(o.start).toISOString().slice(0, 10),
  startTime: new Date(o.start).toISOString().slice(11, 16),
  endTime: new Date(o.end).toISOString().slice(11, 16),
}));
```

See [Recurring Events](/api/core#recurring-events-0-6-0) for the full API.

## Keyboard

| Keys | Behaviour |
| --- | --- |
| Arrow keys | Month view: move by a day or a week (one tab stop for the grid) |
| `Home` / `End` | First / last day of the week; with `Ctrl`, first / last day of the grid |
| `Page Up` / `Page Down` | Previous / next month (or week, day, timeline or agenda period) |
| `Alt + Arrow Up / Down` | In Day/Week/Timeline (`@design7/angular`): shift time by 15m or move across resource rows |
| `Alt + Arrow Left / Right` | In Day/Week/Timeline (`@design7/angular`): move across days/resources or 15m timeline steps |
| `Shift + Alt + Arrow` | In Day/Week/Timeline (`@design7/angular`): resize end time by 15m |
| `Escape` | Cancel an active pointer drag or resize without changing the event |
| `Enter` / `Space` | On a day: `onSlotClick`. On an event: `onEventClick` |
