# Pickers, Overlays & Tabs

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

## `Dialog`

Accessible modal dialog rendered in a portal with focus capture/restoration, backdrop click, and `Escape` handling.

```tsx
import { Button, Dialog } from '@design7/react';

<Dialog
  open={open}
  onClose={() => setOpen(false)}
  title="Confirm Export"
  size="md"
  footer={
    <>
      <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
      <Button variant="primary" onClick={handleConfirm}>Export</Button>
    </>
  }
>
  Export 1,240 filtered rows to Excel?
</Dialog>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | **required** | Controls dialog visibility |
| `onClose` | `() => void` | **required** | Called on close button, backdrop click, or `Escape` |
| `title` | `ReactNode` | — | Modal heading |
| `children` | `ReactNode` | **required** | Modal body content |
| `footer` | `ReactNode` | — | Action buttons footer |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Dialog max-width |
| `closeOnBackdrop` | `boolean` | `true` | Close when clicking outside panel |
| `closeOnEscape` | `boolean` | `true` | Close when pressing `Escape` |

## `Sheet`

Slide-in drawer/sheet anchored to the left, right, or bottom viewport edge with animated mount/unmount transitions.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | **required** | Controls sheet visibility |
| `onClose` | `() => void` | **required** | Close callback |
| `side` | `'left' \| 'right' \| 'bottom'` | `'right'` | Edge the sheet slides from |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Width (`left`/`right`) or max-height (`bottom`) |
| `title` / `footer` | `ReactNode` | — | Header title and footer action slots |
| `closeOnBackdrop` / `closeOnEscape` | `boolean` | `true` | Dismiss behavior |

## `Tabs`

WAI-ARIA tablist supporting `'line'` and `'pills'` styles and keyboard arrow navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`).

```tsx
import { Tabs } from '@design7/react';

<Tabs
  variant="line"
  defaultActiveId="overview"
  items={[
    { id: 'overview', label: 'Overview', content: <p>Summary panel</p> },
    { id: 'settings', label: 'Settings', content: <p>Preferences panel</p> },
    { id: 'billing', label: 'Billing', content: null, disabled: true },
  ]}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly TabItem[]` | **required** | `{ id, label, content, disabled? }` |
| `activeId` / `defaultActiveId` | `string` | first enabled tab | Controlled / initial active tab ID |
| `onChange` | `(id: string) => void` | — | Active tab change callback |
| `variant` | `'line' \| 'pills'` | `'line'` | Visual tab style |
| `aria-label` | `string` | `'Tabs'` | Accessible label for the tablist |
