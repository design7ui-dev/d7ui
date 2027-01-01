# Comments

Threaded inline and sidebar collaboration for **`@design7/react`**, **`@design7/angular`**, and **`@design7/react-native`**, backed by `@design7/core` (`CommentDoc` v3 & `CommentEngine`).

Features include:
- Anchored discussions on text selections, document blocks, cards, grid cells, or general threads
- `@mentions` autocomplete with recent-participant ranking (`MentionPicker`)
- Emoji reactions (`ReactionBar`) and unresolved comment count triggers (`CommentBadge`)
- File attachment chips powered by `@design7/core` `UploadEngine`
- Optimistic message delivery, draft persistence by anchor/thread, offline retry & discard queue, conflict detection, and thread resolution/reopening
- Incremental text-anchor rebasing and orphan detection when underlying document text edits remove the quoted span

## React Usage

Wrap any collaborating surface in `<CommentsProvider>` and render `<CommentsPanel>` (docked inline or openable from `<CommentBadge>`).

```tsx
import { CommentsProvider, CommentsPanel, CommentBadge, DocumentEditor } from '@design7/react';
import { createInMemoryCommentAdapter, createMockUploadAdapter } from '@design7/core';

const adapter = createInMemoryCommentAdapter(initialThreads, teamMembers);
const uploadAdapter = createMockUploadAdapter();

<CommentsProvider
  scope={{ resourceId: 'q4-proposal' }}
  adapter={adapter}
  currentUser={{ id: 'priya', name: 'Priya Nair' }}
  mentionCandidates={teamMembers}
  uploadAdapter={uploadAdapter}
>
  <CommentBadge count={2} unreadCount={1} onClick={() => setOpen(true)} />
  <DocumentEditor
    valueJson={doc}
    onChangeJson={setDoc}
    commentsAdapter={adapter}
    uploadAdapter={uploadAdapter}
    commentsCurrentUser={{ id: 'priya', name: 'Priya Nair' }}
    commentsUsers={teamMembers}
  />
  <CommentsPanel
    newThreadAnchor={{ kind: 'text', blockId: 'b1', from: 0, to: 15, quote: 'Enterprise tier' }}
  />
</CommentsProvider>
```

### React Exports

- **`<CommentsProvider>`**: Binds a `CommentEngine` instance for `docId`, loads threads, listens to real-time updates, and shares context via `useCommentsContext()`.
- **`<CommentsPanel>`**: Full thread list with `open | resolved | mine | all` filter tabs, search input, new-thread composer, and skeleton/empty states.
- **`<CommentThread>`**: Single thread card showing resolved/open/orphan badges, quoted anchor excerpt, collapsed reply expander, and inline `<CommentComposer>`.
- **`<CommentItem>`**: Author avatar, relative timestamp, edited indicator, inline editing, delete tombstone handling, failed-send retry/discard buttons, attachment chips, and `<ReactionBar>`.
- **`<CommentComposer>`**: Draft-backed composer with `@` `<MentionPicker>`, file upload button, and `Cmd/Ctrl + Enter` submission.
- **`<MentionPicker>` / `<ReactionBar>` / `<CommentBadge>`**: Standalone UI primitives; hooks `useCommentsContext()`, `useThreads()`, and `useComposer()` expose headless state.

## Angular Usage

Wrap your template in `<d7-comments-provider>` (which scopes an isolated `D7CommentsService` instance) and place `<d7-comment-badge>` and `<d7-comments-panel>` inside:

```ts
import { Component } from '@angular/core';
import {
  D7CommentsProviderComponent,
  D7CommentsPanelComponent,
  D7CommentBadgeComponent,
} from '@design7/angular';
import { createInMemoryCommentAdapter, createMockUploadAdapter } from '@design7/core';

@Component({
  standalone: true,
  imports: [D7CommentsProviderComponent, D7CommentsPanelComponent, D7CommentBadgeComponent],
  template: `
    <d7-comments-provider
      [scope]="{ resourceId: 'deal-101' }"
      [adapter]="adapter"
      [uploadAdapter]="uploadAdapter"
      [currentUser]="{ id: 'priya', name: 'Priya Nair' }"
      [mentionCandidates]="[{ id: 'ben', name: 'Ben Okafor' }]"
    >
      <d7-comment-badge [count]="1" [unreadCount]="1" />
      <d7-comments-panel [newThreadAnchor]="{ kind: 'card', boardId: 'deals', cardId: 'deal-101' }" />
    </d7-comments-provider>
  `,
})
export class DealCommentsComponent {
  readonly adapter = createInMemoryCommentAdapter();
  readonly uploadAdapter = createMockUploadAdapter();
}
```

### Angular Exports

- **`D7CommentsProviderComponent` (`<d7-comments-provider>`) & `D7CommentsService`** (signal state + `CommentEngine` lifecycle)
- **`D7CommentsPanelComponent` (`<d7-comments-panel>`)**
- **`D7CommentThreadComponent` (`<d7-comment-thread>`)**
- **`D7CommentItemComponent` (`<d7-comment-item>`)**
- **`D7CommentComposerComponent` (`<d7-comment-composer>`)**
- **`D7MentionPickerComponent` (`<d7-mention-picker>`)**
- **`D7ReactionBarComponent` (`<d7-reaction-bar>`)**
- **`D7CommentBadgeComponent` (`<d7-comment-badge>`)**

Live demos: [React Comments](https://d7ui.com/playground?doc=comments) · [Angular Comments](https://d7ui.com/angular/playground/comments)

## Host options (0.18.0)

- **Compact box:** `composerVariant="compact"` puts the avatar, text and send button in one row; `showComposerAvatar={false}` leaves the avatar out. `composerPlaceholder` sets the hint of the new-thread box. The box grows with the text up to eight lines.
- **Permissions:** `canReply` (follows `canComment` when not given) and `canMute` (allowed when not given).
- **Panel parts:** `filters` chooses the filter tabs and `showSort` adds sorting. `showFilters`, `showSearch`, `showFormatting`, `showTitle`, `showUnread`, `showHint` and `showReactions` switch parts off.
- Page anchors take a `label`, and line breaks in a comment are shown.
