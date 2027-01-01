# Form Inputs

All form inputs support controlled (`value`/`checked` + `onChange`) and uncontrolled (`defaultValue`/`defaultChecked`) usage, labels, helper text, and error states.

## `TextBox`

```tsx
import { SearchIcon, TextBox } from '@design7/react';

<TextBox
  label="Email"
  type="email"
  placeholder="you@company.com"
  prefix={<SearchIcon size={14} />}
  showClearButton
  required
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | `''` | Controlled / initial value |
| `onChange` | `(value: string, event) => void` | — | Value change handler |
| `type` | `'text' \| 'email' \| 'password' \| 'search' \| 'url' \| 'tel'` | `'text'` | HTML input type |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control height scale |
| `showClearButton` | `boolean` | `false` | Show inline clear button when non-empty |
| `prefix` / `suffix` | `ReactNode` | — | Leading / trailing adornments |
| `label` / `helperText` / `error` | `string` | — | Field label, helper, and error message |
| `status` | `'default' \| 'success' \| 'warning' \| 'error'` | `'default'` | Validation visual state with non-color icon (Angular) |
| `selectOnFocus` | `boolean` | `false` | Select existing value on focus (Angular) |
| `appearance` | `'outlined' \| 'filled' \| 'underlined'` | `'outlined'` | Field visual style |
| `disabled` / `readOnly` / `required` | `boolean` | `false` | Input flags |

For a password field use `type="password"` with `showPasswordToggle`; the Show button is reachable with Tab.

## `TextArea`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | `''` | Controlled / initial value |
| `onChange` | `(value: string, event) => void` | — | Value change handler |
| `rows` | `number` | `3` | Initial row count |
| `maxLength` | `number` | — | Character limit |
| `autoResize` | `boolean` | `false` | Grow height automatically as content wraps |
| `showCount` | `boolean` | `false` | Display character counter |
| `label` / `placeholder` / `helperText` / `error` | `string` | — | Field metadata |
| `status` | `'default' \| 'success' \| 'warning' \| 'error'` | `'default'` | Validation visual state with non-color icon (Angular) |
| `selectOnFocus` | `boolean` | `false` | Select existing text on focus (Angular) |
| `disabled` / `readOnly` / `required` | `boolean` | `false` | Input flags |
| `onBlur` / `onKeyDown` | handlers | — | Focus left the field, or a key was pressed (Angular: `blurred`, `keyDown`) |

## `NumericTextBox`

Formatted numeric input with optional stepper buttons, min/max clamping, and decimal precision.

```tsx
import { NumericTextBox } from '@design7/react';

<NumericTextBox
  label="Salary"
  format="currency"
  currency="USD"
  min={0}
  step={1000}
  showSpinButtons
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `number \| null` | — | Numeric value |
| `onChange` | `(value: number \| null) => void` | — | Change handler |
| `min` / `max` / `step` | `number` | — | Range bounds and increment step |
| `decimals` | `number` | — | Maximum decimal places |
| `format` | `'decimal' \| 'currency' \| 'percent'` | `'decimal'` | Display formatting mode |
| `currency` | `string` | — | ISO currency code (e.g. `'USD'`) when `format="currency"` |
| `showSpinButtons` | `boolean` | — | Show `+` / `-` stepper buttons |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control height scale |

## `Checkbox`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | `false` | Checked state |
| `indeterminate` | `boolean` | `false` | Mixed/indeterminate visual state |
| `onChange` | `(checked: boolean, event) => void` | — | Change handler |
| `label` | `ReactNode` | — | Label next to checkbox |
| `disabled` / `required` | `boolean` | `false` | Field flags |
| `readOnly` | `boolean` | `false` | Show the value but ignore changes. The control stays focusable and is announced as read-only (`aria-readonly`) |
| `error` | `string` | — | Validation message |

## `CheckboxGroup`

Group of checkboxes sharing a label and error state.

```tsx
import { CheckboxGroup } from '@design7/react';

<CheckboxGroup
  label="Permissions"
  options={[
    { label: 'Read', value: 'read' },
    { label: 'Write', value: 'write' },
    { label: 'Admin', value: 'admin', disabled: true },
  ]}
  defaultValue={['read']}
  onChange={(values) => console.log(values)}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ label: ReactNode; value: string; disabled?: boolean }[]` | **required** | Checkbox items |
| `value` / `defaultValue` | `string[]` | `[]` | Controlled / initial selected values |
| `onChange` | `(values: string[]) => void` | — | Change callback |
| `label` | `string` | — | Group label |
| `direction` | `'vertical' \| 'horizontal'` | `'vertical'` | Layout direction |
| `disabled` | `boolean` | `false` | Disable all checkboxes |
| `readOnly` | `boolean` | `false` | Show the selection but ignore changes on every checkbox |
| `error` | `string` | — | Validation message |

## `RadioButton` & `RadioGroup`

```tsx
import { RadioGroup } from '@design7/react';

<RadioGroup
  label="Billing Cycle"
  direction="horizontal"
  defaultValue="annual"
  options={[
    { label: 'Monthly', value: 'monthly' },
    { label: 'Annual', value: 'annual' },
  ]}
/>
```

- **`RadioButtonProps`:** `value`, `checked?`, `defaultChecked?`, `onChange?(value, event)`, `name?`, `label?`, `disabled?`.
- **`RadioGroupProps`:** `options: RadioOption[]` (`{ label, value, disabled? }`), `value?`, `defaultValue?`, `onChange?(value)`, `name?`, `label?`, `direction` (`'vertical' | 'horizontal'`), `disabled?`, `readOnly?` (the group is announced as read-only and ignores changes), `error?`. `RadioButtonProps` also takes `readOnly?`.

## `Switch`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | `false` | Toggle state |
| `onChange` | `(checked: boolean) => void` | — | Toggle callback |
| `label` | `ReactNode` | — | Descriptive label |
| `onLabel` / `offLabel` | `string` | — | Optional text inside/beside switch states |
| `size` | `'sm' \| 'md'` | `'md'` | Visual size |
| `disabled` | `boolean` | `false` | Disable interaction |
| `readOnly` | `boolean` | `false` | Show the value but ignore changes. The control stays focusable and is announced as read-only (`aria-readonly`) |

## `Slider`

Supports both single-thumb (`number`) and dual-thumb range (`[number, number]`) selection.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `number \| [number, number]` | — | Single or range slider value |
| `onChange` | `(value: SliderValue) => void` | — | Change callback |
| `min` / `max` / `step` | `number` | `0` / `100` / `1` | Bounds and step snap |
| `range` | `boolean` | `false` | Enable dual-thumb range mode |
| `showValue` | `boolean` | `true` | Show numeric readout |
| `label` | `string` | — | Field label |
| `disabled` | `boolean` | `false` | Disable interaction |

## `Rating`

Accessible star (or custom icon) rating input.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `number` | — | Controlled / initial rating |
| `onChange` | `(value: number) => void` | — | Change callback |
| `max` | `number` | `5` | Number of rating items |
| `allowClear` | `boolean` | `false` | Click the active value to clear |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Icon size scale |
| `label` | `string` | — | Accessible field label |
| `disabled` / `readOnly` | `boolean` | `false` | Interaction flags |

## `ColorPicker`

Hex color picker with optional swatch palette and inline text input.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | — | Controlled / initial hex value (e.g. `'#4f46e5'`) |
| `onChange` | `(value: string) => void` | — | Change callback |
| `swatches` | `string[]` | — | Preset color swatches |
| `showInput` | `boolean` | `true` | Show editable hex text input |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control height scale |
| `label` | `string` | — | Field label |
| `disabled` | `boolean` | `false` | Disable interaction |
| `readOnly` | `boolean` | `false` | Show the color but do not let the user type a value or open the swatches |

## `OtpInput`

Multi-slot PIN / OTP input with auto-advance on digit entry and paste support.

```tsx
import { OtpInput } from '@design7/react';

<OtpInput
  label="Verification Code"
  length={6}
  onComplete={(code) => verify(code)}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `length` | `number` | `6` | Number of input slots |
| `value` / `defaultValue` | `string` | `''` | Controlled / initial value |
| `onChange` | `(value: string) => void` | — | Change callback (fires on each keystroke) |
| `onComplete` | `(value: string) => void` | — | Fires when all slots are filled |
| `mask` | `boolean` | `false` | Mask values like a password field |
| `alphanumeric` | `boolean` | `false` | Allow letters in addition to digits |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Slot height scale |
| `label` | `string` | — | Accessible field label |
| `disabled` | `boolean` | `false` | Disable interaction |

## `Form` & `useFormContext()`

Accessible `<form>` container supporting vertical, horizontal, and inline layouts, top-level error summaries, `<fieldset disabled>`, and context-based field error lookup.

```tsx
import { Button, Form, TextBox } from '@design7/react';

<Form
  layout="vertical"
  errorSummary={errors.length ? errors : undefined}
  onSubmit={handleSave}
  actions={<Button type="submit" variant="primary">Save</Button>}
>
  <TextBox label="Name" required />
</Form>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `'vertical' \| 'horizontal' \| 'inline'` | `'vertical'` | Field arrangement |
| `gap` | `SpaceScale` | `3` | Spacing between fields |
| `disabled` | `boolean` | `false` | Disables all descendant form controls |
| `errors` | `Record<string, string \| undefined>` | `{}` | Reactive field error map exposed by `useFormContext()` / `D7FormContext` |
| `errorSummary` | `readonly (string \| { label: string; fieldId?: string; name?: string })[]` | — | Top-level validation messages (`role="alert"`); items with `fieldId`/`name` focus the control on click |
| `onSubmit` | `(event: FormEvent<HTMLFormElement>) => void \| Promise<void>` | — | Submit handler (prevents default page reload) |
| `actions` | `ReactNode` | — | Footer slot for submit/reset buttons |

## `MaskedTextBox`

Pattern-masked input supporting `9` / `#` (digits), `A` (letters), `*` (alphanumeric), and literal characters (e.g. `(999) 999-9999`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mask` | `string` | **required** | Mask pattern |
| `value` / `defaultValue` | `string` | `''` | Controlled / initial masked value |
| `onChange` | `(maskedValue: string, rawValue: string) => void` | — | Change callback |
| `completeChange` | `(complete: boolean) => void` | — | Fires when mask completeness toggles (Angular) |
| `showClearButton` | `boolean` | `false` | Show clear icon |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control height scale |
| `appearance` | `'outlined' \| 'filled' \| 'underlined'` | `'outlined'` | Field visual style (Angular) |
| `status` | `'default' \| 'success' \| 'warning' \| 'error'` | `'default'` | Validation visual state with non-color icon (Angular) |
| `selectOnFocus` | `boolean` | `false` | Select text on focus (Angular) |
| `label` / `placeholder` / `helperText` / `error` | `string` | — | Field metadata |

## `TagInput`

Free-text tags input (`<TagInput>` in `@design7/react`, `<d7-tag-input>` in `@design7/angular`). Pressing `Enter` or a configurable separator commits a tag, `Backspace` removes the last tag, pasted lists split across separators and newlines, and `maxTags` / `allowDuplicates` / `validate` guard additions with accessible inline error reporting.

```tsx
import { TagInput } from '@design7/react';

<TagInput
  label="Topics"
  defaultValue={['design', 'tokens']}
  maxTags={5}
  onChange={(tags) => console.log(tags)}
/>
```

## `FileUpload` & Attachment Primitives

Drag-and-drop, clipboard-paste, and queued file uploader backed by `@design7/core` `UploadEngine`, composing **`FileDropzone`**, **`UploadProgress`**, **`AttachmentList`**, **`AttachmentThumb`**, and **`AttachmentPreview`**.

Supports both legacy `files` / `onFilesChange` (`UploadedFileItem[]`) mode and queued `AttachmentDoc` mode (`enableQueue`, `uploadAdapter`, `rules`, `variant?: 'list' | 'compact' | 'grid'`), plus Angular equivalents (`<d7-file-upload>`, `<d7-file-dropzone>`, `<d7-upload-progress>`, `<d7-attachment-list>`, `<d7-attachment-thumb>`, `<d7-attachment-preview>`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `files` | `readonly UploadedFileItem[]` | — | Controlled file list (backward-compatible API) |
| `onFilesChange` | `(files: UploadedFileItem[]) => void` | — | Invoked on add/remove |
| `doc` / `onDocChange` | `AttachmentDoc` / `(doc: AttachmentDoc) => void` | — | Shared `AttachmentDoc` JSON v1 controlled state |
| `uploadAdapter` | `UploadAdapter` | — | Custom XHR/Fetch/Mock/S3-presigned/Chunked adapter |
| `enableQueue` | `boolean` | `false` | Enables live byte progress, retry/cancel controls, and lightbox preview |
| `variant` | `'list' \| 'compact' \| 'grid'` | `'list'` | Row list, compact removable pill chips, or thumbnail grid |
| `accept` / `multiple` / `maxSize` | `string` / `boolean` / `number` | `—` / `true` / `—` | File type, multi-select, and max-byte rules |
| `label` / `dropzoneText` / `buttonLabel` | `string` | — | Custom labels |

**Standalone Attachment Exports (`@design7/react`):** `useAttachments`, `FileDropzone`, `AttachmentThumb`, `UploadProgress`, `AttachmentList`, `AttachmentPreview`.

## `Mention`

Adds `@` mentions to the `input`, `textarea` or `contenteditable` element inside it.

```tsx
<Mention candidates={people}>
  <TextArea label="Note" />
</Mention>
```

```html
<d7-mention [candidates]="people"><d7-text-area label="Note" /></d7-mention>
```

Each candidate has an `id` and a `name`. Use `onSearch` (Angular `search`) to fetch suggestions, `trigger` for another character and `onSelect` (Angular `candidateSelected`) to record who was mentioned. Arrow keys move, Enter or Tab inserts and Escape closes.

## Added in 0.18.0

- `TextArea` with `autoResize` takes `maxRows`, after which it scrolls.
- `TextBox` takes `showSearchIcon` and `expandable` (a round icon that widens into the box). For another icon use `prefix` (Angular: an element marked `d7Prefix`).
- `TextBox`, `TextArea`, `NumericTextBox`, `MaskedTextBox` and `FieldWrapper` show the enclosing `Form`'s error for their `name`. A field's own `error` wins.
