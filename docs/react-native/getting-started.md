# React Native (Alpha)

`@design7/react-native` brings Design7 UI to iOS and Android apps. It uses the same Light and Dark design tokens as the web packages (`@design7/tokens`), resolved to numbers that React Native styles accept, and the same headless logic (`@design7/core`), so the mobile grid sorts, filters and searches exactly like the web `Grid`.

::: warning Alpha
The package is published as `0.1.0-alpha.N` on the npm `next` tag until 0.1.0 is declared final. APIs may still change between alpha releases.
:::

<RnPhone example="rn-showcase" page="overview" title="React Native demo home screen" />

## Try it in the browser

The [React Native demo](https://d7ui.com/react-native/) shows every component running live inside a phone frame. You can pick a small, standard or large screen size, switch Light and Dark, and rotate to landscape. Sheets, dialogs and menus open inside the phone.

The previews run the real components in your browser through react-native-web. Spacing, colours and behaviour match the package, but fonts, native switches and scrolling are the browser's, so check final details on a device or simulator.

## Install

```sh
npm install @design7/react-native@next
```

Peer dependencies:

- **`react`:** version 19.
- **`react-native`:** version 0.79 or later.
- **`react-native-svg`:** version 15 or later. It is optional and needed only for `Icon`.

With Expo:

```sh
npx expo install @design7/react-native@next react-native-svg
```

## Theming

Wrap your app in `ThemeProvider`. `mode` is `'light'`, `'dark'` or `'system'` (the default, which follows the device setting).

```tsx
import { Button, Text, ThemeProvider, useTheme } from '@design7/react-native';

export default function App() {
  return (
    <ThemeProvider mode="system">
      <Text variant="title">Good morning, Priya</Text>
      <Button onPress={logCall}>Log a call</Button>
    </ThemeProvider>
  );
}

function Swatch() {
  const theme = useTheme(); // colors, fontSize, fontWeight, lineHeight, spacing, radius, elevation
  return <View style={{ backgroundColor: theme.colors.accent, borderRadius: theme.radius.md }} />;
}
```

To build your own theme from tokens, use `createNativeTheme(tokens)` and pass the result as `theme`. `lightTheme`, `darkTheme` and `toPx()` are also exported.

## Components

| Group | Components |
| --- | --- |
| [Foundations](/react-native/foundations) | `ThemeProvider`, `useTheme`, `Text`, `Button`, `Card`, `Stack`, `Badge`, `Separator`, `Icon` (from `@design7/react-native/icon`) |
| [Inputs & Actions](/react-native/inputs) | `FormField`, `TextInput`, `TextArea`, `Checkbox`, `RadioGroup` / `Radio`, `Switch`, `Slider`, `Select`, `ButtonGroup`, `Chip`, `Avatar` |
| [Overlays](/react-native/overlays) | `Sheet`, `Dialog`, `ConfirmDialog`, `Menu`, `ToastProvider` / `useToast`, `Toast` |
| [Lists & Grid](/react-native/lists) | `ListItem`, `ListView`, `GridList` (search, sort, quick filters and selection on `@design7/core`, virtualized for 10,000+ rows) |
| [Data and editing](/react-native/data-grid) | `DataGrid` on the shared grid JSON, and [`RichTextEditor`](/react-native/rich-text-editor) on the shared RichDoc JSON |

On phones, popovers and menus open as bottom sheets, and there are no tooltips, because touch screens have no hover. Every overlay is modal for screen readers and closes with the platform escape gesture or the Android back button.

## Accessibility

- **Touch targets:** every interactive component keeps a 44-point touch target (`MIN_TOUCH_TARGET`).
- **Screen readers:** components expose their role, state and value. Inputs use their `label` as the accessible name, and errors are announced when they appear.
- **Light and Dark:** both themes use the same contrast-checked tokens as the web packages.

## Status

| Item | Status |
| --- | --- |
| Version | `0.1.0-alpha.N` on the `next` tag |
| Platforms | iOS and Android via React Native 0.79+ and Expo |
| Web | Not a supported target. The playground previews use react-native-web for demonstration only. |
