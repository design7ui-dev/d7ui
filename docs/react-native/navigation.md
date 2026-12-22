# Navigation

Bottom tabs with More, drill-down menus and a scaffold that changes layout with the window width. Every component below is exported from `@design7/react-native`, and runs live in a phone frame in the [React Native demo](https://d7ui.com/react-native/components/react-native/navigation).

::: warning Alpha
`@design7/react-native` is published as `0.1.0-alpha.N` on the npm `next` tag. APIs may still change between alpha releases.
:::

<RnPhone example="rn-tab-bar" page="navigation" title="Navigation on a phone" />

## TabBar

Bottom navigation in the iOS or Android look. With more than five destinations the last slot becomes More.

```tsx
<TabBar items={items} value={tab} onChange={setTab} maxVisible={5}
  onMore={(hidden) => openSheet(hidden)} onHaptic={haptic} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `TabBarItem[]` | — | `key`, `label`, `icon` (a function of colour) and optional `badge`. |
| `value / onChange` | `string / function` | — | Selected tab. |
| `maxVisible` | `number` | `5` | Most tabs shown (3 to 6). The rest go behind More. |
| `onMore` | `(hidden) => void` | — | Open a list, sheet or drill-down menu. |
| `onHaptic` | `(kind) => void` | — | `selection` when the tab changes. |

**Accessibility**

- Each tab is announced with its position and selected state.
- A badge is part of the name.

## NavigationList

A menu of up to three levels that drills down one screen at a time, built from the shared navigation tree.

```tsx
<NavigationList nodes={nodes} value={current} onNavigate={(n) => go(n.href)} title="Menu" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `NavNode[]` | — | The navigation tree from `@design7/core`. |
| `onNavigate` | `(node) => void` | — | A node without children was chosen. |
| `trail / defaultTrail / onTrailChange` | `string[]` | — | Opened parents; controlled or not. |
| `onHaptic` | `(kind) => void` | — | `selection` on opening or going back, `impact` on choosing. |

**Accessibility**

- Opening a level announces its title.
- The Android back button goes up one level.

## AdaptiveScaffold

The same destinations as a bottom bar on a phone, a rail on a tablet and a drawer on a large screen. `NavigationRail`, `TwoPane`, `useWindowSizeClass` and `windowSizeClass` are exported too.

```tsx
<AdaptiveScaffold items={items} value={tab} onChange={setTab}>
  <Screen />
</AdaptiveScaffold>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items / value / onChange` | `TabBarItem[] / string / function` | — | Destinations and the selected one. |
| `maxVisible` | `number` | `5` bar, `6` rail | Destinations before More. |
| `header` | `ReactNode` | — | Top of the rail or drawer. |
| `width` | `number` | window | Override the width, for previews. |

**Accessibility**

- The navigation keeps one accessible name in every layout.
