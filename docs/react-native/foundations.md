# Foundations

Theme, typography, buttons, surfaces and icons. Every component below is exported from `@design7/react-native`, and runs live in a phone frame in the [React Native demo](https://d7ui.com/react-native/playground/foundations).

::: info Version 0.x
`@design7/react-native` is published on npm under the `latest` tag. It is still a 0.x package, so APIs may change between minor releases.
:::

<RnPhone example="rn-buttons" page="foundations" title="Buttons and foundations on a phone" />

## ThemeProvider

Gives every component the Light or Dark theme resolved from the Design7 tokens. Also exports useTheme, createNativeTheme, lightTheme, darkTheme and toPx.

Text variants and the resolved colour tokens. Switch Light and Dark above the phone.

```tsx
import { ThemeProvider, useTheme } from '@design7/react-native';

export default function App() {
  return (
    <ThemeProvider mode="system">
      <Home />
    </ThemeProvider>
  );
}

function Swatch() {
  const theme = useTheme();
  return <View style={{ backgroundColor: theme.colors.accent, borderRadius: theme.radius.md }} />;
}
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `'light' \| 'dark' \| 'system'` | `'system'` | Colour mode; system follows the device setting. |
| `theme` | `NativeTheme` | `built-in` | Replace the theme, for example one made with createNativeTheme(tokens). |
| `useTheme()` | `NativeTheme` | — | colors, fontSize, fontWeight, lineHeight, spacing, radius, elevation. |
| `createNativeTheme(tokens)` | `(tokens) => NativeTheme` | — | Builds a theme from @design7/tokens values, converting rem to points. |

**Accessibility**

- Both themes use the same contrast-checked colour tokens as the web packages.

## Text

Themed text with four typography presets. Every React Native Text prop passes through.

Title, body, muted and caption text, plus a truncated line.

```tsx
<Text variant="title" accessibilityRole="header">Harborline renewal</Text>
<Text>The customer asked for a two-year term.</Text>
<Text variant="muted">Last contacted 3 days ago</Text>
<Text variant="caption">Updated 09:41</Text>
<Text numberOfLines={1}>A long line that truncates…</Text>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'body' \| 'title' \| 'muted' \| 'caption'` | `'body'` | Typography preset from the tokens. |
| `...TextProps` | `React Native TextProps` | — | numberOfLines, accessibilityRole, style and the rest pass through. |

**Accessibility**

- Text scales with the system font size.
- Mark screen titles with accessibilityRole="header".

## Button

Pressable button with four variants, three sizes, loading and disabled states, and a leading element.

Tap "Save" to see the loading state.

```tsx
<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Delete</Button>
<Button size="sm">Small</Button>
<Button loading={saving} onPress={save}>Save</Button>
<Button leading={<Icon name="plus" size={16} color="#fff" />}>New deal</Button>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'primary'` | Visual style. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Every size keeps a 44 pt touch target (MIN_TOUCH_TARGET). |
| `loading` | `boolean` | `false` | Shows a spinner and reports the button as busy. |
| `disabled` | `boolean` | `false` | Not pressable; reported as disabled. |
| `block` | `boolean` | `false` | Full width. |
| `leading` | `ReactNode` | — | Element before the label, such as an Icon. |
| `onPress` | `() => void` | — | Called on tap; other Pressable props pass through. |

**Accessibility**

- Announced as a button with its label.
- Busy and disabled states are reported to screen readers.

## Card

A raised surface with an optional title and subtitle.

The four elevation steps.

```tsx
<Card title="Harborline renewal" subtitle="Due Friday · $48,000" elevation="md">
  <Text variant="muted">Negotiation</Text>
</Card>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading, announced as a header. |
| `subtitle` | `string` | — | Caption under the title. |
| `elevation` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'sm'` | Shadow depth. |
| `children` | `ReactNode` | — | Card content. |

**Accessibility**

- The title is announced as a header so screen reader users can jump between cards.

## Stack

A flex container with token spacing between its children.

Columns, rows, spacing and wrapping.

```tsx
<Stack gap={2}>…</Stack>
<Stack direction="row" gap={3}>…</Stack>
<Stack direction="row" justify="space-between">…</Stack>
<Stack direction="row" gap={2} wrap>…</Stack>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `direction` | `'row' \| 'column'` | `'column'` | Flex direction. |
| `gap` | `0 \| 1 \| 2 \| 3 \| 4 \| 8` | `0` | Spacing step from the tokens. |
| `align / justify` | `alignItems / justifyContent` | — | Flex alignment. |
| `wrap` | `boolean` | `false` | Wrap children onto new lines. |

**Accessibility**

- Layout only; it adds nothing for screen readers.

## Badge

A short status label in six colour variants.

The six variants, and badges on a card.

```tsx
<Badge label="Overdue" variant="danger" />
<Badge label="Won" variant="success" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Badge text. |
| `variant` | `'neutral' \| 'accent' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'neutral'` | Colour. |

**Accessibility**

- Read as a single text element.
- Colour is never the only signal: the label says the status.

## Separator

A hairline divider, horizontal or vertical, optionally inset.

Dividers between rows and between items in a row.

```tsx
<Separator />
<Separator inset={4} />
<Separator orientation="vertical" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Direction of the line. |
| `inset` | `spacing step` | `0` | Indent at the start. |

**Accessibility**

- Hidden from screen readers.

## Icon

Every Design7 icon, drawn with react-native-svg. Import it from @design7/react-native/icon so apps without icons do not need react-native-svg.

A selection of the icons in the accent colour.

```tsx
import { Icon } from '@design7/react-native/icon';

<Icon name="calendar" size={24} color={theme.colors.accent} accessibilityLabel="Due date" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `IconName` | — | Any Design7 icon name. |
| `size` | `number` | `icon default` | Size in points. |
| `color` | `string` | `onSurface` | Stroke colour. |
| `filled` | `boolean` | `false` | Filled variant where the icon has one. |
| `accessibilityLabel` | `string` | — | Makes the icon meaningful; without it the icon is decorative. |

**Accessibility**

- Decorative and hidden from screen readers unless accessibilityLabel is set.

## Extended Primitives (`0.11.0`)

- **`Accordion`:** Expandable sections (`items`, `multiple?`, `expandedIds?`, `defaultExpandedIds?`, `onChange?`) with 44pt disclosure headers.
- **`Alert`:** Severity banner (`severity?: 'info' | 'success' | 'warning' | 'danger'`, `title?`, `action?`, `onClose?`).
- **`AvatarGroup` & `ChipList`:** Overflow avatar stack (`items`, `max?`, `size?`) and multi-chip filter/tag bar (`items`, `selectedKeys?`, `onSelect?`, `onRemove?`, `scroll?`).
- **`CodeBlock` & `CopyButton`:** Syntax/line-numbered code panel (`code`, `language?`, `title?`, `showLineNumbers?`, `onCopy?`) and standalone copy trigger (`value`, `onCopy?`, `label?`, `copiedLabel?`).
- **`EmptyState` & `StatCard`:** Zero-data prompt (`title`, `description?`, `icon?`, `action?`) and KPI metric card (`label`, `value`, `trend?`, `trendDirection?`, `trendSentiment?`, `loading?`).
- **`LayoutGrid`, `ResponsiveContainer` & `Splitter`:** Multi-column layout (`columns?`, `minChildWidth?`, `gap?`), size reporter (`aspectRatio?`, `height?`, `children`), and adjustable split view (`first`, `second`, `orientation?`, `defaultSplit?`).
- **`ProgressBar`, `Spinner`, `Skeleton` & `Rating`:** Determinate/indeterminate progress (`value?`, `max?`, `showValue?`, `variant?`), activity spinner (`size?`, `label?`), reduce-motion-aware placeholders (`variant?`, `lines?`), and 5-star rating (`value?`, `allowClear?`, `onChange?`).

