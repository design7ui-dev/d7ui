# Kanban

A column board for cards with drag and drop, keyboard-friendly move buttons, WIP limits, swimlanes, a filter bar and a card detail panel. `Kanban` can be controlled (`cards`) or uncontrolled (`defaultCards`).

```tsx
import { Kanban, type KanbanCard } from '@design7/react';

const columns = [
  { key: 'todo', title: 'To do' },
  { key: 'doing', title: 'In progress', wipLimit: 3 },
  { key: 'done', title: 'Done' },
];

const [cards, setCards] = useState<KanbanCard[]>([
  { id: '1', columnKey: 'todo', title: 'Write release notes', priority: 'high', assignee: 'Asha' },
]);

<Kanban
  aria-label="Sprint board"
  columns={columns}
  cards={cards}
  height={520}
  density="compact"
  showFilterBar
  onCardMove={(id, toColumnKey) =>
    setCards(cs => cs.map(c => (c.id === id ? { ...c, columnKey: toColumnKey } : c)))}
/>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `columns` | `KanbanColumn[]` | Required. `key`, `title`, optional `wipLimit`, `color`, `badgeVariant` |
| `cards` / `defaultCards` | `KanbanCard[]` | Controlled or uncontrolled cards |
| `onCardMove` | `(cardId, toColumnKey) => void` | Drop or Move button |
| `onCardReorder` | `(cardId, columnKey, newIndex) => void` | Reorder inside a column |
| `onCardClick` / `onCardOpen` | callbacks | Card clicked or opened |
| `onAddCard` | `(columnKey) => void` | Adds a header button per column |
| `onColumnReorder` | `(newOrder) => void` | Drag column headers |
| `swimlanes` | `KanbanSwimlane[]` | Horizontal lanes (collapsible) |
| `height` | `number \| string` | Fixes the board height; each column scrolls |
| `density` | `'comfortable' \| 'compact'` | Card spacing |
| `maxCardsPerColumn` | `number` | Show N cards, then "Show all" |
| `showFilterBar` | `boolean` | Search cards by title |
| `detailPanel` | `boolean` | Open a card in a side panel |

## Keyboard

| Keys | Behaviour |
| --- | --- |
| `Tab` | Move between cards and card controls |
| `Enter` / `Space` | Open the focused card |
| Move left / Move right buttons | Keyboard alternative to drag and drop |
| `Escape` | Close the detail panel |
