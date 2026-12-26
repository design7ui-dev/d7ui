# Theming & CSS Tokens

`@design7/themes` styles every `@design7/react` component with plain CSS custom properties (`--d7-*`) and zero runtime JavaScript.

## Theme Exports

```ts
// Standard setup with Light + Dark switching:
import '@design7/themes/light.css';
import '@design7/themes/dark.css';
```

Or bring your own tokens on top of the structural stylesheet:

```ts
import '@design7/themes/base.css';
```

## Switching Light and Dark Mode

`light.css` applies light tokens on `:root` and `[data-d7-theme="light"]`. `dark.css` applies dark overrides on `[data-d7-theme="dark"]`.

Set `data-d7-theme` on `<html>`, `<body>`, or a scoped wrapper element:

```tsx
<div data-d7-theme={isDark ? 'dark' : 'light'}>
  <Grid data={rows} columns={columns} rowKey={(r) => String(r.id)} />
</div>
```

Portaled overlays (`Dialog`, `Sheet`, `ContextMenu`, `DatePicker`, dropdown popups) automatically read the nearest ancestor's `[data-d7-theme]` attribute so popups match the theme of their trigger.

## Customizing Tokens

Override any `--d7-*` variable in your own stylesheet after importing `@design7/themes/light.css`:

```css
:root {
  --d7-color-accent: #0f766e;
  --d7-color-accent-fg: #0f766e;
  --d7-radius-sm: 6px;
  --d7-radius-md: 10px;
}

[data-d7-theme='dark'] {
  --d7-color-accent: #14b8a6;
  --d7-color-accent-fg: #2dd4bf;
}
```

## Optional Modern Look

From `0.14.0` a second look ships beside the current one: new neutrals, stronger control borders, one focus ring, pill badges and two densities. Nothing changes until you opt in.

```tsx
import '@design7/themes/base.css';
import '@design7/themes/light.css';
import '@design7/themes/dark.css';
import '@design7/themes/modern.css';

<div data-d7-look="modern" data-d7-theme="light">{app}</div>
```

Add `data-d7-density="compact"` or `"comfortable"` to tighten or open up controls and rows. To go back, remove `data-d7-look`.

## Programmatic Design Tokens (`@design7/tokens`, `0.4.0`)

Need token values in TypeScript or JavaScript (for example to style canvas/SVG charts or generate custom stylesheets)? Install [`@design7/tokens`](/api/tokens):

```ts
import { darkTokens, formatThemeCss, lightTokens, tokensToCssVariables } from '@design7/tokens';
```

## CSS Custom Properties Reference

### Typography, Spacing & Radii

| Token | Light Default | Description |
| --- | --- | --- |
| `--d7-font-family` | `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` | Base font stack |
| `--d7-font-size-xs` | `0.75rem` | Small labels / helper text |
| `--d7-font-size-sm` | `0.875rem` | Body / input / cell text |
| `--d7-font-size-md` | `1rem` | Headings / large controls |
| `--d7-font-weight-normal` | `400` | Regular weight |
| `--d7-font-weight-medium` | `500` | Medium weight |
| `--d7-font-weight-semibold` | `600` | Headers / labels / active items |
| `--d7-line-height` | `1.5` | Base line height |
| `--d7-spacing-1` | `0.25rem` | `4px` spacing step |
| `--d7-spacing-2` | `0.5rem` | `8px` spacing step |
| `--d7-spacing-3` | `0.75rem` | `12px` spacing step |
| `--d7-spacing-4` | `1rem` | `16px` spacing step |
| `--d7-spacing-8` | `2rem` | `32px` spacing step |
| `--d7-radius-sm` | `6px` | Small corner radius (inputs, badges) |
| `--d7-radius-md` | `8px` | Medium corner radius (cards, dialogs) |
| `--d7-radius-lg` | `12px` | Large corner radius (shells, grid wrappers) |

### Icons and motion

| Token | Default | Purpose |
| --- | --- | --- |
| `--d7-icon-size-xs` / `-sm` / `-md` / `-lg` | `12px` / `16px` / `20px` / `24px` | Named icon sizes |
| `--d7-icon-stroke-small` | `1.5px` | Regular stroke at 16 px and below |
| `--d7-icon-stroke-large` | `2px` | Regular stroke at 24 px and above |
| `--d7-icon-stroke-bold-extra` | `0.5px` | Extra stroke of the bold weight |
| `--d7-motion-draw` | `400ms` | Draw-in of a status icon ring, check or cross |
| `--d7-motion-spin` | `800ms` | One turn of the loading spinner |
| `--d7-motion-pulse` | `1200ms` | Warning and info pulse |
| `--d7-motion-shake` | `450ms` | Failed icon shake |
| `--d7-motion-dots` | `900ms` | One cycle of the dot animations |
| `--d7-motion-sync` | `1200ms` | One turn of syncing, one bob of saving |
| `--d7-duration-fast` | `100ms` | Hover and colour changes |
| `--d7-duration-base` | `200ms` | Most enter and exit motion (dialog, toast, popover, accordion) |
| `--d7-duration-slow` | `300ms` | Large surfaces such as the sheet |
| `--d7-duration-max` | `500ms` | Ceiling for UI feedback |
| `--d7-ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Changes that stay in place |
| `--d7-ease-enter` | `cubic-bezier(0, 0, 0.2, 1)` | Things appearing: fast start, soft stop |
| `--d7-ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Things leaving |

When the system asks for reduced motion, the four `--d7-duration-*` tokens drop to near zero, so dialogs, sheets, toasts, popovers, menus and the accordion jump to their end state instead of moving. Use the scale in your own CSS (`transition: opacity var(--d7-duration-base) var(--d7-ease-standard)`) and your components follow the same rule.

### Colors (Light & Dark Defaults)

| Token | Light | Dark |
| --- | --- | --- |
| `--d7-color-surface` | `#ffffff` | `#0e1018` |
| `--d7-color-on-surface` | `#0f1222` | `#eceef7` |
| `--d7-color-muted` | `#575c73` | `#9aa0b8` |
| `--d7-color-hover` | `#f3f4fa` | `#171a26` |
| `--d7-color-border` | `#e3e5ee` | `#262a3b` |
| `--d7-color-border-subtle` | `#eef0f6` | `#1c1f2d` |
| `--d7-color-border-strong` | `#cdd1e0` | `#353a50` |
| `--d7-color-thead-bg` | `#ffffff` | `#0e1018` |
| `--d7-color-header-bg` | `#f8f9fd` | `#131522` |
| `--d7-color-header-fg` | `#464b63` | `#b9bed4` |
| `--d7-color-header-hover` | `#eff1f8` | `#1d2030` |
| `--d7-color-row-hover` | `#f6f7fc` | `#151827` |
| `--d7-color-row-selected` | `#eef0ff` | `#1c2050` |
| `--d7-color-row-selected-hover` | `#e2e6ff` | `#262b6a` |
| `--d7-color-accent` | `#4c3fd8` | `#5848ec` |
| `--d7-color-accent-fg` | `#4c3fd8` | `#a8b4ff` |
| `--d7-color-on-accent` | `#ffffff` | `#ffffff` |
| `--d7-color-danger` | `#b8232d` | `#ff8a8f` |
| `--d7-color-danger-solid` | `#b8232d` | `#d12a37` |
| `--d7-color-danger-bg` | `#fdf1f2` | `#3a1418` |
| `--d7-color-info` | `#0a64a8` | `#82c8ff` |
| `--d7-color-info-bg` | `#eaf4fc` | `#0f2a44` |
| `--d7-color-success` | `#157345` | `#62e0a3` |
| `--d7-color-success-bg` | `#ecf8f1` | `#0c2e1f` |
| `--d7-color-warning` | `#8a4a06` | `#f4c052` |
| `--d7-color-warning-bg` | `#fff6e4` | `#3d2a08` |
| `--d7-color-dirty` | `#fff1c7` | `#3d2a08` |
