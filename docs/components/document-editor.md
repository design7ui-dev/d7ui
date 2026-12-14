# Document Editor (Alpha)

`DocumentEditor` is a page-like editor for the shared [RichDoc JSON](/react-native/rich-text-editor), in `@design7/react`. It is an alpha: the API and the look can still change before it is final. The document you save is the same JSON the React Native `RichTextEditor` and the web `RichTextEditor` read and write, so it opens unchanged on all three.

Try it in the [React demo](https://d7ui.com/playground/documenteditor).

## What it does

- **Header:** an editable title, a slot for your save state ("Saved", "Saving...") and a slot for your own action buttons.
- **Toolbar:** one sticky row with undo, redo, block type (paragraph, headings 1 to 3, bulleted and numbered list, quote, code block), bold, italic, underline, strike-through, code and link.
- **Floating bar:** select text and a small bar with the same marks appears above the selection. Escape hides it.
- **Markdown shortcuts:** `#`, `##`, `###`, `-`, `*`, `1.`, `>` and three backticks followed by a space (or Enter for the backticks) convert the block as you type, and `---` makes a divider. Backspace right after a shortcut undoes it.
- **Lists:** Enter continues the list, Enter on an empty item leaves it, Tab and Shift+Tab change the nesting, and numbers update as you edit.
- **Keyboard:** Ctrl or Cmd with B, I, U, K (link), Z and Y. Alt+F10 moves focus to the toolbar and Escape returns to the text.
- **Layout:** a page on a quieter canvas (`layout="sheet"`, the default) or the full width (`layout="full"`).

Not in the alpha yet: tables, images, mentions, comments, suggestions and Ask AI. Content of those kinds that arrives in a document is kept unchanged and shown read-only.

## Usage

```tsx
import { useState } from 'react';
import { DocumentEditor } from '@design7/react';
import type { RichDoc } from '@design7/core';

export function Notes({ saved }: { saved: RichDoc }) {
  const [doc, setDoc] = useState<RichDoc>(saved);
  const [title, setTitle] = useState('Q3 product spec');
  return (
    <DocumentEditor
      value={doc}
      onChange={setDoc}
      title={title}
      onTitleChange={setTitle}
      saveState="Saved"
      showFooter
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `RichDoc` | — | The document. A new value from your code replaces the text; the editor's own output is ignored. |
| `onChange` | `(doc: RichDoc) => void` | — | Called with the whole document after every edit. |
| `readOnly` | `boolean` | `false` | Hides the toolbar and blocks editing. |
| `disabled` | `boolean` | `false` | Blocks editing and sets `aria-disabled`. |
| `title` / `onTitleChange` | `string` / `(title: string) => void` | — | Title in the header bar. The header shows when `title`, `saveState` or `actions` is set. |
| `saveState` / `actions` | `ReactNode` | — | Slots in the header. |
| `layout` | `'sheet' \| 'full'` | `'sheet'` | Page on a canvas, or full width. |
| `showFooter` | `boolean` | `false` | Word count and reading time under the page. |
| `placeholder` | `string` | `'Type # for a heading, - for a list'` | Hint shown in an empty document. |
| `aria-label` | `string` | `'Document'` | Accessible name of the text area. |

## Accessibility

- The text area is a `textbox` with `aria-multiline` (a `document` with `aria-readonly` when read-only).
- The toolbars are `role="toolbar"` with arrow-key navigation; toggle buttons report `aria-pressed`.
- Links accept only `http`, `https`, `mailto`, `tel`, relative paths and anchors.
- The page passes the automated WCAG 2.2 AA checks in Light and Dark.
