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
| `events` | `SchedulerEvent[]` | Required. `id`, `title`, `date`, optional `endDate`, `startTime`, `endTime`, `variant`, `resourceId`, `recurrence` |
| `date` / `defaultDate` / `onDateChange` | `string` (ISO) | Visible period |
| `view` / `defaultView` / `onViewChange` | `'month' \| 'week' \| 'day' \| 'agenda'` | Visible layout |
| `onEventClick` | `(event) => void` | An event was activated |
| `onSlotClick` | `(isoDate) => void` | A day was activated |
| `maxEventsPerCell` | `number` | Month view: events shown before "+N more" (default 3) |
| `onMoreClick` | `(isoDate, hiddenEvents) => void` | "+N more" activated |
| `gridStartHour` / `gridEndHour` | `number` | Visible hours in week and day views |
| `onEventMove` | `(eventId, newDate, newStartTime?) => void` | Event dragged to a new slot |
| `resources` | `SchedulerResource[]` | One column per resource in day and week views |

## Keyboard

| Keys | Behaviour |
| --- | --- |
| Arrow keys | Month view: move by a day or a week (one tab stop for the grid) |
| `Home` / `End` | First / last day of the week; with `Ctrl`, first / last day of the grid |
| `Page Up` / `Page Down` | Previous / next month (or week, day or agenda period) |
| `Enter` / `Space` | On a day: `onSlotClick`. On an event: `onEventClick` |
