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

## Settings page

`SettingsShell` (`<d7-settings-shell>`) is a title, one tab per section and a single form column, with an optional side panel that moves below on narrow screens.

```tsx
<SettingsShell
  title="Settings"
  sections={[
    { id: 'profile', label: 'Profile', content: <TextBox label="Full name" />, aside: <Card title="Danger zone">…</Card> },
    { id: 'notifications', label: 'Notifications', content: <NotificationFields /> },
  ]}
/>
```

In Angular each section takes `contentTemplate` and `asideTemplate`.

`AppShell` starts with a "Skip to main content" link; change its text with `skipLabel`, or pass `null` if your page already has one.

## Keyboard

| Keys | Action |
| --- | --- |
| Ctrl or Cmd + B | Show or hide the sidebar. |
| Arrow keys, Home, End on a separator | Resize the panes on either side. |
| Enter on a separator | Collapse or restore a collapsible pane. |
| Escape | Close a drawer or sheet and return focus to where it was opened. |

The chat, document and team layouts put their main area in a `main` landmark, so use one of them per page.

Try them in the [React demo](https://d7ui.com/components/react/app-shell).

## Bottom bar on phones

`AdminShell` and `ChatWorkspace` take a bottom bar that shows only on a phone-width window: `bottomBar` in React, and content marked `d7AdminShellBottomBar` or `d7ChatBottomBar` in Angular.
