# Icon Specification

Every Design7 icon follows one specification, so icons from `@design7/core` look the same in React, Angular and React Native. The rules below are what each icon is checked against before a release.

## Drawing rules

| Rule | Value |
| --- | --- |
| Canvas | 24 × 24 units (`viewBox="0 0 24 24"`) |
| Live area | 20 × 20 units, 2 units of padding on every side |
| Centre line | Every stroke centre line lies between 3 and 21 on both axes, so the painted stroke stays inside the padding |
| Style | Outline only: `fill="none"`, `stroke="currentColor"`, round line caps and round line joins |
| Stroke | One stroke weight per icon; the weight comes from the size tokens below, never from the drawing |
| Snapping | Every vertex, centre, radius and edge sits on a 0.5 unit step |
| Fills | Only small dots (radius at most 1.5) may be filled |
| Elements | `path`, `rect` and `circle` only |

Keylines for the basic shapes: circle 20, square 18, wide rectangle 20 × 16, tall rectangle 16 × 20.

## Sizes and stroke weights

An icon is drawn once and rendered at three sizes. The stroke gets slightly thicker, relative to the size, as the icon gets smaller, so small icons stay legible.

| Size | Live area | Padding | Regular stroke | Bold stroke |
| --- | --- | --- | --- | --- |
| 16 px | 14 px | 1 px | 1.5 px | 2 px |
| 20 px | 17 px | 1.5 px | 1.75 px | 2.25 px |
| 24 px | 20 px | 2 px | 2 px | 2.5 px |

A 12 px size exists for dense grids only and uses the 16 px stroke. `currentColor` means an icon takes the text colour of its parent, so it follows the Light and Dark themes.

## Using icons

`Icon` (React, `<d7-icon>` in Angular, `Icon` from `@design7/react-native/icon`) draws any icon by name. `size` takes a number or a name, and `weight` takes `regular` or `bold`:

```tsx
import { Icon } from '@design7/react';

<Icon name="componentGrid" size="md" weight="bold" />
```

| Size name | Pixels |
| --- | --- |
| `xs` | 12 |
| `sm` | 16 |
| `md` | 20 |
| `lg` | 24 |

The same values are design tokens: `--d7-icon-size-xs`, `-sm`, `-md`, `-lg` and the stroke widths `--d7-icon-stroke-small`, `--d7-icon-stroke-large` and `--d7-icon-stroke-bold-extra`. An icon without a text label beside it is decorative and hidden from screen readers.

## Animated status icons

`StatusIcon` (React), `<d7-status-icon>` (Angular) and `StatusIcon` (React Native) show a state that changes over time: `loading`, `loadingDots`, `success`, `error`, `warning`, `info`, `syncing`, `saving`, `offline` and `thinking`.

```tsx
<StatusIcon name="success" size="lg" />
<StatusIcon name="loading" label="Saving your work" />
<StatusIcon name="loading" announce={false} /> {/* text beside it already says it */}
```

- Outcome icons play once: the ring and the mark draw in, failed shakes, warning and info pulse. Progress icons (`loading`, `syncing`, `saving`, `thinking`) loop.
- Timings are the `--d7-motion-draw`, `-spin`, `-pulse`, `-shake`, `-dots` and `-sync` tokens, so a theme can change them in one place.
- When the system asks for reduced motion, the icon stops moving and shows its final state.
- Each icon is a polite live region named after its status, or after `label`. Never use it as the only signal: pair it with text or a colour change.

## Checking an icon

The repository check reads every icon descriptor in `@design7/core` and reports each rule an icon breaks, with the icon name and the offending coordinate. A release does not ship an icon that fails it.
