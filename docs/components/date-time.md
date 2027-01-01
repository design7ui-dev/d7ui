# Date & Time

## `DatePicker`

ISO `YYYY-MM-DD` date input with a portaled calendar popup and min/max date constraints.

```tsx
import { DatePicker } from '@design7/react';

<DatePicker
  label="Start Date"
  min="2026-01-01"
  max="2026-12-31"
  showClearButton
  onChange={(iso) => setStartDate(iso)}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string \| null` | — | ISO date string (`YYYY-MM-DD`) |
| `onChange` | `(value: string \| null) => void` | — | Date change callback |
| `min` / `max` | `string` | — | Minimum and maximum selectable `YYYY-MM-DD` dates |
| `showClearButton` | `boolean` | — | Show clear button |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control height scale |
| `label` / `placeholder` / `helperText` / `error` | `string` | — | Field metadata |
| `disabled` / `readOnly` / `required` | `boolean` | `false` | Input flags |


Since 0.14.0, `DatePicker` and `DateRangePicker` take `weekStartsOn?: 0 | 1` (Sunday or Monday) and `markedDates?: readonly string[]` (a dot on days with events). `DateRangePicker` also takes `presets?: { label, range }[]`, shown above the calendar.

## `TimePicker`

24-hour (`HH:mm`) time input with manual parsing (`24h` and `12h`), min/max bounds, and a portaled slot dropdown.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string \| null` | `null` | Time string in `HH:mm` format |
| `onChange` | `(value: string \| null) => void` | — | Change callback |
| `min` / `max` | `string` | — | Minimum and maximum `HH:mm` bounds |
| `step` | `number` | `30` | Minutes interval for dropdown slots |
| `format` | `'12h' \| '24h'` | `'24h'` | Display format |
| `showClearButton` | `boolean` | `false` | Show clear icon |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control height scale |


## `Calendar`, `DateRangePicker` & `DateTimePicker`

- **`Calendar`:** Inline single or range calendar (`mode?: 'single' | 'range'`, `value?`, `defaultValue?`, `onChange?`, `rangeValue?`, `defaultRangeValue?`, `onRangeChange?`, `min?`, `max?`, `showFooter?`).
- **`DateRangePicker`:** Popover range selector (`value?: [string | null, string | null]`, `defaultValue?`, `onChange?`, `min?`, `max?`, `showClearButton?`, `size?`, `label?`). Supports `ArrowDown` open, fit-content popup sizing (`matchAnchorWidth`), calendar arrow navigation, and `Escape` close with trigger focus return.
- **`DateTimePicker`:** Combined calendar + time-slot picker (`value?: string | null` `YYYY-MM-DDTHH:mm`, `displayFormat?` for the date part such as `DD/MM/YYYY`, `defaultValue?`, `onChange?`, `min?`, `max?`, `step?`, `showClearButton?`, `size?`, `label?`). Supports `Tab` between calendar and time list, `ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter` on time slots, and `Escape` close.

## Date input mask

`<DatePicker mask displayFormat="DD/MM/YYYY" />` adds the separators while digits are typed (Angular `[mask]="true"`).

## Typing date and time

`mask` on `DateTimePicker` and `DateRangePicker` lets the value be typed, adding the separators as the digits go in. `openOnFocus` opens the panel when focus reaches the field.

## Month names and buttons (0.18.0)

`displayFormat` understands `MMM` and `MMMM`, when showing and when typing. The date picker's `showCalendarButton`, `showTodayButton` and `showFooterClear` switch those parts off.
