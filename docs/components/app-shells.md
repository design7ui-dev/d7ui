# App Shells

Page layouts for React, built from `PaneGroup`, `Sidebar`, sheets and the bottom navigation. Each one changes with the size class: resizable panes on a wide window, drawers and sheets on a narrower one. Angular has the same shells under its own exports.

```tsx
import { AdminShell } from '@design7/react';

<AdminShell brand="Acme" items={items} activeId={page} onNavigate={(id) => setPage(id)}>
  <Dashboard />
</AdminShell>;
```

| Component | Use | Main props |
| --- | --- | --- |
| `AppShell` | The base layout | `header`, `rail`, `sidebar`, `inspector`, `bottomBar`, `sizeClass`, `sidebarOpen`, `inspectorOpen`, `storageKey` |
| `AdminShell` | Back-office pages | `items`, `activeId`, `onNavigate`, `brand`, `search`, `headerEnd`, `inspector` |
| `ChatWorkspace` | Chat with a conversation list | the `Chat` props, `conversations`, `activeId`, `onSelectConversation`, `onNewChat` |
| `DocumentWorkspace` | Pages and an editor | `pages`, `activePageId`, `onPageSelect`, `onNewPage`, `details` |
| `TeamsLayout` | Rail, channel list and conversation | `title`, `rail`, `list`, `details`, `bottomBar` |

Helpers: `useSizeClass()` and `SizeClassProvider` read or force the size class; `useDataset(options)` returns `{ dataset, state }` so grid, board and timeline views share one set of records.

Try them in the [React demo](https://d7ui.com/components/react/app-shell).
