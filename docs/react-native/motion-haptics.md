# Motion and haptics

Every `@design7/react-native` component takes its motion from the same tokens as the web packages, and asks for haptics through a hook. Both are in `@design7/react-native`.

::: info Version 0.x
`@design7/react-native` is published on npm under the `latest` tag. It is still a 0.x package, so APIs may change between minor releases.
:::

## Motion

Durations are `fast` (100 ms), `base` (200 ms), `slow` (300 ms) and `max` (500 ms). The curves are `standard`, `enter` and `exit`, the same as `--d7-duration-*` and the easing tokens. When the system asks for reduced motion the durations collapse to zero and only the end state shows.

```tsx
import { motionTiming, useReduceMotion } from '@design7/react-native';

const reduce = useReduceMotion();
motionTiming(value, 1, { duration: 'base', easing: 'enter', reduce }).start();
```

| Export | Description |
| --- | --- |
| `useReduceMotion(override?)` | Follows the system setting; the override wins when set. |
| `motionEasing(name)` | An easing function for `standard`, `enter` or `exit`. |
| `motionMs(name, reduce)` | Milliseconds for a duration step, `0` when reduced. |
| `motionTiming(value, to, options)` | An `Animated.timing` with the token duration and curve. |
| `useEnterMotion(distance?)` | Opacity and a small rise for something that appears. |

The switch, list swipe, toast, sheet, dialog and chart entry use these.

## Haptics

The kit plays no haptics itself and adds no dependency. Components call `onHaptic` with one of five kinds and your app maps them to its own library.

| Kind | Played by |
| --- | --- |
| `selection` | A choice that changes: tabs, segmented control, radio, checkbox, switch, slider steps, menu items. |
| `impact` | A deliberate act, such as choosing a destination or starting to talk. |
| `success` | A success toast, or confirming a dialog. |
| `warning` | A warning toast, or a destructive menu item or confirm. |
| `error` | An error toast. |

```tsx
<Tabs items={items} value={tab} onChange={setTab} onHaptic={(kind) => Haptics.selectionAsync()} />
```
