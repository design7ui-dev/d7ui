# Inputs & Actions

Form fields, choices and action controls. Every component below is exported from `@design7/react-native`, and runs live in a phone frame in the [React Native demo](https://d7ui.com/react-native/playground/inputs).

::: info Version 0.x
`@design7/react-native` is published on npm under the `latest` tag. It is still a 0.x package, so APIs may change between minor releases.
:::

<RnPhone example="rn-formfield" page="inputs" title="Form fields on a phone" />

## FormField

Adds a label, required mark, helper text and error to any control.

A read-only value and a required checkbox with an error.

```tsx
<FormField label="Consent" required error={agree ? undefined : 'Required before saving'}>
  <Checkbox label="The customer agreed to be contacted" checked={agree} onChange={setAgree} />
</FormField>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Field label. |
| `required` | `boolean` | `false` | Shows a required mark. |
| `helperText` | `string` | — | Hint under the control. |
| `error` | `string` | — | Error message; replaces the hint. |

**Accessibility**

- Errors are announced when they appear.

## TextInput

A labelled text field with helper text, errors and a disabled state. Every React Native TextInput prop passes through.

Type in the fields; the email error clears when the address is valid.

```tsx
<TextInput label="Company" required value={company} onChangeText={setCompany}
  placeholder="Harborline Traders" helperText="As it appears on invoices" />
<TextInput label="Email" value={email} onChangeText={setEmail}
  keyboardType="email-address" autoCapitalize="none" error={emailError} />
<TextInput label="Customer ID" value="CUS-10442" disabled />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Accessible name and visible label. |
| `required` | `boolean` | `false` | Required mark. |
| `helperText / error` | `string` | — | Hint, or an error that is announced when it appears. |
| `disabled` | `boolean` | `false` | Not editable. |
| `containerStyle` | `StyleProp<ViewStyle>` | — | Style of the wrapper; style applies to the input. |

**Accessibility**

- The label is the accessible name.
- The error is announced and reported as the field's hint.

## TextArea

A multi-line TextInput with a visible number of rows.

Five visible lines and a live count in the helper text.

```tsx
<TextArea label="Call notes" rows={5} value={notes} onChangeText={setNotes}
  helperText={`${notes.length} / 500 characters`} maxLength={500} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `number` | `4` | Visible lines. |
| `...TextInputProps` | `—` | — | Everything TextInput takes, except multiline. |

**Accessibility**

- Same as TextInput.

## Select

Pick one option. On phones the options open in a bottom sheet.

Tap the field to open the options inside the phone.

```tsx
<Select label="Stage" required placeholder="Choose a stage" options={stages}
  value={stage} onChange={setStage} helperText="Opens a bottom sheet"
  error={stage === undefined ? 'Choose a stage' : undefined} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Accessible name and sheet title. |
| `options` | `{ value, label }[]` | — | Options in order. |
| `value / onChange` | `V \| undefined / (value: V) => void` | — | Controlled value. |
| `placeholder` | `string` | `'Select…'` | Shown when there is no value. |
| `required / helperText / error / disabled` | `boolean / string / string / boolean` | — | As on TextInput. |

**Accessibility**

- Announced as a combo box with its value and whether it is expanded.
- The sheet is modal and closes with the escape gesture or the Android back button.

## Checkbox

A labelled checkbox with an indeterminate state.

Tap the items; the parent shows mixed when only some are checked.

```tsx
<Checkbox label="All follow-ups" checked={all} indeterminate={some}
  onChange={(v) => setItems(items.map(() => v))} />
<Checkbox label="Send the quote" checked={items[0]} onChange={…} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | — | Checked state. |
| `onChange` | `(checked: boolean) => void` | — | Called with the new state. |
| `label` | `string` | — | Accessible name. |
| `indeterminate` | `boolean` | `false` | Mixed state. |
| `disabled` | `boolean` | `false` | Not pressable. |

**Accessibility**

- Announced as a checkbox: checked, not checked or mixed.
- The whole row, label included, is the touch target.

## RadioGroup

One choice from a short list, in a column or a row. Radio is exported for custom layouts.

Tap an option to choose it.

```tsx
<RadioGroup label="Priority" value={priority} onChange={setPriority} options={[
  { value: 'low', label: 'Low' },
  { value: 'normal', label: 'Normal' },
  { value: 'high', label: 'High' },
]} />
<RadioGroup label="Follow up by" direction="row" value={channel} onChange={setChannel} options={channels} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Group label. |
| `options` | `{ value, label, disabled? }[]` | — | Choices. |
| `value / onChange` | `V \| undefined / (value: V) => void` | — | Controlled value. |
| `direction` | `'row' \| 'column'` | `'column'` | Layout. |
| `Radio` | `{ selected, label, onPress, disabled }` | — | A single radio button. |

**Accessibility**

- Announced as a radio group with its label; each option reports whether it is selected.

## Switch

The platform switch with a label, coloured from the tokens.

Tap a switch to toggle it.

```tsx
<Switch label="Push notifications" value={push} onValueChange={setPush} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `boolean` | — | On or off. |
| `onValueChange` | `(value: boolean) => void` | — | Called with the new value. |
| `label` | `string` | — | Accessible name. |
| `disabled` | `boolean` | `false` | Not changeable. |

**Accessibility**

- Announced as a switch, on or off.

## Slider

Choose a number in a range by dragging, with steps and a formatted value.

Drag the thumbs; the expected value updates.

```tsx
<Slider label="Discount" value={discount} onChange={setDiscount}
  min={0} max={40} step={5} formatValue={(v) => `${v}%`} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / onChange` | `number / (value: number) => void` | — | Controlled value. |
| `label` | `string` | — | Accessible name. |
| `min / max / step` | `number` | `0 / 100 / 1` | Range and step. |
| `formatValue` | `(value: number) => string` | `String` | Shown next to the label and read to screen readers. |
| `disabled` | `boolean` | `false` | Not changeable. |

**Accessibility**

- Adjustable: screen reader users swipe up or down to change it by one step.
- The formatted value is read out.

## ButtonGroup

Groups related buttons, such as a segmented view switcher.

A view switcher and a vertical group of actions.

```tsx
<ButtonGroup label="Pipeline view">
  <Button size="sm" variant={view === 'list' ? 'primary' : 'secondary'} onPress={() => setView('list')}>List</Button>
  <Button size="sm" variant={view === 'board' ? 'primary' : 'secondary'} onPress={() => setView('board')}>Board</Button>
</ButtonGroup>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Accessible name of the group. |
| `vertical` | `boolean` | `false` | Stack the buttons. |
| `children` | `ReactNode` | — | Buttons. |

**Accessibility**

- Announced as a toolbar with its label.

## Chip

A compact toggle, filter or removable tag.

Toggle the filters or remove a tag.

```tsx
<Chip label="Open" selected={filters.includes('Open')} onPress={() => toggle('Open')} />
<Chip label="Renewal" onRemove={() => remove('Renewal')} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Chip text. |
| `selected / onPress` | `boolean / () => void` | — | Toggle chip. |
| `onRemove` | `() => void` | — | Adds a "Remove &lt;label&gt;" button. |
| `disabled` | `boolean` | `false` | Not pressable. |

**Accessibility**

- A toggle chip reports whether it is selected.
- The remove button has its own label and touch target.

## Avatar

A person or company picture, or their initials when there is no image.

Initials in three sizes, and as a list item leading element.

```tsx
<Avatar name="Priya Nair" size="sm" />
<Avatar name="Ben Okafor" />
<Avatar name="Marco Rossi" size="lg" source={{ uri: photoUrl }} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Used for the initials and the accessible name. |
| `source` | `ImageSourcePropType` | — | Picture; initials show while it loads or if it fails. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Diameter. |

**Accessibility**

- Announced as an image named after the person.

## Additional Form, Dropdown & Picker Controls (`0.11.0`)

- **`Form` & `useFormContext`:** Shared validation context (`errors?`, `errorSummary?`, `layout?`, `disabled?`, `onSubmit?` with busy spinner state).
- **`TextBox`, `MaskedTextBox`, `NumericTextBox`, `OtpInput`, `TagInput` & `CheckboxGroup`:** Rich inputs with prefix/suffix/clear (`TextBox`), pattern masking (`MaskedTextBox`), clamped steppers (`NumericTextBox`), single-field SMS/paste OTP entry (`OtpInput`), validated tag pills (`TagInput`), and ordered checkbox lists (`CheckboxGroup`).
- **`DropdownList`, `ComboBox`, `MultiSelect`, `AutoComplete`, `TreeSelect` & `ListBox`:** Bottom-sheet pickers with search, creatable entries, multi-selection, typeahead filtering (`filterOptions`), hierarchical tree selection, and dual-list transfer (`ListBox`).
- **`SelectButton`, `SegmentedControl`, `Stepper`, `DropdownButton`, `SplitButton` & `FloatingActionButton`:** Choice bars, compact incrementers, action menu buttons, and corner FABs (`extended?`, `position?`, `size?`).
- **`DatePicker`, `TimePicker`, `DateRangePicker`, `DateTimePicker` & `ColorPicker`:** Sheet-based calendar, 12h/24h time, date-range, datetime, and hex swatch/slider pickers.

