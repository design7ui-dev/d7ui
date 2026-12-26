# Buttons & Actions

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


## `ButtonGroup`, `SplitButton` & `DropdownButton`

- **`ButtonGroup`:** Joins child `<Button>` controls into an inline or vertical strip (`vertical?: boolean`, `'aria-label'?`).
- **`DropdownButton`:** Button that triggers a `<Menu>` (`label`, `items`, `onSelect`, `variant`, `size`, `leftIcon`, `placement`, `disabled`).
- **`SplitButton`:** Primary `<Button>` paired with a secondary `<Menu>` trigger (`label`, `onClick`, `items`, `onSelect`, `variant`, `size`, `loading`, `disabled`, `placement`).


## `Chip` & `ChipList`

- **`Chip`:** Compact pill (`label`, `variant?: 'neutral' | 'info' | 'success' | 'warning' | 'danger'`, `size?: 'sm' | 'md'`, `icon?`, `selected?`, `onClick?`, `onRemove?`, `disabled?`).
- **`ChipList`:** Wrapping list (`items: ChipItem[]`, `selectedKeys?`, `onSelect?`, `onRemove?`, `size?`).

## `SelectButton`

Segmented single-choice (`role="radiogroup"`) or multiple-choice toggle button bar (`<SelectButton>` in `@design7/react`, `<d7-select-button>` in `@design7/angular`) supporting icons, `iconOnly`, `sm`/`md`/`lg` sizes, `fullWidth`, `label`, `helperText`, `error`, and `required`.

```tsx
import { SelectButton } from '@design7/react';

<SelectButton
  label="Range"
  options={[
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
  ]}
  value={range}
  onChange={setRange}
/>
```

## `SelectionBar`

Bulk actions for the rows or items selected in a grid or list. It is hidden while `count` is 0 and announces the count.

```tsx
<SelectionBar count={keys.size} onClear={clear}>
  <Button size="sm" variant="outline" onClick={archive}>Archive</Button>
</SelectionBar>
```

Angular: `<d7-selection-bar [count]="count" (clear)="clear()">` with the buttons as content.
