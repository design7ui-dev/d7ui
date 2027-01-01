# Rich Document Editor

A full-featured document editor for long-form writing, built on the shared `RichDoc` JSON format, so the same document can be edited in React, Angular and React Native. It has three modes (**edit**, **suggest** and **view**), margin comment threads, tracked suggestions, version history with a compare view, `@` mentions, image upload, an Ask AI prompt that works with any provider through an adapter, and Markdown or HTML export. `value` is controlled: the editor reports each edit through `onChange` and you store the new document.

## Example

::: code-group

```tsx [React]
import { useState } from 'react';
import { RichDocumentEditor } from '@design7/react';
import { createRichDoc, type RichDoc } from '@design7/core';

export function Notes() {
  const [doc, setDoc] = useState<RichDoc>(() =>
    createRichDoc([
      { type: 'heading', level: 1, content: [{ text: 'Release notes' }] },
      { type: 'paragraph', content: [{ text: 'Start writing, ' }, { text: 'bold', marks: ['bold'] }] },
    ]),
  );
  return (
    <RichDocumentEditor
      value={doc}
      onChange={setDoc}
      title="Release notes"
      author="Alex"
      aria-label="Release notes"
    />
  );
}
```

```ts [Angular]
import { Component, signal } from '@angular/core';
import { D7RichDocumentEditorComponent } from '@design7/angular';
import { createRichDoc, type RichDoc } from '@design7/core';

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [D7RichDocumentEditorComponent],
  template: `
    <d7-rich-document-editor
      [value]="doc()"
      (valueChange)="doc.set($event)"
      title="Release notes"
      author="Alex"
      aria-label="Release notes"
    />
  `,
})
export class NotesComponent {
  readonly doc = signal<RichDoc>(
    createRichDoc([
      { type: 'heading', level: 1, content: [{ text: 'Release notes' }] },
      { type: 'paragraph', content: [{ text: 'Start writing' }] },
    ]),
  );
}
```

```tsx [React Native]
import { useState } from 'react';
import { RichDocumentEditor, createRichDoc, type RichDoc } from '@design7/react-native';

export function Notes() {
  const [doc, setDoc] = useState<RichDoc>(() =>
    createRichDoc([
      { type: 'heading', level: 1, content: [{ text: 'Release notes' }] },
      { type: 'paragraph', content: [{ text: 'Start writing' }] },
    ]),
  );
  return (
    <RichDocumentEditor
      value={doc}
      onChange={setDoc}
      title="Release notes"
      accessibilityLabel="Release notes"
    />
  );
}
```

:::

## Props

Angular uses the same names as inputs; it emits `valueChange` (a `RichDoc`), `valueV2Change`, `modeChange`, `titleChange` and `exportDoc` instead of the `on...` callbacks. Where a row differs by framework it is noted.

| Prop | Type | Default | Purpose |
| --- | --- | --- | --- |
| `value` | `RichDoc \| RichDocV2` | required | The document (controlled). Version 1 and version 2 documents are both accepted |
| `onChange` | `(doc: RichDoc) => void` | none | Called with a version 1 document after every edit |
| `onChangeV2` | `(doc: RichDocV2) => void` | none | Called with the native version 2 document after every edit |
| `readOnly` | `boolean` | `false` | Lock the document to view mode with no editing switch |
| `disabled` | `boolean` | `false` | Disable the editor actions |
| `mode` | `'edit' \| 'suggest' \| 'view'` | `'edit'` (`'view'` when `readOnly`) | Controlled or initial mode |
| `onModeChange` | `(mode) => void` | none | Called when the mode changes |
| `title` | `string` | none | Document title in the top bar |
| `onTitleChange` | `(title: string) => void` | none | Called when the title is edited (React Native: makes the title editable in edit mode) |
| `author` / `updatedAt` | `string` | none | Byline under the title |
| `initialComments` | `readonly DocCommentThread[]` | none | Initial margin comment threads |
| `onAskAi` | `(prompt, doc) => Promise<string> \| string` | none | Simple Ask AI handler returning reply text |
| `aiAdapter` | `DocumentAiAdapter` | none | Provider-neutral Ask AI adapter returning answers or structured suggestions |
| `onUploadImage` | `(file) => Promise<RichUploadedImage> \| RichUploadedImage` | none | Image upload handler (receives a `File` on the web, a picked file on React Native) |
| `uploadAdapter` | `UploadAdapter` | none | Upload adapter for drag and drop and the file picker |
| `pickerAdapter` | `FilePickerAdapter` | none | React Native only: host file picker, adds "Choose from library" to the image sheet |
| `mentionSource` | `readonly RichMentionOption[]` | built-in sample list (web) | Suggestions for the `@` picker |
| `loading` | `boolean` | `false` | Show an accessible loading status |
| `error` | `string` | none | Show an error banner above the document |
| `offline` | `boolean` | `false` | Show a non-blocking offline banner while edits stay local |
| `history` | `readonly` version snapshots | none | Saved versions for the compare view |
| `onExport` | `(format: 'markdown' \| 'html', content: string) => void` | none | Receives the exported content. On the web, when omitted, the browser downloads the file |
| `saveState` | `ReactNode` (Angular: `string`) | none | Slot for your save status in the top bar |
| `actions` | `ReactNode` | none | Slot for host actions (share, export) at the right of the top bar (React and React Native) |
| `layout` | `'canvas' \| 'sheet' \| 'full'` | `'canvas'` | Seamless surface, soft page frame, or full width |
| `showFooter` | `boolean` | `false` | Compact footer with word and character count (also in the overflow menu) |
| `placeholder` | `string` | built-in | Shown when the document is empty |
| `aria-label` | `string` | `'Document'` (Angular) | Accessible name (React Native: `accessibilityLabel`) |
| `className` | `string` | none | Extra class on the root (web) |
| `currentUser` | `string` | `'You'` | React Native only: name used for new comments, replies and reactions |
| `onLinkPress` | `(href: string) => void` | none | React Native only: link press handler |
| `testID` | `string` | none | React Native only: test identifier |

## Notes

- **Modes:** edit changes the document, suggest records changes as suggestions for review, and view is read-only. Mode changes are announced to screen readers on React Native ("View mode. Document is read-only.").
- **Keyboard (web):** Alt+F10 moves focus from the document to the top-bar controls; Esc dismisses the floating toolbar, link, image, Ask AI and zoom popups. In suggest mode, Backspace and Delete mark text as deleted instead of removing it.
- **Typing aids:** the default placeholder in Angular hints at `/` for commands, `@` for mentions and `#` for a heading.
- **Shared format:** the document is plain JSON (`RichDoc` or `RichDocV2`), so you can save it, send it to a server, and open it in any of the three editors.
- **Not documented here:** the full block and mark schema, the `DocumentAiAdapter` request and response shapes and the version snapshot shape; see the type definitions shipped with the packages.

## `DocumentEditor` toolbar buttons

`toolbarItems` lists the buttons to show: `undo`, `redo`, `paragraph`, `heading1`, `heading2`, `heading3`, `bold`, `italic`, `underline`, `strikethrough`, `code`, `bulletList`, `numberList`, `blockquote`, `codeBlock`, `divider`, `link`, `image`, `table`, `mention`, `alignLeft`, `alignCenter`, `alignRight`, `clearFormatting`.

## Mentions and forms (0.18.0)

- The mention and `/` lists open next to the cursor, also inside dialogs.
- `mentionFormat` saves and reads mentions as your own text: `serialize({ id, name })` returns the saved text, and `pattern` is a global expression with the named groups `id` and `name`.
- `d7-document-editor` works with Angular forms (`formControlName`, `formControl`, `ngModel`).
- Pressing a format button again removes the format, and undo reverses it (inline code is not part of undo).
