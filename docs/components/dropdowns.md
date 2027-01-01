# Dropdowns

All dropdown components share the `DropdownOption` shape and optional `itemTemplate` custom renderer:

```ts
export interface DropdownOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export type OptionRenderer = (option: DropdownOption, selected: boolean) => ReactNode;
```

## `DropdownList`

Accessible single-select dropdown (`role="listbox"`).

```tsx
import { DropdownList } from '@design7/react';

<DropdownList
  label="Department"
  options={[
    { label: 'Engineering', value: 'eng' },
    { label: 'Design', value: 'design' },
    { label: 'Product', value: 'product' },
  ]}
  showClearButton
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `readonly DropdownOption[]` | **required** | Selectable options |
| `value` / `defaultValue` | `string \| null` | `null` | Selected option value |
| `onChange` | `(value: string \| null, option: DropdownOption \| null) => void` | — | Selection callback |
| `placeholder` | `string` | `'Select an option…'` | Placeholder when empty |
| `showClearButton` | `boolean` | `false` | Show clear icon when an option is selected |
| `itemTemplate` | `OptionRenderer` | — | Custom option row renderer |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control height scale |
| `label` / `helperText` / `error` | `string` | — | Field label, helper, and validation error |
| `disabled` / `required` | `boolean` | `false` | Field flags |

## `ComboBox`

Type-to-filter single-select dropdown with optional free-text custom values (`allowCustomValue`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `readonly DropdownOption[]` | **required** | Available options |
| `value` / `defaultValue` | `string \| null` | `null` | Selected value |
| `onChange` | `(value: string \| null, option: DropdownOption \| null) => void` | — | Change handler |
| `allowCustomValue` | `boolean` | `false` | Allow keeping typed values not in `options` |
| `placeholder` | `string` | `'Type or select…'` | Input placeholder |
| `showClearButton` | `boolean` | `true` | Show clear button |
| `loadOptions` | `(query: string) => Promise<readonly DropdownOption[]>` | — | Debounced async option loader discarding stale responses (Angular) |
| `debounceMs` | `number` | `250` | Async loader debounce interval in milliseconds (Angular) |
| `itemTemplate` | `OptionRenderer` | — | Custom option renderer |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control height scale |
| `label` / `helperText` / `error` | `string` | — | Field metadata |
| `disabled` / `required` | `boolean` | `false` | Field flags |

## `AutoComplete`

Search suggestion input supporting static `options` or async `filterOptions(query)`.

```tsx
import { AutoComplete } from '@design7/react';

<AutoComplete
  label="City"
  minLength={2}
  filterOptions={async (q) => fetchMatchingCities(q)}
  onSelect={(opt) => console.log('Selected', opt)}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `readonly DropdownOption[]` | `[]` | Static suggestion list |
| `filterOptions` | `(query: string) => DropdownOption[] \| Promise<DropdownOption[]>` | — | Custom sync or async suggestion loader |
| `value` / `defaultValue` | `string` | `''` | Input text value |
| `onChange` | `(value: string) => void` | — | Text change callback |
| `onSelect` | `(option: DropdownOption) => void` | — | Fired when a suggestion item is picked |
| `minLength` | `number` | `1` | Minimum characters before opening popup |
| `placeholder` | `string` | `'Search…'` | Input placeholder |
| `showClearButton` | `boolean` | `true` | Show clear icon |
| `itemTemplate` | `OptionRenderer` | — | Custom suggestion renderer |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control height scale |

## `MultiSelect`

Multi-value chip selector with built-in popup search filter.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `readonly DropdownOption[]` | **required** | Available options |
| `value` / `defaultValue` | `readonly string[]` | `[]` | Selected option values |
| `onChange` | `(values: string[], options: DropdownOption[]) => void` | — | Change handler |
| `showSelectAll` | `boolean` | `false` | Footer that selects or clears every option shown (0.14.0) |
| `maxChips` | `number` | — | Chips past this number collapse into "+N" (0.14.0) |
| `searchable` | `boolean` | `true` | Show search filter input inside popup |
| `placeholder` | `string` | `'Select items…'` | Placeholder when empty |
| `showClearButton` | `boolean` | `true` | Show clear-all button |
| `loadOptions` | `(query: string) => Promise<readonly DropdownOption[]>` | — | Debounced async option loader discarding stale responses (Angular) |
| `debounceMs` | `number` | `250` | Async loader debounce interval in milliseconds (Angular) |
| `itemTemplate` | `OptionRenderer` | — | Custom option renderer |
| `label` / `helperText` / `error` | `string` | — | Field metadata |
| `disabled` / `required` | `boolean` | `false` | Field flags |

## Records and value types

The dropdowns accept your own records: name the fields with `labelField` and `valueField`, and the value keeps its type (number, `Date` or object). Use `compareWith` when values are objects.

```tsx
<DropdownList<number> label="Team" options={teams} labelField="team" valueField="id" value={teamId} onChange={setTeamId} />
```

## `TreeSelect` choices and search

`multiple` or `showCheckbox` choose several nodes, with `values`, `defaultValues` and `onValuesChange` (Angular `valuesChange`). Checking a branch checks its children. `searchable` adds a filter box; `filterType` and `onFilterChange` adjust it. A node's `value` can be any type.

## Keys and parts (0.18.0)

`MultiSelect` picks options with the arrows, `Home`, `End`, first letters, `Enter` and `Space`. A dropdown list opened with `Enter` or `Space` starts on the current value. `chevron={false}` hides the arrow. Options built with `labelField` and `valueField` keep their record in `data`, so item templates can show more than the label.

To turn a flat list with parent ids into `TreeSelect` nodes, use `treeFromFlat(rows, { idField, parentField, labelField })` from `@design7/core`.
