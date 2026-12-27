# Overlays

Bottom sheets, dialogs, action menus and toasts. Every component below is exported from `@design7/react-native`, and runs live in a phone frame in the [React Native demo](https://d7ui.com/react-native/playground/overlays).

::: info Version 0.x
`@design7/react-native` is published on npm under the `latest` tag. It is still a 0.x package, so APIs may change between minor releases.
:::

<RnPhone example="rn-sheet" page="overlays" title="Bottom sheet on a phone" />

## Sheet

A bottom sheet with a title, scrolling content and a pinned footer.

Tap "Edit deal" to open the sheet inside the phone.

```tsx
<Sheet visible={open} onClose={() => setOpen(false)} title="Edit deal"
  footer={<Button block onPress={save}>Save</Button>}>
  <TextInput label="Deal name" defaultValue="Harborline renewal" />
</Sheet>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visible / onClose` | `boolean / () => void` | — | Backdrop tap, Close and the escape gesture call onClose. |
| `title` | `string` | — | Header. |
| `footer` | `ReactNode` | — | Pinned actions. |
| `dismissible` | `boolean` | `true` | Whether the user can close it. |
| `closeLabel` | `string` | `'Close'` | Label of the close button. |

**Accessibility**

- Modal for screen readers while open.
- Closes with the escape gesture or the Android back button.

## Dialog

A centred message with actions.

Tap "Sync now".

```tsx
<Dialog visible={open} onClose={close} title="Sync complete"
  description="12 contacts and 3 deals were updated."
  actions={<Button onPress={close}>OK</Button>} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visible / onClose` | `boolean / () => void` | — | Open state. |
| `title / description` | `string` | — | Heading and message. |
| `actions` | `ReactNode` | — | Buttons at the bottom. |
| `dismissible` | `boolean` | `true` | Backdrop tap and escape close it. |

**Accessibility**

- Modal for screen readers; the title is announced first.

## ConfirmDialog

Asks before a change, with a destructive style and a busy state.

Tap "Archive contact", then confirm.

```tsx
<ConfirmDialog visible={open} title="Archive this contact?" message="You can restore him later."
  confirmLabel="Archive" destructive busy={busy} onCancel={cancel} onConfirm={archive} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title / message` | `string` | — | Question and detail. |
| `confirmLabel / cancelLabel` | `string` | `'Confirm' / 'Cancel'` | Button labels. |
| `destructive` | `boolean` | `false` | Danger style for the confirm button. |
| `busy` | `boolean` | `false` | Spinner while the action runs; buttons are disabled. |
| `onConfirm / onCancel` | `() => void` | — | Handlers. |

**Accessibility**

- Same as Dialog. While busy, Cancel is disabled, the confirm button shows a spinner and the dialog cannot be dismissed.

## Menu

An action sheet of menu items, with disabled and destructive items.

Tap "More actions" and pick an item.

```tsx
<Menu visible={open} onClose={() => setOpen(false)} title="Deal actions" items={[
  { key: 'call', label: 'Log a call', onPress: logCall },
  { key: 'delete', label: 'Delete', onPress: remove, destructive: true },
]} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visible / onClose` | `boolean / () => void` | — | Open state. |
| `title` | `string` | — | Sheet title. |
| `items` | `{ key, label, onPress, destructive?, disabled? }[]` | — | Menu items. |
| `cancelLabel` | `string` | `'Cancel'` | Label of the cancel row. |

**Accessibility**

- Items are announced as menu items.
- The menu closes before the item runs.

## Toast

Short messages at the bottom of the screen. Wrap the app in ToastProvider and call useToast().show().

Tap the buttons to show toasts.

```tsx
const toast = useToast();

toast.show({ message: 'Deal saved', variant: 'success' });
const id = toast.show({ message: 'Contact archived', duration: 0,
  action: { label: 'Undo', onPress: () => toast.dismiss(id) } });
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ToastProvider.max` | `number` | `3` | Toasts shown at once. |
| `show(options)` | `{ message, variant?, duration?, action? }` | `duration 4000` | Returns an id; duration 0 keeps the toast until dismissed. |
| `dismiss(id)` | `(id: string) => void` | — | Closes a toast. |
| `Toast` | `ToastProps` | — | The toast view, for custom placement. |

**Accessibility**

- Announced as an alert without moving focus.
- Actions and the dismiss button stay reachable.

## Contextual Overlays & Command Palette (`0.11.0`)

- **`Popconfirm` & `Popover`:** Trigger-anchored confirmation prompt (`title`, `description?`, `tone?: 'default' | 'danger'`, `onConfirm?`) and rich sheet popover (`content`, `title?`, `label?`).
- **`Tooltip`:** Long-press hint bubble paired with `accessibilityHint` (`content`, `placement?: 'top' | 'bottom'`, `duration?`).
- **`CommandPalette`:** Searchable bottom-sheet launcher with grouped items, nested children drill-down, async `onSearch?`, and live result announcements (`items`, `open`, `onOpenChange`, `onSelect?`).
- **`ContextMenu` & `FaceIdPrompt`:** Nested row action menu with `quickActions?` and biometric verification status overlay (`visible`, `status`, `label`).

