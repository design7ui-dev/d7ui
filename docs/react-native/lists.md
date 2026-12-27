# Lists & Grid

Virtualized lists and the grid as a list of cards. Every component below is exported from `@design7/react-native`, and runs live in a phone frame in the [React Native demo](https://d7ui.com/react-native/playground/lists).

::: info Version 0.x
`@design7/react-native` is published on npm under the `latest` tag. It is still a 0.x package, so APIs may change between minor releases.
:::

<RnPhone example="rn-gridlist" page="lists" title="Grid list with 10,000 rows on a phone" />

## ListItem

A list row with a title, subtitle and leading and trailing elements.

Selectable, disabled and read-only rows.

```tsx
<ListItem title="Priya Nair" subtitle="Harborline · Negotiation"
  leading={<Avatar name="Priya Nair" size="sm" />}
  trailing={<Badge label="Hot" variant="danger" />}
  selected={selected === 'a'} onPress={() => setSelected('a')} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title / subtitle` | `string` | — | Row text. |
| `leading / trailing` | `ReactNode` | — | Elements before and after the text. |
| `onPress / onLongPress` | `() => void` | — | Makes the row a button. |
| `selected / disabled` | `boolean` | `false` | States. |

**Accessibility**

- Read as one element; a button when onPress is set, with its selected state.

## ListView

A themed, virtualized list. Other FlatList props pass through.

Scroll the list and tap a row to select it.

```tsx
<ListView label="Contacts" data={contacts} keyExtractor={(c) => c.id} itemHeight={64} separators
  renderItem={(c) => (
    <ListItem title={c.name} subtitle={c.company} leading={<Avatar name={c.name} size="sm" />}
      selected={selected === c.id} onPress={() => setSelected(c.id)} />
  )} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data / keyExtractor / renderItem` | `T[] / (item, i) => string / (item, i) => ReactElement` | — | Rows. |
| `label` | `string` | — | Accessible name of the list. |
| `separators` | `boolean` | `false` | Hairlines between rows. |
| `itemHeight` | `number` | — | Fixed row height, so long lists scroll and jump without measuring. |
| `emptyText` | `string` | — | Shown when there are no rows. |

**Accessibility**

- Announced as a list with its label.

## GridList

The Design7 grid on a phone: search, sort, quick filters and selection from @design7/core, shown as a virtualized list of cards.

Search, sort, filter and select across 10,000 rows.

```tsx
<GridList label="Orders" data={orders} columns={columns} getRowKey={(o) => o.id}
  selectionMode="multiple" onSelectionChange={setSelected}
  searchPlaceholder="Search 10,000 orders"
  quickFilters={[
    { label: 'Overdue', condition: { field: 'status', operator: 'equals', value: 'Overdue' } },
    { label: 'Over $25k', condition: { field: 'total', operator: 'gt', value: 25000 } },
  ]} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data / columns / getRowKey` | `T[] / ColumnDef<T>[] / (row) => string` | — | Same column definitions as the web Grid. |
| `label` | `string` | — | Accessible name. |
| `searchable / sortable` | `boolean` | `true` | Search box and sort picker. |
| `quickFilters` | `{ label, condition }[]` | — | Filter chips. |
| `selectionMode / onSelectionChange` | `'none' \| 'single' \| 'multiple' / (keys) => void` | `'none'` | Checkbox per card with Select all. |
| `renderItem / formatValue / itemHeight` | `(row, info) => ReactNode / (value, col, row) => string / number` | `— / — / 96` | Custom cards and text. |
| `store` | `GridStore` | — | Share state with your own @design7/core store. |

**Accessibility**

- Pressable cards are buttons; selection checkboxes report their state.
- The result count is a polite live region, so changes from search and filters are announced.

## DataGrid

The shared GridDoc JSON as a scrolling table: sort, search, filters, frozen columns, resize, grouping, reorder and cell editing.

Sort a header, open Filters, group by a column or tap a Customer cell to edit it.

```tsx
import { DataGrid } from '@design7/react-native';
import { createGridDoc } from '@design7/core';

// The same JSON document renders the same rows on React, Angular and React Native.
const [doc, setDoc] = useState(createGridDoc('id', columns, rows));

<DataGrid label="Orders" doc={doc} onDocChange={setDoc}
  selectionMode="multiple" groupable searchPlaceholder="Search orders" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `doc / onDocChange` | `GridDoc / (doc) => void` | — | The shared grid JSON in; the document that describes the view out after sort, search or paging. |
| `label` | `string` | — | Accessible name. |
| `selectionMode / onSelectionChange` | `'none' \| 'multiple' / (keys) => void` | `'none'` | Row checkboxes. |
| `searchable / filterable / resizable / reorderable / groupable` | `boolean` | `true / true / true / true / false` | Toolbar features. |
| `rowHeight / formatValue / emptyText` | `number / (value, column) => string / string` | `44` | Layout and text. |

**Accessibility**

- Header cells report their sort state; resize and reorder have button alternatives to dragging.
- Row selection and the result count are announced.

## Structured Data, Filtering & Reading (`0.11.0`)

- **`TreeView` & `TreeGrid`:** Expandable hierarchy list and hierarchical table with 44pt disclosure toggles and row depth announcements.
- **`PivotTable`:** Cross-tab summary (`rowField`, `colField`, `valueField`, `aggregate?: 'sum' | 'count' | 'avg' | 'min' | 'max'`, `formatValue?`) with frozen row headers.
- **`QueryBuilder`:** Touch `AND`/`OR` rule builder outputting `@design7/core` `FilterGroup` ASTs.
- **`Carousel`, `Pager`, `Toolbar`, `ToolbarGroup` & `ToolbarSpacer`:** Paged slide deck with Previous/Next 44pt buttons, range/page-size pagination bar, and wrapping/scrollable action bar.
- **`MarkdownViewer`:** Safe AST Markdown renderer (`content`, `onLinkPress?`, `onCopyCode?`, `hideImages?`).

