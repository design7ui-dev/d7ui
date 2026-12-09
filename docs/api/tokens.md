# `@design7/tokens` API Reference

`@design7/tokens` ships the canonical Light and Dark design tokens for Design7 UI as zero-dependency TypeScript objects. `@design7/themes` compiles `light.css` and `dark.css` directly from this package.

```sh
pnpm add @design7/tokens
```

## Exports

### `lightTokens` and `darkTokens`

Typed `DesignTokens` objects containing:

- `mode`: `'light' | 'dark'`
- `typography`: `fontFamily`, `fontSizeXs`, `fontSizeSm`, `fontSizeMd`, `fontWeightNormal`, `fontWeightMedium`, `fontWeightSemibold`, `lineHeight`
- `spacing`: `1` (`0.25rem`), `2` (`0.5rem`), `3` (`0.75rem`), `4` (`1rem`), `8` (`2rem`)
- `radius`: `sm` (`6px`), `md` (`8px`), `lg` (`12px`)
- `elevation`: `none`, `sm`, `md`, `lg` (`boxShadow` for Web plus `shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius`, `elevation`)
- `color`: surface, border, header, row, accent, danger, info, success, warning, and dirty state hex values

```ts
import { darkTokens, lightTokens } from '@design7/tokens';

const lightSurface = lightTokens.color.surface; // '#ffffff'
const darkAccent = darkTokens.color.accent;    // '#5848ec'
```

### `tokensToCssVariables(tokens)`

Converts a `DesignTokens` bundle into an ordered `Record<string, string>` mapping `--d7-*` CSS custom property names to their values.

### `formatThemeCss(tokens, options?)`

Serializes a `DesignTokens` bundle into a CSS stylesheet string.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `selector` | `string` | `":root, [data-d7-theme='light']"` / `"[data-d7-theme='dark']"` | Custom CSS selector wrapping the token declarations |
| `importBase` | `boolean` | `false` | Prepend `@import './base.css';` before the selector block |

```ts
import { darkTokens, formatThemeCss, tokensToCssVariables } from '@design7/tokens';

const vars = tokensToCssVariables(darkTokens);
const customDarkCss = formatThemeCss(darkTokens, { selector: '.my-dark-theme' });
```
