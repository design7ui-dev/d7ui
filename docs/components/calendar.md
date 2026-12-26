# Calendar

An inline month calendar for picking a single date or a range. It renders an accessible grid (`role="grid"` named after the month, one `row` per week, a `gridcell` per day), and is the same calendar `DatePicker`, `DateRangePicker` and `DateTimePicker` open.

```tsx
import { Calendar } from '@design7/react';

<Calendar aria-label="Delivery date" value={date} onChange={setDate} min="2026-12-01" max="2026-12-31" />

<Calendar mode="range" rangeValue={range} onRangeChange={setRange} />
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `mode` | `'single' \| 'range'` | Default `'single'` |
| `value` / `defaultValue` / `onChange` | `string \| null` (ISO `YYYY-MM-DD`) | Single mode |
| `rangeValue` / `defaultRangeValue` / `onRangeChange` | `DateRangeValue` | Range mode |
| `min` / `max` | `string` (ISO) | Selectable bounds |
| `showFooter` | `boolean` | Footer with a Today shortcut (default `true`) |
| `weekStartsOn` | `0 \| 1` | Week starts on Sunday (default) or Monday (0.14.0) |
| `markedDates` | `readonly string[]` | ISO days shown with a dot (0.14.0) |

In `'range'` mode, hovering days highlights the live range preview between start and end caps. Day buttons are labelled with the full date (for example "Thursday, December 10, 2026"). Select a day in tests with its `data-iso` attribute.

## Keyboard

| Keys | Behaviour |
| --- | --- |
| Arrow keys | One day (`Left` / `Right`) or one week (`Up` / `Down`); one tab stop for the grid |
| `Home` / `End` | First / last day of the week |
| `Page Up` / `Page Down` | Previous / next month; with `Shift`, previous / next year |
| `Enter` / `Space` | Select the focused day |
