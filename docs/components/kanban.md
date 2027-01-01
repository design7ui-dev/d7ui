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
| `swimlanes` | `KanbanSwimlane[]` | Full-width horizontal bands (collapsible) that cross every column. Column headers, counts and WIP limits appear once in a single sticky header row; each lane shows its card count and story points |
| `height` | `number \| string` | Fixes the board height; each column scrolls |
| `density` | `'comfortable' \| 'compact'` | Card spacing |
| `maxCardsPerColumn` | `number` | Show N cards, then "Show all" |
| `wipMode` | `'warn' \| 'block'` | Highlight over-WIP headers or block incoming moves |
| `virtualize` | `boolean` | Windowed column card rendering on large scrollable boards |
| `showFilterBar` | `boolean` | Search cards by title |
| `detailPanel` | `boolean` | Open a card in a side panel |
| `moveMenu` | `boolean` | A menu on each card (move to a column, up, down) instead of arrow buttons (0.14.0) |

## Card layout

Cards are compact so a whole board stays readable:

- A thin accent on the left edge shows `priority` (`low`, `medium`, `high`, `urgent`); the priority is also announced to assistive technology.
- The first line shows `reference` (for example `ERP-104`) and a `points` pill.
- Below the title and optional description, one row of chips shows `blocked`, `tag` and `labels`; `assignee` and due-date details sit in the footer.
- A column whose card count exceeds `wipLimit` turns its header red.
- A column over its limit also says "over limit" in words (0.14.0).

With `swimlanes` the board scrolls horizontally as one unit, so the column headers stay aligned with every lane.

## Headers, priorities and labels (0.18.0)

- `renderColumnHeader={(column, { count, overWip }) => …}` (Angular: `[columnHeaderTemplate]`) draws your own column header.
- `showPriorityStripe` and `showPriorityLabel` switch the priority marks on or off. `priorityOptions` sets the name, colour and icon of each priority, for example `{ urgent: { label: 'Critical', color: '#b91c1c' } }`.
- Card labels take an icon, with or without text, and their own text and background colours.
- The board and columns scroll while a card is dragged to an edge, and a marker shows where it will land.

## Keyboard

| Keys | Behaviour |
| --- | --- |
| `Tab` | Move between cards and card controls |
| `Enter` / `Space` | Open the focused card |
| `Alt + Arrow Left / Right` | Move focused card to the previous / next column |
| `Alt + Arrow Up / Down` | Reorder focused card within its column |
| Move left / Move right buttons | Keyboard alternative to drag and drop |
| `Escape` | Cancel an active drag or close the detail panel |
