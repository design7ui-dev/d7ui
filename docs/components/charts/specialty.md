# Specialty Charts, World Map & Animation

Radial and hierarchy charts, a **World Map**, and entry animation. They share the common chart props, toolbar, tooltip and accessible data table described in the [Charts Overview](/components/chart).

## Radial charts

| `type` | What it draws | Data |
| --- | --- | --- |
| `spike-ring` | Thin spikes around a ring, one per category. `spikeSpan` (degrees) turns the ring into a fan. | `data` |
| `petal` | Rounded petals that fill toward a full outline. `petalMax` is the value that fills one. | `data` |
| `radial-tree` | A hierarchy spreading from the centre, sized by value. `treeSpan` (degrees) turns it into a fan. | `treeData` |
| `edge-bundle` | Links between nodes around a circle, bundled by `group`. | `bundleData` |
| `variable-sunburst` | Groups on an inner ring; wedge reach follows `value`, width follows `weight`. `centerLabel` adds a dark core. | `wedgeData` (`wedges` in React Native) |

::: code-group

```tsx [React]
import { Chart } from '@design7/react';

<Chart type="petal" petalMax={100} data={[{ label: 'Sleep', value: 64 }, { label: 'Energy', value: 91 }]} />
<Chart type="radial-tree" treeData={{ label: 'Company', children: [{ label: 'Sales', value: 8 }] }} />
<Chart
  type="edge-bundle"
  bundleData={{
    nodes: [{ id: 'a', group: 'Team A' }, { id: 'b', group: 'Team B' }],
    links: [{ source: 'a', target: 'b' }],
  }}
/>
```

```html [Angular]
<d7-chart type="petal" [petalMax]="100" [data]="scores" />
<d7-chart type="radial-tree" [treeData]="org" />
<d7-chart type="edge-bundle" [bundleData]="deps" />
<d7-chart type="variable-sunburst" [wedgeData]="regions" centerLabel="Regions" />
```

:::

## Org chart

`type="org-chart"` draws a top-down tree of boxes: each parent sits centred over its children and each level is a row. It takes the same `treeData` as `radial-tree`; a node's `value` is shown under its name. A chart larger than its space is scaled down to fit and never scaled up. Hover a box for its level and who it reports to; the data table lists the same names with their level and manager.

```tsx
<Chart
  type="org-chart"
  treeData={{
    label: 'Managing director',
    children: [{ label: 'Engineering', value: 38, children: [{ label: 'Platform', value: 12 }] }],
  }}
/>
```

```html
<d7-chart type="org-chart" [treeData]="company" />
```

## World Map

`WorldMap` (`<d7-world-map>`) draws country outlines bundled with the library, so it works offline. India is drawn with its official boundary.

| Prop | Type | Default | Purpose |
| --- | --- | --- | --- |
| `regions` | `{ id; value; color? }[]` | none | Shade countries. `id` is the three-letter country code, for example `IND`. |
| `markers` | `{ id; lon; lat; label?; value?; color? }[]` | none | Pins and bubbles. A value sizes the bubble by area. |
| `annotations` | `{ lon; lat; text; dx?; dy? }[]` | none | Text callouts with a leader line (React and Angular). |
| `projection` | `'natural-earth' \| 'equirectangular' \| 'mercator'` | `'natural-earth'` | How the globe is flattened. |
| `bounds` | `{ lonMin; lonMax; latMin; latMax }` | world | Visible area, to show one region. |
| `scale` | `'linear' \| 'log'` | `'linear'` | Shading scale. |
| `showCountryLabels` | `'none' \| 'name' \| 'value' \| 'both'` | `'none'` | Text on countries large enough for it. |
| `zoomable` | `boolean` | `true` | Zoom buttons and drag to pan. |

React Native imports it from `@design7/react-native/world-map` and also takes `onRegionPress` and `onMarkerPress`.

## Entry animation

Charts animate in when they first draw (`animated`, default on). Tune it with:

| Prop | Values | Default |
| --- | --- | --- |
| `animationType` | `'fade'`, `'grow'`, `'zoom'`, `'draw'` | `'fade'` |
| `animationDuration` | milliseconds | 280 (320 in React Native) |
| `animationStagger` | milliseconds between marks (React and Angular) | 0 |
| `animationEasing` | CSS easing in React and Angular; `'linear'`, `'ease-in'`, `'ease-out'`, `'ease-in-out'` in React Native | `'ease-out'` |

Animation is skipped when the user prefers reduced motion.

## React Native

`Chart` from `@design7/react-native/charts` supports every chart type that React does, including range bar and area, baseline, funnels, treemap, sunburst, Sankey, chord, the radial charts above and the candle styles. Each type takes the same data props as in React; the five radial types read `treeData`, `bundleData` and `wedges`.
