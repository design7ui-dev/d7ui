# Attachments & Comments

Mobile-first file upload queues and threaded discussions from `@design7/react-native`, built on `@design7/core` `UploadEngine` and `CommentEngine` with zero native-picker runtime dependencies.

<RnPhone example="rn-attachments" page="attachments" title="Attachments on a phone" />

## Attachments

`@design7/react-native` injects a lightweight `FilePickerAdapter` interface so your app can plug in `expo-document-picker`, `expo-image-picker`, or custom pickers while sharing validation, retries, and `AttachmentDoc` JSON with React and Angular.

```tsx
import {
  useAttachments,
  FileDropzone,
  UploadProgress,
  AttachmentList,
  AttachmentPreview,
  type FilePickerAdapter,
} from '@design7/react-native';

const picker: FilePickerAdapter = {
  pickFiles: async () => selectedFiles,
  takePhoto: async () => cameraPhoto,
};

const { items, rejected, summary, online, announcement, addCandidates, remove, retry, retryAll, cancelAll, dismissRejected } =
  useAttachments({
    adapter: uploadAdapter,
    rules: { maxFiles: 4, maxSize: 5 * 1024 * 1024 },
  });

<FileDropzone pickerAdapter={picker} onFilesPicked={(files) => void addCandidates(files)} />
<UploadProgress summary={summary} online={online} onRetryAll={retryAll} onCancelAll={cancelAll} />
<AttachmentList
  items={items}
  rejected={rejected}
  announcement={announcement}
  onRemove={remove}
  onRetry={(id) => retry(id)}
  onDismissRejected={dismissRejected}
  onPreview={(item) => setActivePreviewId(item.id)}
/>
<AttachmentPreview
  visible={activePreviewId !== null}
  items={items}
  activeId={activePreviewId}
  onActiveIdChange={setActivePreviewId}
  onClose={() => setActivePreviewId(null)}
/>
```

### Exports

| Symbol | Role |
| --- | --- |
| `useAttachments(options)` | Headless hook wrapping `@design7/core` `UploadEngine` |
| `FileDropzone` | `>=44pt` touch-target pick-file / camera trigger button group |
| `UploadProgress` | Overall batch progress bar with byte counts & transfer rate |
| `AttachmentList` | `list`, `compact` (removable pill chips), and `grid` layouts + polite live announcements |
| `AttachmentThumb` | Thumbnail image or file-extension badge |
| `AttachmentPreview` | Modal bottom `Sheet` previewing images and attachment metadata with Prev/Next controls |

## Comments

<RnPhone example="rn-comments" page="comments" title="Comments on a phone" />

```tsx
import { CommentsProvider, CommentsPanel, CommentBadge } from '@design7/react-native';

<CommentsProvider
  scope={{ resourceId: 'rn-quote' }}
  adapter={adapter}
  currentUser={user}
  mentionCandidates={teamMembers}
>
  <CommentBadge count={1} unreadCount={1} onPress={() => setOpen(true)} />
  <CommentsPanel newThreadAnchor={{ kind: 'card', boardId: 'deals', cardId: 'quote-header' }} />
  <CommentsPanel asSheet visible={open} onClose={() => setOpen(false)} title="Thread details" />
</CommentsProvider>
```

### Exports

- **`CommentsProvider` / `useCommentsContext` / `useThreads` / `useComposer`**: Shared `CommentEngine` context, thread filters (`open`, `resolved`, `mine`, `all`), search, drafts, and offline retry.
- **`CommentsPanel`**: Renders inline or inside a modal bottom `Sheet` (`asSheet`, `visible`, `onClose`).
- **`CommentThread` / `Comment` / `CommentComposer` / `MentionPicker` / `ReactionBar` / `CommentBadge`**: Accessible `>=44pt` touch targets with iOS/Android live-region announcements.
