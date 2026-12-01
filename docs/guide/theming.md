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

## CSS Custom Properties Reference

### Typography, Spacing & Radii

| Token | Light Default | Description |
| --- | --- | --- |
| `--d7-font-family` | `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` | Base font stack |
| `--d7-font-size-xs` | `0.75rem` | Small labels / helper text |
| `--d7-font-size-sm` | `0.875rem` | Body / input / cell text |
| `--d7-font-size-md` | `1rem` | Headings / large controls |
| `--d7-font-weight-normal` | `400` | Regular weight |
| `--d7-font-weight-semibold` | `600` | Headers / labels / active items |
| `--d7-line-height` | `1.5` | Base line height |
| `--d7-spacing-1` | `0.25rem` | `4px` spacing step |
| `--d7-spacing-2` | `0.5rem` | `8px` spacing step |
| `--d7-spacing-3` | `0.75rem` | `12px` spacing step |
| `--d7-spacing-4` | `1rem` | `16px` spacing step |
| `--d7-spacing-8` | `2rem` | `32px` spacing step |
| `--d7-radius-sm` | `4px` | Small corner radius (inputs, badges) |
| `--d7-radius-md` | `6px` | Medium corner radius (cards, dialogs) |

### Colors (Light & Dark Defaults)

| Token | Light | Dark |
| --- | --- | --- |
| `--d7-color-surface` | `#ffffff` | `#111827` |
| `--d7-color-on-surface` | `#111827` | `#f9fafb` |
| `--d7-color-muted` | `#6b7280` | `#9ca3af` |
| `--d7-color-hover` | `#f3f4f6` | `#1f2937` |
| `--d7-color-border` | `#e5e7eb` | `#374151` |
| `--d7-color-border-subtle` | `#f3f4f6` | `#1f2937` |
| `--d7-color-border-strong` | `#d1d5db` | `#4b5563` |
| `--d7-color-header-bg` | `#f9fafb` | `#1f2937` |
| `--d7-color-header-fg` | `#374151` | `#d1d5db` |
| `--d7-color-header-hover` | `#f3f4f6` | `#374151` |
| `--d7-color-row-hover` | `#f9fafb` | `#1f2937` |
| `--d7-color-row-selected` | `#eff6ff` | `#1e3a5f` |
| `--d7-color-row-selected-hover` | `#dbeafe` | `#1e40af` |
| `--d7-color-accent` | `#1d4ed8` | `#2563eb` |
| `--d7-color-accent-fg` | `#1d4ed8` | `#60a5fa` |
| `--d7-color-on-accent` | `#ffffff` | `#ffffff` |
| `--d7-color-danger` | `#b91c1c` | `#f87171` |
| `--d7-color-danger-solid` | `#b91c1c` | `#dc2626` |
| `--d7-color-danger-bg` | `#fef2f2` | `#3b1219` |
| `--d7-color-info` | `#1d4ed8` | `#93c5fd` |
| `--d7-color-info-bg` | `#eff6ff` | `#172554` |
| `--d7-color-success` | `#15803d` | `#4ade80` |
| `--d7-color-success-bg` | `#f0fdf4` | `#052e16` |
| `--d7-color-warning` | `#92400e` | `#fbbf24` |
| `--d7-color-warning-bg` | `#fffbeb` | `#451a03` |
| `--d7-color-dirty` | `#fef3c7` | `#451a03` |
