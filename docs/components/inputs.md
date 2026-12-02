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
| `disabled` / `readOnly` / `required` | `boolean` | `false` | Input flags |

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
| `disabled` / `readOnly` / `required` | `boolean` | `false` | Input flags |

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
- **`RadioGroupProps`:** `options: RadioOption[]` (`{ label, value, disabled? }`), `value?`, `defaultValue?`, `onChange?(value)`, `name?`, `label?`, `direction` (`'vertical' | 'horizontal'`), `disabled?`, `error?`.

## `Switch`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | `false` | Toggle state |
| `onChange` | `(checked: boolean) => void` | — | Toggle callback |
| `label` | `ReactNode` | — | Descriptive label |
| `onLabel` / `offLabel` | `string` | — | Optional text inside/beside switch states |
| `size` | `'sm' \| 'md'` | `'md'` | Visual size |
| `disabled` | `boolean` | `false` | Disable interaction |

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
| `errors` | `Record<string, string \| undefined>` | `{}` | Field error map exposed via `useFormContext()` |
| `errorSummary` | `readonly string[]` | — | Top-level validation messages (`role="alert"`) |
| `onSubmit` | `(event: FormEvent<HTMLFormElement>) => void \| Promise<void>` | — | Submit handler (prevents default page reload) |
| `actions` | `ReactNode` | — | Footer slot for submit/reset buttons |

## `MaskedTextBox`

Pattern-masked input supporting `9` / `#` (digits), `A` (letters), `*` (alphanumeric), and literal characters (e.g. `(999) 999-9999`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mask` | `string` | **required** | Mask pattern |
| `value` / `defaultValue` | `string` | `''` | Controlled / initial masked value |
| `onChange` | `(maskedValue: string, rawValue: string) => void` | — | Change callback |
| `showClearButton` | `boolean` | `false` | Show clear icon |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control height scale |
| `label` / `placeholder` / `helperText` / `error` | `string` | — | Field metadata |

## `FileUpload`

Drag-and-drop and button file selector reusing `Button`, `Badge`, and `Alert`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `files` | `readonly UploadedFileItem[]` | — | Controlled file list |
| `onFilesChange` | `(files: UploadedFileItem[]) => void` | — | Invoked on add/remove |
| `accept` | `string` | — | Accepted file types (e.g. `'.csv,.xlsx'`) |
| `multiple` | `boolean` | `true` | Allow multiple files |
| `maxSize` | `number` | — | Maximum file size in bytes |
| `label` / `dropzoneText` / `buttonLabel` | `string` | — | Custom labels |
