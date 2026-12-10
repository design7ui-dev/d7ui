# Foundation & Layout Components

All core design primitives share identical `.d7-*` classes and `--d7-*` tokens across `@design7/react` and `@design7/angular` (see the full Angular index in [Angular Components](/angular/components)).

## `Button`

Accessible button supporting variants, sizes, icon slots, and inline loading spinner.

::: code-group

```tsx [React]
import { Button, PlusIcon } from '@design7/react';

<Button variant="primary" size="md" leftIcon={<PlusIcon size={16} />} onClick={handleAdd}>
  Add Employee
</Button>
```

```html [Angular]
<d7-button variant="primary" size="md" leftIcon="plus" (click)="handleAdd()">
  Add Employee
</d7-button>
```

:::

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

- **`Toast`:** Standalone notification card (`title?`, `message`, `severity?: AlertSeverity`, `onDismiss?`, `className?`) reused by `<ToastProvider>` and inline previews.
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

43 stroke SVG icons are exported from `@design7/react`, each accepting `IconProps` (`size?`, `className?`):

`AlertTriangleIcon`, `AlignCenterIcon`, `AlignLeftIcon`, `AlignRightIcon`, `ArrowDownIcon`, `ArrowUpIcon`, `BoldIcon`, `CalendarIcon`, `CheckCircleIcon`, `CheckIcon`, `ChevronDownIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `ChevronsLeftIcon`, `ChevronsRightIcon`, `ClearFormatIcon`, `ClockIcon`, `CloseIcon`, `CodeBlockIcon`, `CodeIcon`, `ColumnsIcon`, `CopyIcon`, `DividerIcon`, `DownloadIcon`, `FilterIcon`, `InfoIcon`, `ItalicIcon`, `LinkIcon`, `ListBulletedIcon`, `ListNumberedIcon`, `MenuIcon`, `MinusIcon`, `MoonIcon`, `PlusIcon`, `QuoteIcon`, `SearchIcon`, `SortAscIcon`, `SortDescIcon`, `SortNeutralIcon`, `SparklesIcon`, `StrikethroughIcon`, `SunIcon`, `UnderlineIcon`.

## `ListView<T>`

Accessible data list supporting `'none' | 'single' | 'multiple'` selection, keyboard navigation (`ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`), header, and empty state.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly T[]` | **required** | Items to display |
| `itemKey` | `(item: T, index: number) => string` | array index | Stable key extractor |
| `renderItem` | `(item: T, state: { index: number; selected: boolean }) => ReactNode` | `String(item)` | Custom row renderer |
| `selectionMode` | `'none' \| 'single' \| 'multiple'` | `'none'` | Selection mode (`listbox` vs `list` semantics) |
| `selectedKeys` / `defaultSelectedKeys` | `readonly string[]` | `[]` | Controlled / initial selected keys |
| `onSelectionChange` | `(keys: string[], items: T[]) => void` | — | Selection callback |
| `onItemClick` | `(item: T, index: number) => void` | — | Row click/activation callback |
| `header` / `emptyText` | `ReactNode` | `—` / `'No items'` | Header and empty state content |
| `bordered` / `compact` | `boolean` | `true` / `false` | Outer border and compact padding |

## `Toolbar`, `ToolbarGroup` & `ToolbarSpacer`

Accessible WAI-ARIA `role="toolbar"` action bar with Left/Right/Home/End keyboard focus movement across child controls.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'elevated' \| 'transparent'` | `'default'` | Surface style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Vertical padding scale |
| `sticky` | `boolean` | `false` | Stick to top of scroll container |
| `overflow` | `'wrap' \| 'scroll'` | `'wrap'` | Narrow-viewport layout |
| `aria-label` | `string` | `'Toolbar'` | Accessible toolbar label |

## `ButtonGroup`, `SplitButton` & `DropdownButton`

- **`ButtonGroup`:** Joins child `<Button>` controls into an inline or vertical strip (`vertical?: boolean`, `'aria-label'?`).
- **`DropdownButton`:** Button that triggers a `<Menu>` (`label`, `items`, `onSelect`, `variant`, `size`, `leftIcon`, `placement`, `disabled`).
- **`SplitButton`:** Primary `<Button>` paired with a secondary `<Menu>` trigger (`label`, `onClick`, `items`, `onSelect`, `variant`, `size`, `loading`, `disabled`, `placement`).

## `Chip` & `ChipList`

- **`Chip`:** Compact pill (`label`, `variant?: 'neutral' | 'info' | 'success' | 'warning' | 'danger'`, `size?: 'sm' | 'md'`, `icon?`, `selected?`, `onClick?`, `onRemove?`, `disabled?`).
- **`ChipList`:** Wrapping list (`items: ChipItem[]`, `selectedKeys?`, `onSelect?`, `onRemove?`, `size?`).

## `Avatar`

User or entity avatar (`src?`, `name?`, `alt?`, `initials?`, `fallback?`, `size?: 'sm' | 'md' | 'lg'`, `shape?: 'circle' | 'rounded'`, `status?: 'online' | 'offline' | 'busy' | 'away'`).

## `Skeleton`

Loading placeholder (`variant?: 'text' | 'circle' | 'rect'`, `width?`, `height?`, `lines?`, `animated?: boolean`).

## `TreeView`

Hierarchical tree (`nodes: TreeNode[]`, `expandedIds?`, `defaultExpandedIds?`, `onExpandChange?`, `selectedId?`, `defaultSelectedId?`, `onSelect?`).

## `Accordion`

Collapsible panel list (`items: AccordionItem[]`, `multiple?: boolean`, `expandedIds?`, `defaultExpandedIds?`, `onChange?`).

## `Breadcrumb` & `Stepper`

- **`Breadcrumb`:** `<nav>` trail (`items: BreadcrumbItem[]`, `separator?`).
- **`Stepper`:** Progress indicator (`steps: StepItem[]`, `activeStep`, `onStepClick?`, `orientation?: 'horizontal' | 'vertical'`).

## `Pager`

Standalone pagination bar (`page`, `pageSize`, `total`, `onPageChange`, `onPageSizeChange?`, `pageSizeOptions?`, `showPageSizeSelector?`, `showPageJump?`).
