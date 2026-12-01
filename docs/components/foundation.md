# Foundation & Layout Components

All components below are exported from `@design7/react`.

## `Button`

Accessible button supporting variants, sizes, icon slots, and inline loading spinner.

```tsx
import { Button, PlusIcon } from '@design7/react';

<Button variant="primary" size="md" leftIcon={<PlusIcon size={16} />} onClick={handleAdd}>
  Add Employee
</Button>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger'` | `'secondary'` | Visual style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size scale |
| `loading` | `boolean` | `false` | Shows a decorative `<Spinner />` and disables interactions |
| `leftIcon` / `rightIcon` | `ReactNode` | — | Optional leading/trailing icon slot |
| `fullWidth` | `boolean` | `false` | Stretches to 100% container width |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native button type |
| `...rest` | `ButtonHTMLAttributes<HTMLButtonElement>` | — | Standard native button props (`disabled`, `onClick`, etc.) |

## `Alert`

Contextual status banner with severity tones, optional title, action slot, and dismiss button.

```tsx
import { Alert, Button } from '@design7/react';

<Alert
  severity="warning"
  title="Unsaved changes"
  closable
  onClose={() => setShow(false)}
  action={<Button size="sm" variant="outline">Review</Button>}
>
  You have 3 modified rows waiting to be saved.
</Alert>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `severity` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Tone (`warning`/`danger` use `role="alert"`; others use `role="status"`) |
| `title` | `ReactNode` | — | Bold heading above message body |
| `icon` | `ReactNode \| false` | severity icon | Custom icon, or `false` to hide |
| `closable` | `boolean` | `false` | Show dismiss button |
| `onClose` | `() => void` | — | Dismiss callback |
| `action` | `ReactNode` | — | Trailing action slot |

## `ToastProvider` & `useToast()`

Portal toast notification system. Wrap your app with `<ToastProvider>` and call `useToast()` anywhere inside.

```tsx
import { Button, ToastProvider, useToast } from '@design7/react';

function SaveButton() {
  const { toast } = useToast();
  return (
    <Button
      variant="primary"
      onClick={() => toast({ title: 'Saved', message: 'Changes applied.', severity: 'success' })}
    >
      Save
    </Button>
  );
}

export function Root() {
  return (
    <ToastProvider position="bottom-right" maxToasts={5}>
      <SaveButton />
    </ToastProvider>
  );
}
```

- **`ToastProviderProps`:** `position` (`'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'`, default `'bottom-right'`), `maxToasts` (default `5`), `children`.
- **`useToast()` returns:** `{ toasts, toast(options), dismiss(id), clear() }`.
- **`ToastOptions`:** `{ title?, message, severity?: AlertSeverity, duration?: number }` (`duration: 0` disables auto-dismiss; default `4000` ms).

## `ProgressBar` & `Spinner`

```tsx
import { ProgressBar, Spinner } from '@design7/react';

<ProgressBar value={65} max={100} label="Uploading CSV" showValue variant="accent" />
<ProgressBar label="Processing..." /> {/* Indeterminate when value is omitted */}
<Spinner size="md" label="Loading rows" />
```

- **`ProgressBarProps`:** `value?`, `max` (`100`), `variant` (`'accent' | 'success' | 'warning' | 'danger'`), `size` (`'sm' | 'md'`), `label?`, `showValue?`.
- **`SpinnerProps`:** `size` (`'sm' | 'md' | 'lg' | number`, default `'md'`), `label` (`'Loading'`), `decorative` (`false`).

## `Card`, `Badge`, `Separator`

- **`Card`:** `title?`, `subtitle?`, `headerExtra?`, `footer?`, `variant` (`'outlined' | 'elevated' | 'filled'`, default `'outlined'`), `padding` (`'none' | 'sm' | 'md' | 'lg'`, default `'md'`), `children?`.
- **`Badge`:** `variant` (`'neutral' | 'info' | 'success' | 'warning' | 'danger'`), `size` (`'sm' | 'md'`), `children`.
- **`Separator`:** `orientation` (`'horizontal' | 'vertical'`), `decorative` (`true`).

## `Stack` & `LayoutGrid`

Tokenized flex and CSS grid layout primitives (`SpaceScale`: `1 | 2 | 3 | 4 | 6 | 8 | string`).

```tsx
import { Card, LayoutGrid, Stack } from '@design7/react';

<Stack direction="row" gap={3} align="center" wrap>
  <span>Item 1</span>
  <span>Item 2</span>
</Stack>

<LayoutGrid minChildWidth="260px" gap={4}>
  <Card title="Metric A">42</Card>
  <Card title="Metric B">99</Card>
</LayoutGrid>
```

- **`StackProps`:** `direction` (`'row' | 'column' | 'row-reverse' | 'column-reverse'`), `gap` (`3`), `align?`, `justify?`, `wrap` (`false`), `as` (`'div' | 'section' | 'nav' | 'header' | 'footer'`), `style?`, `className?`.
- **`LayoutGridProps`:** `columns?` (`number | string`), `minChildWidth?`, `gap` (`4`), `style?`, `className?`.

## Built-in SVG Icons

23 icons are exported from `@design7/react`, each accepting `IconProps` (`size?`, `className?`, `aria-hidden?`):

`AlertTriangleIcon`, `ArrowDownIcon`, `ArrowUpIcon`, `CalendarIcon`, `CheckCircleIcon`, `CheckIcon`, `ChevronDownIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `ChevronsLeftIcon`, `ChevronsRightIcon`, `CloseIcon`, `ColumnsIcon`, `FilterIcon`, `InfoIcon`, `MinusIcon`, `MoonIcon`, `PlusIcon`, `SearchIcon`, `SortAscIcon`, `SortDescIcon`, `SortNeutralIcon`, `SunIcon`.
