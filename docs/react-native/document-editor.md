# Document Editor

One rich-text document format for the web and the phone. The React, Angular and React Native `DocumentEditor` all read and write the same JSON, called a **RichDoc**, so a note written in your mobile app opens in your web app, and the other way round, with no conversion step.

::: info Release & RichDoc v2
`DocumentEditor` ships in `@design7/react-native` `0.1.0`, editing `RichDoc` v1 blocks and rendering `RichDoc v2` documents (task lists, toggles, tables, inline chips, footnotes, table of contents, and annotation counts) read-only.
:::

<RnPhone example="rn-document-editor" page="document-editor" title="DocumentEditor on a phone" />

## The document format

A `RichDoc` is plain JSON: a version number and a flat list of blocks.

```json
{
  "type": "d7.richdoc",
  "version": 1,
  "blocks": [
    { "type": "heading", "level": 2, "content": [{ "text": "Site visit" }] },
    {
      "type": "paragraph",
      "content": [
        { "text": "Agreed the " },
        { "text": "handover date", "marks": ["bold"] },
        { "text": " with " },
        { "text": "Orbit", "href": "https://d7ui.com/" }
      ]
    },
    { "type": "listItem", "list": "bullet", "content": [{ "text": "Send the quote" }] }
  ]
}
```

- **Blocks (v1 editable):** `paragraph`, `heading` (levels 1 to 3), `listItem` (`bullet` or `ordered`, nested with `indent`), `quote`, `code` and `divider`.
- **RichDoc v2 (read-only on mobile):** `list` (`bullet` / `ordered` / `task` checkboxes), `toggle`, `table`, `image`, `toc`, `footnote`, inline `chip` pills, and `annotations` summary badge.
- **Marks on text:** `bold`, `italic`, `underline`, `strike` and `code`, plus `href` for a link.
- **Unsupported content:** future/unknown blocks are kept as `unsupported` blocks, shown read-only and written back unchanged, so saving never loses them.

## Use it on each platform

The prop names follow one pattern everywhere: a JSON value in, a JSON change out.

```tsx
// React Native
import { DocumentEditor } from '@design7/react-native';

<DocumentEditor
  label="Meeting notes"
  defaultValueJson={saved}
  onChangeJson={(doc) => save(doc)}
/>
```

```tsx
// React
import { DocumentEditor } from '@design7/react';

<DocumentEditor valueJson={doc} onChangeJson={setDoc} />
```

```html
<!-- Angular -->
<d7-document-editor [(valueJson)]="doc" />
```

The web editors keep their HTML `value` and `onChange` for existing code. Use either one, not both.

## Convert

The converters live in `@design7/core` (and are re-exported by `@design7/react-native`). They have no dependencies.

```ts
import {
  parseRichDoc,
  richDocFromHtml,
  richDocFromMarkdown,
  richDocToHtml,
  richDocToMarkdown,
  richDocToPlainText,
} from '@design7/core';

const { doc, warnings } = richDocFromHtml(oldHtmlFromYourDatabase);
richDocToHtml(doc);       // for email and print
richDocToMarkdown(doc);   // for export
richDocToPlainText(doc);  // for search and previews
parseRichDoc(jsonText);   // validates saved JSON
```

`richDocFromHtml` reads HTML saved by other editors: the standard tags plus inline styles for bold, italic, underline and strike-through. Anything RichDoc cannot hold is reported in `warnings` (for example `unsupported-style` for a text colour, `heading-level` for `<h4>`, `unsafe-link`) and degraded to plain text. Nothing is dropped silently, and links with unsafe addresses are removed.

## React Native editor

- **Block by block:** one text input per paragraph, heading, list item, quote or code block. Enter starts a new block, and Backspace at the start joins it to the one before.
- **Toolbar:** bold, italic, underline, strike-through, inline code, headings 1 to 3, bulleted and numbered lists with indent and outdent, quote, divider, link, undo and redo. Every button is at least 44 points and has an accessible name and selected state.
- **Formatting:** select text and tap a button. With a cursor and no selection, the next text you type takes the format.
- **Read-only mode:** `readOnly` shows the formatted text with tappable links and no toolbar.
- **No native module:** it uses only React Native components. `react-native-svg` is not needed.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `valueJson` / `defaultValueJson` | `RichDoc \| string` | none | Controlled and initial document, as an object or JSON text. |
| `onChangeJson` | `(doc: RichDoc) => void` | none | Called after every change with the whole document. |
| `label`, `placeholder`, `helperText`, `error` | `string` | none | Field text, like the other inputs. |
| `toolbarMode` | `'full' \| 'basic'` | `'full'` | Basic shows bold, italic, underline, lists and link. |
| `readOnly`, `disabled` | `boolean` | `false` | Read-only formatted view, or a dimmed locked editor. |
| `showUndoRedo`, `showWordCount` | `boolean` | `true`, `false` | Undo and redo buttons, and a word count. |
| `avoidKeyboard`, `keyboardVerticalOffset` | `boolean`, `number` | `true`, `0` | Lifts the editor above the keyboard. |
| `onLinkPress` | `(href: string) => void` | opens with `Linking` | Called when a link is tapped in read-only mode. |

## Limits in this version

- Tables, images and mentions are read-only blocks.
- Comments and tracked changes are not part of the format.
- Markdown has no underline, so `richDocToMarkdown` writes `<u>…</u>`, and a literal `<u>` in Markdown reads as underline. Line breaks inside a block become spaces in Markdown.
