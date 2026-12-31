# Layout & Display

All core design primitives share identical `.d7-*` classes and `--d7-*` tokens across `@design7/react` and `@design7/angular` (see the full Angular index in [Angular Components](/angular/components)).

## `Card`, `Badge`, `Separator`

- **`Card`:** `title?`, `subtitle?`, `headerExtra?`, `footer?`, `variant` (`'outlined' | 'elevated' | 'filled'`, default `'outlined'`), `padding` (`'none' | 'sm' | 'md' | 'lg'`, default `'md'`), `children?`.
- **`Badge`:** `variant` (`'neutral' | 'info' | 'success' | 'warning' | 'danger'`), `size` (`'sm' | 'md'`), `children`.
- **`Separator`:** `orientation` (`'horizontal' | 'vertical'`), `decorative` (`true`).


## `Stack` & `LayoutGrid`

Tokenized flex and CSS grid layout primitives (`SpaceScale`: `1 | 2 | 3 | 4 | 6 | 8 | string`). `gap` also takes the names `xs`, `sm`, `md`, `lg` and `xl`.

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

62 stroke SVG icons drawn on a 24×24 grid (round caps; the stroke follows the size, 1.5 px at 16 px and 2 px at 24 px) are exported from `@design7/react` (and rendered via `<d7-icon name="..." />` in `@design7/angular`), each accepting `IconProps` (`size?`, `className?`):

`AlertTriangleIcon`, `AlignCenterIcon`, `AlignLeftIcon`, `AlignRightIcon`, `ArrowDownIcon`, `ArrowUpIcon`, `AtIcon`, `BoldIcon`, `CalendarIcon`, `CheckCircleIcon`, `CheckIcon`, `ChecklistIcon`, `ChevronDownIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `ChevronsLeftIcon`, `ChevronsRightIcon`, `ClearFormatIcon`, `ClockIcon`, `CloseIcon`, `CodeBlockIcon`, `CodeIcon`, `ColumnsIcon`, `CommentIcon`, `CopyIcon`, `DividerIcon`, `DownloadIcon`, `DragHandleIcon`, `EyeIcon`, `EyeOffIcon`, `FilterIcon`, `GripIcon`, `ImageIcon`, `InfoIcon`, `ItalicIcon`, `LinkIcon`, `ListBulletedIcon`, `ListNumberedIcon`, `MenuIcon`, `MinusIcon`, `MoonIcon`, `PaperclipIcon`, `PlusIcon`, `QuoteIcon`, `RedoIcon`, `SearchIcon`, `SortAscIcon`, `SortDescIcon`, `SortNeutralIcon`, `SparklesIcon`, `StrikethroughIcon`, `SunIcon`, `TableIcon`, `UnderlineIcon`, `UndoIcon`.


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


## `Avatar`

User or entity avatar (`src?`, `name?`, `alt?`, `initials?`, `fallback?`, `size?: 'sm' | 'md' | 'lg'`, `shape?: 'circle' | 'rounded'`, `status?: 'online' | 'offline' | 'busy' | 'away'`).

Add `preview` to open a saved picture large in a dialog with a Download link. It applies only when a picture is shown.

```tsx
<Avatar src={photoUrl} name="Glass jars" shape="rounded" preview />
```

```html
<d7-avatar [src]="photoUrl" name="Glass jars" shape="rounded" [preview]="true" />
```

## `EmptyState`

A placeholder for no data or no search results: `title`, `description?`, `icon?`, `actions?`, `compact?`, `variant?: 'default' | 'bordered'`. Set `fill` to take the full height of its parent and centre the message.


## `TreeView`

Hierarchical tree (`nodes: TreeNode[]`, `expandedIds?`, `defaultExpandedIds?`, `onExpandChange?`, `selectedId?`, `defaultSelectedId?`, `onSelect?`).


## `Accordion`

Collapsible panel list (`items: AccordionItem[]`, `multiple?: boolean`, `expandedIds?`, `defaultExpandedIds?`, `onChange?`).

### Checkboxes in `TreeView`

`showCheckbox` with `checkedIds`, `defaultCheckedIds` and `onCheckedChange` (Angular `checkedChange`) checks nodes; a partly checked branch shows a dash. `selectedIds` highlights several rows.
