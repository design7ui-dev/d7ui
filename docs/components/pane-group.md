# `PaneGroup`, `Pane` & `ResizeHandle`

A row or column of resizable panes. Drag a handle, or focus it and use the arrow keys. Panes can collapse to a rail, and the layout can be remembered between visits. Available in `@design7/react` and `@design7/angular` (`<d7-pane-group>`, `<d7-pane>`, `<d7-resize-handle>`).

```tsx
import { Pane, PaneGroup, ResizeHandle } from '@design7/react';

<PaneGroup id="workspace" aria-label="Workspace">
  <Pane id="nav" label="navigation" defaultSize="22%" min="160px" collapsible>
    Navigation
  </Pane>
  <ResizeHandle />
  <Pane id="content" defaultSize="56%">
    Content
  </Pane>
  <ResizeHandle />
  <Pane id="details" label="details" defaultSize="22%" min="200px" collapsible>
    Details
  </Pane>
</PaneGroup>;
```

## Keyboard

- **Arrow keys** on a handle move it by `keyboardStep` pixels (10 by default). **Shift** multiplies the step by five.
- **Home** and **End** move the handle to the smallest and largest size the panes allow.
- **Enter** collapses a collapsible pane and restores it. A **double click** on a handle resets the pane to its starting size.

## `PaneGroup` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Key for the saved layout. Without it nothing is saved |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Direction the panes are laid out |
| `layout` / `defaultLayout` | `PaneLayout` | — | Controlled or starting layout (sizes and collapsed flags). Ignored when it does not match the panes |
| `onLayoutChange` | `(layout: PaneLayout) => void` | — | Called after a drag, a key press, a collapse or a reset |
| `storage` | `LayoutStorage` | — | Where the layout is kept between visits, for example `createLayoutStorage(localStorage)` |
| `keyboardStep` | `number` | `10` | Pixels moved by one arrow key press |
| `aria-label` | `string` | — | Accessible name of the group |

## `Pane` props

| Prop | Type | Description |
| --- | --- | --- |
| `id` | `string` | **Required.** Stable id used in the saved layout and by the group handle |
| `defaultSize` | `number \| string` | Starting size: a number or `"30%"` is a percentage, `"240px"` is pixels. Panes without one share what is left |
| `min` / `max` | `number \| string` | Smallest and largest size |
| `collapsible` | `boolean` | Can collapse by dragging past `collapseThreshold`, by Enter on its handle or through the group handle |
| `collapsedSize` | `number \| string` | Size while collapsed (an icon rail, for example). Default `0` |
| `collapseThreshold` | `number \| string` | Size below which a drag collapses the pane. Default: half of `min` |
| `snap` | `readonly (number \| string)[]` | Sizes the handle snaps to |
| `label` | `string` | Short name used to label the handle ("Resize navigation") |
| `children` | `ReactNode \| (state) => ReactNode` | Content, or a function of the pane state (`collapsed`, `size`) to draw a rail when collapsed |

## `ResizeHandle` props

| Prop | Type | Description |
| --- | --- | --- |
| `aria-label` | `string` | Accessible name. Default: `Resize` and the `label` of the pane before the handle |
| `disabled` | `boolean` | Stops dragging and key presses on this handle |

## Controlling the group from outside

A `ref` on `PaneGroup` gives a `PaneGroupHandle` for toolbars and shortcuts:

| Method | Description |
| --- | --- |
| `collapse(id)` / `expand(id)` / `toggle(id)` | Collapse or restore a collapsible pane |
| `reset(id)` | Return a pane to its starting size |
| `getLayout()` / `setLayout(layout)` | Read or replace the whole layout |

Live demo: [PaneGroup](https://d7ui.com/components/react/pane-group)
