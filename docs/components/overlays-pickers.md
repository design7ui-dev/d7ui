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
| `inline` | `boolean` | `false` | Render directly inline without viewport backdrop or portal |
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
| `inline` | `boolean` | `false` | Render directly inline without portal or backdrop lock |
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

## `Menu`

Dropdown action menu (`role="menu"`) with keyboard arrow navigation, nested sub-menus, icons, shortcuts, dividers, and danger styling.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly MenuItem[]` | **required** | `{ key, label, icon?, shortcut?, disabled?, danger?, divider?, children? }` |
| `onSelect` | `(key: string, item: MenuItem) => void` | — | Invoked when a leaf item is selected |
| `label` | `ReactNode` | `'Menu'` | Default trigger button label |
| `triggerIcon` / `triggerVariant` / `triggerSize` | `ReactNode` / `ButtonVariant` / `ButtonSize` | `—` / `'secondary'` / `'md'` | Default trigger customization |
| `renderTrigger` | `(props) => ReactNode` | — | Custom trigger renderer |
| `placement` | `'bottom-start' \| 'bottom-end'` | `'bottom-start'` | Popup alignment |

## `Sidebar`

Collapsible application navigation rail (`<aside>` + `<nav>`) supporting grouped sections, active state (`aria-current="page"`), badges, and custom header/footer slots.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly SidebarItem[]` | **required** | `{ id, label, icon?, badge?, href?, disabled?, items? }` |
| `activeId` / `defaultActiveId` | `string` | first item | Active navigation item ID |
| `onSelect` | `(id: string, item: SidebarItem) => void` | — | Navigation callback |
| `collapsed` / `defaultCollapsed` | `boolean` | `false` | Collapsed rail state |
| `onCollapsedChange` | `(collapsed: boolean) => void` | — | Collapse toggle callback |
| `collapsible` | `boolean` | `true` | Render collapse/expand toggle button |
| `width` / `collapsedWidth` | `number \| string` | `240` / `64` | Expanded and collapsed widths |

## `Calendar`, `DateRangePicker` & `DateTimePicker`

- **`Calendar`:** Inline single or range calendar (`mode?: 'single' | 'range'`, `value?`, `defaultValue?`, `onChange?`, `rangeValue?`, `defaultRangeValue?`, `onRangeChange?`, `min?`, `max?`, `showFooter?`).
- **`DateRangePicker`:** Popover range selector (`value?: [string | null, string | null]`, `defaultValue?`, `onChange?`, `min?`, `max?`, `showClearButton?`, `size?`, `label?`).
- **`DateTimePicker`:** Combined calendar + time-slot picker (`value?: string | null` `YYYY-MM-DDTHH:mm`, `defaultValue?`, `onChange?`, `min?`, `max?`, `step?`, `showClearButton?`, `size?`, `label?`).

## `Tooltip`, `Popover` & `ConfirmDialog`

- **`Tooltip`:** Hover/focus or always-visible hint (`content`, `placement?: 'top' | 'bottom' | 'left' | 'right'`, `open?`, `defaultOpen?`, `disabled?`, `children`).
- **`Popover`:** Portaled or inline-anchored directional overlay (`content`, `title?`, `placement?: 'top' | 'right' | 'bottom' | 'left'`, `label?`, `triggerVariant?`, `triggerSize?`, `renderTrigger?`, `open?`, `defaultOpen?`, `inline?`, `onOpenChange?`).
- **`ConfirmDialog`:** Confirmation modal composing `Dialog` + `Button` (`open`, `onConfirm`, `onCancel`, `title?`, `message`, `confirmLabel?`, `cancelLabel?`, `confirmVariant?: 'primary' | 'danger'`, `loading?`, `size?`, `inline?`).
