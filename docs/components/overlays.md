# Overlays & Feedback

## `Dialog`

Accessible modal dialog rendered in a portal with focus capture/restoration, backdrop click, exit motion (`prefers-reduced-motion` aware), and stacked `Escape` handling.

```tsx
import { Button, Dialog } from '@design7/react';

<Dialog
  open={open}
  onClose={() => setOpen(false)}
  title="Confirm Export"
  size="md"
  footer={
    <>
      <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
      <Button variant="primary" onClick={handleConfirm}>Export</Button>
    </>
  }
>
  Export 1,240 filtered rows to Excel?
</Dialog>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | **required** | Controls dialog visibility |
| `onClose` | `() => void` | **required** | Called on close button, backdrop click, or `Escape` |
| `title` | `ReactNode` | — | Modal heading |
| `children` | `ReactNode` | **required** | Modal body content |
| `footer` | `ReactNode` | — | Action buttons footer |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Dialog max-width |
| `inline` | `boolean` | `false` | Render directly inline without viewport backdrop or portal |
| `closeOnBackdrop` | `boolean` | `true` | Close when clicking outside panel |
| `closeOnEscape` | `boolean` | `true` | Close when pressing `Escape` |
| `initialFocus` | `'container' \| 'first-control'` | `'container'` | Where focus lands on open: the dialog itself (a screen reader reads the title first) or the first control in the body |


## `Sheet`

Slide-in drawer/sheet anchored to the left, right, or bottom viewport edge with animated mount/unmount transitions.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | **required** | Controls sheet visibility |
| `onClose` | `() => void` | **required** | Close callback |
| `side` | `'left' \| 'right' \| 'bottom'` | `'right'` | Edge the sheet slides from |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Width (`left`/`right`) or max-height (`bottom`) |
| `inline` | `boolean` | `false` | Render directly inline without portal or backdrop lock |
| `title` / `footer` | `ReactNode` | — | Header title and footer action slots |
| `closeOnBackdrop` / `closeOnEscape` | `boolean` | `true` | Dismiss behavior |


## `Tooltip`, `Popover`, `Popconfirm` & `ConfirmDialog`

- **`Tooltip`:** Hover/focus or always-visible hint (`content`, `placement?: 'top' | 'bottom' | 'left' | 'right'`, `open?`, `defaultOpen?`, `trigger?`, `offset?`, `disabled?`, `children`) with `Escape` dismissal and fade exit transition. Since 0.15.0, `target="[data-tooltip]"` lets one tooltip serve every matching element, showing its `data-tooltip` text.
- **`Popover`:** Portaled or inline-anchored directional overlay (`content`, `title?`, `placement?: 'top' | 'right' | 'bottom' | 'left'`, `panelWidth?`, `label?`, `triggerVariant?`, `triggerSize?`, `renderTrigger?`, `open?`, `defaultOpen?`, `inline?`, `onOpenChange?`) with stacked `Escape` handling and trigger focus return.
- **`Popconfirm`:** Confirmation popover anchored to a trigger (`title`, `description?`, `tone?: 'default' | 'danger'`, `confirmLabel?`, `cancelLabel?`, `loading?`, `placement?`, `open?`, `defaultOpen?`, `onConfirm?`, `onCancel?`, `onOpenChange?`), moving initial focus to Cancel.
- **`ConfirmDialog`:** Confirmation modal composing `Dialog` + `Button` (`open`, `onConfirm`, `onCancel`, `title?`, `message`, `confirmLabel?`, `cancelLabel?`, `confirmVariant?: 'primary' | 'danger'`, `loading?`, `size?`, `inline?`).

## `Alert`

Contextual status banner with severity tones, optional title, action slot, and dismiss button.

```tsx
import { Alert, Button } from '@design7/react';

<Alert
  severity="warning"
  title="Unsaved changes"
  closable
  onClose={() => setShow(false)}
  action={<Button size="sm" variant="outline">Review</Button>}
>
  You have 3 modified rows waiting to be saved.
</Alert>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `severity` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Tone (`warning`/`danger` use `role="alert"`; others use `role="status"`) |
| `title` | `ReactNode` | — | Bold heading above message body |
| `icon` | `ReactNode \| false` | severity icon | Custom icon, or `false` to hide |
| `closable` | `boolean` | `false` | Show dismiss button |
| `onClose` | `() => void` | — | Dismiss callback |
| `action` | `ReactNode` | — | Trailing action slot |


A destructive `ConfirmDialog` (`confirmVariant="danger"`) focuses Cancel. Toasts pause while hovered or focused; set `pauseOnHover={false}` to turn that off.

## `ToastProvider` & `useToast()`

Portal toast notification system. Wrap your app with `<ToastProvider>` and call `useToast()` anywhere inside.

```tsx
import { Button, ToastProvider, useToast } from '@design7/react';

function SaveButton() {
  const { toast } = useToast();
  return (
    <Button
      variant="primary"
      onClick={() => toast({ title: 'Saved', message: 'Changes applied.', severity: 'success' })}
    >
      Save
    </Button>
  );
}

export function Root() {
  return (
    <ToastProvider position="bottom-right" maxToasts={5}>
      <SaveButton />
    </ToastProvider>
  );
}
```

- **`Toast`:** Standalone notification card (`title?`, `message`, `severity?: AlertSeverity`, `onDismiss?`, `className?`) reused by `<ToastProvider>` and inline previews.
- **`ToastProviderProps`:** `position` (`'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'`, default `'bottom-right'`), `maxToasts` (default `5`), `children`.
- **`useToast()` returns:** `{ toasts, toast(options), dismiss(id), clear() }`.
- **`ToastOptions`:** `{ title?, message, severity?: AlertSeverity, duration?: number }` (`duration: 0` disables auto-dismiss; default `4000` ms).


## `ProgressBar` & `Spinner`

```tsx
import { ProgressBar, Spinner } from '@design7/react';

<ProgressBar value={65} max={100} label="Uploading CSV" showValue variant="accent" />
<ProgressBar label="Processing..." /> {/* Indeterminate when value is omitted */}
<Spinner size="md" label="Loading rows" />
```

- **`ProgressBarProps`:** `value?`, `max` (`100`), `variant` (`'accent' | 'success' | 'warning' | 'danger'`), `size` (`'sm' | 'md'`), `label?`, `showValue?`.
- **`SpinnerProps`:** `size` (`'sm' | 'md' | 'lg' | number`, default `'md'`), `label` (`'Loading'`), `decorative` (`false`).


## `Skeleton`

Loading placeholder (`variant?: 'text' | 'circle' | 'rect'`, `width?`, `height?`, `lines?`, `animated?: boolean`).

