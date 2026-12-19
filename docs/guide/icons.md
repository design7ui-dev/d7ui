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
| Fills | Only small dots (radius at most 1.25) may be filled |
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

## Checking an icon

The repository check reads every icon descriptor in `@design7/core` and reports each rule an icon breaks, with the icon name and the offending coordinate. A release does not ship an icon that fails it.
