# Android look

`@design7/react-native` can draw its components in an Android look: tonal colours with a purple primary, pill buttons, outlined fields, a flat top app bar, a bottom bar with a pill under the selected item, dropdown menus, rounded dialogs and a dark snackbar. The look is a theme option, so the same components and props work in every look. Every phone on this page runs the real components in the [React Native demo](https://d7ui.com/react-native/playground/android-theme).

::: info Version 0.x
`@design7/react-native` is published on npm under the `latest` tag. It is still a 0.x package, so APIs may change between minor releases.
:::

The look is inspired by the Android design language. It uses no platform assets, icons or fonts, and is not made or endorsed by Google.

## Turn it on

Set `platformTheme="android"` on `ThemeProvider`. Light and dark follow `mode`, as before.

```tsx
import { ThemeProvider } from '@design7/react-native';

export default function App() {
  return (
    <ThemeProvider mode="system" platformTheme="android">
      <Root />
    </ThemeProvider>
  );
}
```

To build the theme yourself, use `createAndroidTheme(tokens)`, or the ready-made `androidLightTheme` and `androidDarkTheme`. Components read `theme.look` (`'default'`, `'ios'` or `'android'`) and, in the Android look, `theme.android` (`AndroidLook`): the page and tonal surface colours (`surface1` to `surface5`), the primary, secondary and tertiary containers, the outline colours, the inverse colours used by the snackbar, and the card and dialog radii.

## What changes

| Component | In the Android look |
| --- | --- |
| `Button` | Pill. Primary is filled, secondary is an outline, ghost is plain text. Sizes `sm`, `md` and `lg` are 32, 40 and 48 points high. |
| `TextInput` | Outlined field, 56 points high, 4 point corners. |
| `Checkbox` | Square with a 2 point corner. |
| `Switch` | 52 by 32 track with a thumb that grows and shows a check mark when on. |
| `Chip` | Outlined pill; a selected chip shows a check mark on the primary container colour. |
| `Card` | New `variant`: `outlined` (default), `filled` or `elevated`. |
| `NavigationBar` | Flat top app bar with plain icon actions. |
| `TabBar` | Full-width bottom bar with a pill behind the selected icon. |
| `Menu` | Dropdown card on a scrim, no Cancel button. |
| `Dialog`, `ConfirmDialog` | 28 point corners; `ConfirmDialog` uses text buttons. |
| `Sheet` | 28 point top corners and a short grabber. |
| `Toast` | Dark snackbar with a tinted action. |

Components not listed keep their default look in the Android colours.

## Top app bar and bottom bar

`NavigationBar` has four sizes in the Android look: `inline-start` (small, title beside the back button), `inline` (centred), `medium` and `large` (the title sits below the icons). Actions are plain icon buttons with a 48 point touch target. `TabBar` fills the width; the selected item's icon sits in a 64 by 32 pill and a `badge` is a red count. An `action` becomes a last item that is not selectable.

```tsx
<NavigationBar
  variant="inline-start"
  title="Deals"
  onBack={goBack}
  actions={[{ key: 'attach', label: 'Attach', icon: <Icon name="paperclip" /> }]}
/>
<TabBar
  value={tab}
  onChange={setTab}
  items={[
    { key: 'home', label: 'Home', icon: (c) => <Icon name="calendar" color={c} /> },
    { key: 'inbox', label: 'Inbox', badge: 3, icon: (c) => <Icon name="comment" color={c} /> },
  ]}
/>
```

<RnPhone example="rn-android-navigation" page="android-theme" look="android" title="Top app bar and bottom bar" />

## Tabs and drawer

`Tabs` are equal-width text tabs with a line under the selected one. `NavigationDrawer` is a vertical list of destinations with the current one in a full-width pill. Both work in every look.

| Component | Main props |
| --- | --- |
| `Tabs` | `items` (`key`, `label`, `badge`), `value`, `onChange`, `label`. Announced as a tab list. |
| `NavigationDrawer` | `items` (`key`, `label`, `icon`, `badge`), `value`, `onChange`, `label`, `header`. Announced as a menu. |

<RnPhone example="rn-android-drawer" page="android-theme" look="android" title="Tabs and drawer" />

## Cards and chips

```tsx
<Chip label="Compose" selected={on} onPress={toggle} />

<Card variant="outlined">
  <Text variant="title">Accessibility</Text>
  <Text variant="muted">Make apps usable by everyone.</Text>
</Card>
```

`variant` applies only in the Android look; other looks ignore it. In dark mode the selected state uses the bright primary colour, with dark text.

<RnPhone example="rn-android-cards" page="android-theme" look="android" title="Chips and cards" />

## Menus, dialogs, sheets and snackbars

The components and props are the same as in the other looks. `Menu` opens as a dropdown card in the middle of the screen, because it has no anchor position yet. A destructive `ConfirmDialog` keeps a filled red confirm button.

```tsx
<Menu visible={open} onClose={close} title="Sort" items={items} />
<ConfirmDialog visible={asking} title="Delete this topic?" confirmLabel="Delete"
  onCancel={cancel} onConfirm={remove} />
toast.show({ message: 'Topic saved', action: { label: 'Undo', onPress: undo } });
```

<RnPhone example="rn-android-overlays" page="android-theme" look="android" title="Menu, dialog, sheet and snackbar" />

## Rail and wide windows

These layouts work in every look. `AdaptiveScaffold` picks the navigation from the window width: a bottom bar under 600 points, a `NavigationRail` from 600 and a `NavigationDrawer` from 1440. `TwoPane` shows a list and its detail side by side from 905 points and one pane at a time below that.

```tsx
<AdaptiveScaffold items={items} value={tab} onChange={setTab}>
  <TwoPane primary={list} secondary={detail} showSecondary={detailOpen} />
</AdaptiveScaffold>

const size = useWindowSizeClass(); // 'compact' | 'medium' | 'expanded'
const both = useTwoPane();         // true from 905 points
```

| Component or hook | Description |
| --- | --- |
| `AdaptiveScaffold` | `items`, `value`, `onChange`, `header`, `label`, `width` (overrides the window width for previews and tests). |
| `NavigationRail` | `items`, `value`, `onChange`, `label`, `header`. An 80 point column; the selected item sits in a pill. |
| `TwoPane` | `primary`, `secondary`, `showSecondary`, `primaryWidth` (default 360), `width`. |
| `windowSizeClass`, `useWindowSizeClass` | Size class for a width: `compact` under 600, `medium` 600 to 1439, `expanded` 1440 and up. |
| `useTwoPane`, `TWO_PANE_MIN_WIDTH` | Whether two panes fit, and the 905 point threshold. |

Turn the phone below to Landscape to see the rail.

<RnPhone example="rn-android-adaptive" page="android-theme" look="android" title="Rail and wide window" />

## Colour and contrast

Text and control edges are measured against WCAG 2.2 AA in light and dark. Field and control outlines use the outline colour, at least 3:1 against the page; text on filled buttons and containers is above 4.5:1.

## Accessibility

- Toolbar and rail buttons keep a 48 point touch target and announce their label.
- `TabBar`, `Tabs` and `NavigationRail` use the tablist and tab roles and report the selected tab; a badge is read with the label.
- `NavigationDrawer` is a menu whose items report which one is selected.
- `Menu` items use the menu item role; a dialog is modal and closes with the escape gesture.
