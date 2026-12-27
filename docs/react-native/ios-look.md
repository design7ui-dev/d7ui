# iOS look

`@design7/react-native` can draw its components in an iOS look: capsule buttons, grouped lists on a grey page, floating circular toolbar buttons, a floating tab bar, sheets with a round close button, and a native-style switch and slider. The look is a theme option, so the same components and props work in both looks, and you can switch per app or per screen. Every phone on this page runs the real components in the [React Native demo](https://d7ui.com/react-native/playground/ios-theme).

::: info Version 0.x
`@design7/react-native` is published on npm under the `latest` tag. It is still a 0.x package, so APIs may change between minor releases.
:::

The look is inspired by the iOS design language. It uses no platform assets, icons or fonts, and is not made or endorsed by Apple.

## Turn it on

Set `platformTheme="ios"` on `ThemeProvider`. Light and dark follow `mode`, as before.

```tsx
import { ThemeProvider } from '@design7/react-native';

export default function App() {
  return (
    <ThemeProvider mode="system" platformTheme="ios">
      <Root />
    </ThemeProvider>
  );
}
```

To build the theme yourself, use `createIosTheme(tokens)`, or the ready-made `iosLightTheme` and `iosDarkTheme`. Components read `theme.look` (`'default'` or `'ios'`) and, in the iOS look, `theme.ios` (`IosLook`): the page and fill colours, the translucent fill used by floating bars, the hairline colour, the system green, red and yellow, and the group and sheet radii.

## What changes

| Component | In the iOS look |
| --- | --- |
| `Button` | Capsule. Primary is filled, secondary is grey, ghost is plain text. Sizes `sm`, `md` and `lg` are 36, 48 and 56 points high. |
| `TextInput`, `Select` | Borderless grey field with rounded corners; `Select` shows up and down arrows and marks the chosen option with a check. |
| `Switch` | Wide track with a white capsule thumb on web and Android; the system switch on iOS devices. |
| `Slider` | Thicker track with a white capsule thumb. |
| `Checkbox` | Round. |
| `RadioGroup` | A column of choices becomes a grouped list with a check on the chosen row. |
| `SegmentedControl` | Grey capsule with a raised white segment. |
| `Card` | No border, larger radius. |
| `Badge`, `Chip` | Taller capsules; a selected `Chip` is filled. |
| `ListView` | Inset hairlines between rows. |
| `Sheet` | Larger top radius, a round close button, a centred title and a `confirm` action in the header. |
| `Menu` | A grouped action sheet with a separate Cancel capsule. |
| `Dialog`, `ConfirmDialog` | Alert with side by side capsule buttons. |
| `Toast` | Translucent capsule. |

Components not listed keep their default look.

<RnPhone example="rn-ios-controls" page="ios-theme" look="ios" title="Form controls in the iOS look" />

## Colour and contrast

The iOS look keeps WCAG 2.2 AA contrast. Text and button fills use darker shades of blue, green, red and grey than the bright system colours (for example blue `#0071E3` and red `#D70015` in light mode), and dark mode puts black text on filled blue. The bright green and red are used only where there is no text, such as the switch track and swipe buttons.

## Navigation

`NavigationBar`, `TabBar`, `BottomToolbar` and `ToolbarButton` give floating glass buttons, a large or inline title, a floating tab bar and a bottom toolbar. They work in the default look too, using the same tokens.

```tsx
<NavigationBar
  variant="large"
  title="Deals"
  subtitle="4 open · $106,300"
  onBack={goBack}
  actions={[
    { key: 'filter', label: 'Filter', icon: <Icon name="filter" size={20} /> },
    { key: 'add', label: 'New deal', prominent: true, icon: <Icon name="plus" size={20} /> },
  ]}
/>
<TabBar value={tab} onChange={setTab} items={items} action={{ label: 'Search', icon: searchIcon }} />
<BottomToolbar start={<ToolbarButton label="Cancel" />}>…</BottomToolbar>
```

| Component | Main props |
| --- | --- |
| `NavigationBar` | `variant` (`'large'`, `'inline'`, `'inline-start'`), `title`, `subtitle`, `onBack`, `leading`, `actions`. Plain actions share one capsule; `prominent` ones are filled. The centred title stays centred on the bar. |
| `TabBar` | `value`, `onChange`, `items` (`key`, `label`, `icon`, `badge`), `action` (a separate round button). Announced as a tab list. |
| `BottomToolbar` | `start`, `end`, `children`. |
| `ToolbarButton` | `icon`, `label` (the accessible name), `prominent`, `plain`, `onPress`. |

<RnPhone example="rn-ios-navigation" page="ios-theme" look="ios" title="Navigation bar and tab bar" />

## Lists

`ListSection` and `ListRow` build grouped lists. `ListSection` takes `title`, `footer` and `inset` (default `true`; `false` gives plain full-width rows, as in an indexed list). `ListRow` takes `title`, `subtitle`, `detail`, `leading`, `trailing`, `accessory` (`'chevron'`), `action` (a centred accent-coloured row), `destructive`, `onPress` and `swipeActions`. Swipe actions show round coloured buttons and are also exposed as screen reader actions on the row.

```tsx
<ListSection title="Harborline Traders">
  <ListRow title="Owner" detail="Priya Nair" accessory="chevron" onPress={openOwner} />
  <ListRow title="Renewal" trailing={<ValuePill label="June 2026" onPress={pickDate} />} />
  <ListRow title="Seats" trailing={<Stepper label="Seats" value={seats} onChange={setSeats} min={1} />} />
  <ListRow action title="Log a call" onPress={logCall} />
</ListSection>

<ListRow title="Harborline renewal" subtitle="Due this month"
  swipeActions={[{ key: 'drop', label: 'Drop', color: 'danger', icon: <Icon name="close" />, onPress: drop }]} />
```

Controls that sit at the end of a row:

| Component | Props | Description |
| --- | --- | --- |
| `Stepper` | `label`, `value`, `onChange`, `min`, `max`, `step` | Minus and plus capsule. Buttons announce "Increase" and "Decrease" with the label. |
| `PopUpButton` | `label`, `options`, `value`, `onChange`, `placeholder` | Shows the chosen value with up and down arrows and opens the options as a menu. |
| `ValuePill` | `label`, `onPress`, `accessibilityLabel` | Grey capsule that shows a value, such as a date, and opens its editor. |
| `SegmentedControl` | `label`, `options` (2 to 5), `value`, `onChange` | One segment is always chosen. Announced as a radio group. |

<RnPhone example="rn-ios-lists" page="ios-theme" look="ios" title="Grouped lists" />

## Sheets, menus and alerts

```tsx
<Sheet visible={open} onClose={close} title="New follow-up"
  confirm={{ label: 'Add follow-up', onPress: add }}>
  <TextInput label="Title" value={title} onChangeText={setTitle} />
</Sheet>

<Menu visible={menuOpen} onClose={closeMenu} title="Harborline renewal"
  items={[
    { key: 'edit', label: 'Edit deal', onPress: edit },
    { key: 'delete', label: 'Delete deal', destructive: true, onPress: askDelete },
  ]} />

<EmptyState title="No follow-ups"
  description="Deals you schedule a follow-up for show up here."
  action={{ label: 'Add follow-up', onPress: add }} />
```

`Sheet` gains `confirm` (`label`, `onPress`, `disabled`): the main header action, a filled round button with a check mark in the iOS look and a small button in the default look. In the iOS look, on a window 600 points wide or more, `Sheet` is a floating card in the middle of the screen instead of a bottom sheet.

`EmptyState` (new) shows a title, a line of text, an optional `icon` and one `action`. In the iOS look the action is a full-width capsule.

<RnPhone example="rn-ios-overlays" page="ios-theme" look="ios" title="Sheet, action sheet, alert and empty state" />

## Context menu

`ContextMenu` is a floating menu for one item: a row of up to four icon `quickActions`, then `items` with dividers (`separatorBefore`), `disabled` and `destructive` items, and submenus (an item with its own `items`). Choosing an action closes the menu and then runs it. `anchor` (`{ x, y }`) sets where it opens. It is announced as a menu; a submenu item carries a hint.

```tsx
<ContextMenu visible={open} onClose={close} label="Harborline renewal"
  quickActions={[{ key: 'attach', label: 'Attach', icon: clipIcon, onPress: attach }]}
  items={[
    { key: 'edit', label: 'Edit deal', onPress: edit },
    { key: 'move', label: 'Move to stage', separatorBefore: true,
      items: [{ key: 'won', label: 'Won', onPress: markWon }] },
  ]} />
```

## Date and time pickers

`DatePicker` is a month calendar. Values are `YYYY-MM-DD` strings. Props: `label`, `value`, `onChange`, `min`, `max`, `weekStart` (`0` Sunday or `1` Monday), `locale` (default `'en-US'`). Each day is a button named with its full date.

`TimePicker` has hour, minute and AM or PM wheels that snap to a row. Values are 24 hour `HH:mm` strings. Props: `label`, `value`, `onChange`, `minuteStep` (`1`, `5`, `10`, `15` or `30`), `hour12` (default `true`). Each wheel is an adjustable control for screen readers, with increment and decrement actions.

```tsx
<DatePicker label="Renewal date" value={day} onChange={setDay} min="2026-01-01" />
<TimePicker label="Reminder time" value={time} onChange={setTime} minuteStep={5} />
```

<RnPhone example="rn-ios-pickers" page="ios-theme" look="ios" title="Context menu, date picker and time picker" />

## Share sheet, colour picker and keyboard bars

| Component | Props | Description |
| --- | --- | --- |
| `ActivityView` | `visible`, `onClose`, `title`, `subtitle`, `preview`, `headerAction`, `note`, `people`, `apps`, `actions`, `rows` | A share sheet: rows of people, apps and round actions that scroll sideways, then a list of more actions. A floating card on a window 600 points wide or more. |
| `FaceIdPrompt` | `visible`, `status` (`'scanning'`, `'success'`, `'failed'`), `label` | The face-check mark in a black rounded square at the top of the screen. It draws the mark only; your app starts and ends the check. The label is announced when it changes. |
| `ColorPicker` | `label`, `value`, `onChange`, `opacity`, `onOpacityChange`, `presets` | Grid, Spectrum and Sliders modes, optional opacity and a row of quick colours. Values are `#RRGGBB`; every swatch is a button named with its colour. |
| `FindBar` | `value`, `onChangeText`, `matches`, `onPrevious`, `onNext`, `onDone`, `replace` | A search bar for the top of the keyboard, with a match count, arrows and an optional replace row. |
| `KeyboardToolbar` | `onPrevious`, `onNext`, `onDone` | Up and down arrows to move between fields and a check to finish. |

The keyboard itself is the system keyboard; `FindBar` and `KeyboardToolbar` draw only the bar above it.

<RnPhone example="rn-ios-share" page="ios-theme" look="ios" title="Share sheet and face-check prompt" />

<RnPhone example="rn-ios-color" page="ios-theme" look="ios" title="Colour picker" />

<RnPhone example="rn-ios-keyboard" page="ios-theme" look="ios" title="Bars above the keyboard" />

## Accessibility

- Back, action and tab buttons have accessible names; the tab bar is a tab list and badges are read with the tab.
- Swipe actions are also available as screen reader actions on the row.
- Stepper buttons announce "Increase" and "Decrease" with their label; the time wheels are adjustable controls.
- Floating bars use translucent fills with a hairline edge; text keeps AA contrast on the fill in both modes.
- The look needs no extra dependency. Blur behind floating bars is not part of the package; the bars use a flat translucent fill.

## Shapes and the tab bar (`0.11.0`)

Grouped lists, cards and `StatCard` use a 14 pt radius and sheets a 16 pt radius on the iOS look; `Accordion` rows are separated by hairlines. The `TabBar` is a flat bar by default (see [Navigation](./navigation)); pass `variant="floating"` for the glass pill.
