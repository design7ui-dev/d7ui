# Accessibility

Design7 UI is built to meet **WCAG 2.2 AA** across both Light and Dark themes.

## Key Practices Built In

- **Semantic ARIA roles & attributes:**
  - `Grid`: `role="grid"`, column/row headers, `aria-sort`, `aria-selected`, `aria-label` / `aria-labelledby`.
  - `Dialog` & `Sheet`: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` (when `title` is set), focus moved into the panel on open and restored to the trigger element on close, `Escape` key and backdrop close controls.
  - `Tabs`: `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, and `ArrowLeft` / `ArrowRight` / `Home` / `End` keyboard navigation skipping disabled tabs.
  - `Alert` & `ToastProvider`: `role="alert"` for `warning`/`danger` and `role="status"` for `info`/`success`.
  - `ProgressBar` & `Spinner`: `role="progressbar"` (`aria-valuenow`, `aria-valuemin`, `aria-valuemax`) and `role="status"` (or `decorative` for spinners inside labeled buttons).
  - `Switch`: `role="switch"` with `aria-checked`.
  - `Calendar` & Pickers: `role="grid"` named after the visible month with `row` / `gridcell` day buttons labelled with the full human-readable date (`Arrow` keys, `Home`/`End`, `PageUp`/`PageDown`, `Enter`/`Space`).
  - `Chart`: `role="img"` with `aria-describedby` linked to a hidden data `<table>` plus keyboard navigation across interactive points.
  - `DropdownList`, `ComboBox`, `AutoComplete`, `MultiSelect`: `role="listbox"` / `role="option"` / `aria-expanded` / `aria-activedescendant` and keyboard selection.
  - `Separator`: `role="none"` when `decorative` (default), or `role="separator"` with `aria-orientation` when semantic.
- **Form Labels & Validation Errors:**
  - Inputs and dropdowns associate `<label htmlFor={id}>` automatically when `label` is passed, or accept `'aria-label'` for icon-only or compact layouts.
  - Validation `error` text renders with `role="alert"` and associates via `aria-describedby` / `aria-invalid`.
- **Contrast & Focus Rings:**
  - Light and Dark theme palettes in `@design7/themes` are tuned for AA text contrast and clear focus indicators.

## Recommendations for App Authors

1. Always pass either `label` or `aria-label` to `<Grid>`, inputs, dropdowns, `<Dialog>`, `<Sheet>`, and icon-only `<Button>` instances.
2. When using `<Spinner />` inside a `<Button loading>`, Design7 UI automatically passes `decorative` so screen readers announce the button text without duplicate status noise.
3. Wrap your application root with `<ToastProvider>` so screen-reader live regions remain mounted across route transitions.
