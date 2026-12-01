# Design7 UI Documentation

Public documentation, release changelog, and issue tracker for **Design7 UI** (`@design7/*` packages).

- **Documentation site:** <https://design7ui-dev.github.io/design7-ui-docs/>
- **npm organization:** <https://www.npmjs.com/org/design7>

## Published Packages (`0.1.0`)

| Package | Description |
| --- | --- |
| [`@design7/core`](https://www.npmjs.com/package/@design7/core) | Framework-agnostic grid state, pure reducers, sorting/filtering/grouping/aggregates/CSV engine, and external store (`GridStore`). |
| [`@design7/react`](https://www.npmjs.com/package/@design7/react) | Accessible React `<Grid>`, inputs, dropdowns, overlays, layout primitives, and SVG icons. |
| [`@design7/themes`](https://www.npmjs.com/package/@design7/themes) | Zero-runtime Light and Dark CSS custom-property stylesheets (`light.css`, `dark.css`, `base.css`). |
| [`@design7/excel-export`](https://www.npmjs.com/package/@design7/excel-export) | Zero-dependency pure TypeScript OpenXML (`.xlsx`) workbook builder and browser downloader. |

## Quick Install

```sh
pnpm add @design7/react @design7/core @design7/themes
# Optional Excel (.xlsx) export
pnpm add @design7/excel-export
```

## Local Docs Preview

```sh
pnpm install
pnpm docs:dev     # Start local VitePress dev server
pnpm docs:build   # Build static site into docs/.vitepress/dist
```

## Reporting Issues & Requests

Use the [GitHub Issues](https://github.com/design7ui-dev/design7-ui-docs/issues) tab to report bugs, accessibility issues, or component requests.
