# Diagram, PDF viewer, image editor, barcode and print

New in suite 0.15.0, in `@design7/react` and `@design7/angular`.

## `Diagram` / `<d7-diagram>`

A flowchart and org chart editor: add and connect shapes, label connectors, lay the diagram out, read it as a list, and export SVG, PNG or JSON. Every drag action also has a keyboard or menu way.

```tsx
<Diagram title="Order flow" defaultValue={data} onChange={setData} />
```

Props: `value?`, `defaultValue?`, `onChange?`, `title?`, `height?`, `readOnly?`. The value is `DiagramData`: `{ version: 1, nodes, edges }`. Shapes are `step`, `terminator`, `decision`, `data`, `round` and `text`; connectors are elbow, straight or curved. From core 0.16.0 an elbow connector goes around shapes it would otherwise cross.

## `PdfViewer` with page data

With `documentData` the viewer adds thumbnails, outline, search, highlights, notes, drawing, form fields and printing.

```tsx
<PdfViewer title="Agreement" documentData={{ pages, outline, fields }} src="/agreement.pdf" />
```

The viewer does not read PDF files. Supply the pages (a picture, a canvas drawing function or text positions) from your server or your own PDF library. `src` is then used for Download. Annotations and form values can be controlled with `annotations` / `onAnnotationsChange` and `formValues` / `onFormValuesChange`.

## `ImageEditor` / `<d7-image-editor>`

Crop, turn, adjust, filter, draw, and add text and shapes. The original picture is never changed.

```tsx
<ImageEditor src="/photo.jpg" fileName="photo.jpg" onSave={upload} />
```

Props: `src`, `fileName?` (its ending chooses PNG, JPEG or WebP), `value?`, `defaultValue?`, `onChange?`, `onSave?`, `onCancel?`, `height?`. A picture from another site must allow cross-origin use, or it cannot be saved.

From 0.16.0 a mark can be resized after it is added, by its handles or with the arrow keys, and the crop takes a custom ratio.

## `Barcode` / `<d7-barcode>`

Code 128, EAN-13 and QR codes drawn as SVG.

```tsx
<Barcode value="D7-SKU-0412" />
<Barcode value="8901234567894" format="ean13" />
<Barcode value="https://d7ui.com" format="qr" />
```

Props: `value`, `format?` (`'code128'`, `'ean13'`, `'qr'`), `moduleWidth?` and `barHeight?` in millimetres, `showText?`, `quietZone?`. Keyboard-type scanners need no component: an ordinary input receives the code.

## `PrintLayout` / `<d7-print-layout>`

Pages for A4, A5, an 80 mm roll or label sheets, with repeating table headings, carried-forward lines, page numbers and totals kept together. Printing and saving as PDF use the browser's print dialog.

Main props: `size?`, `orientation?`, `margin?`, `header?`, `continuationHeader?`, `columns?`, `rows?`, `footer?`, `carry?`, `repeatHead?`, `pageNumbers?`, and for labels `renderLabel?`, `labelsAcross?`, `labelHeight?`. In React, `apiRef.current.print()` opens the print dialog. Tax and totals are calculated by your app.

## Grid editing

- **Cell editors:** `editorType` also takes `daterange`, `person`, `relation`, `url` and `email`. `onCreateOption` lets people add a choice, and `rangePresets` offers ready-made date ranges.
- **Formatted text:** `formattedField` keeps formatting beside the plain value used for sorting, filtering and CSV.
- **Dialog editing:** `editMode="dialog"` edits a whole row, full screen on a phone. `editForm` supplies your own form.

## Chat workspace

Sidebar rows accept a `menu` (handled by `onItemAction`), `ChangedFiles` lists changed files with Undo and Review, and the side panel shows several documents as tabs with a Changes view.
