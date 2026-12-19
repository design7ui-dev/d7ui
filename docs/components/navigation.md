# Navigation

## `Menu`

Dropdown action menu (`role="menu"`) with keyboard arrow navigation, nested sub-menus, icons, shortcuts, dividers, and danger styling.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly MenuItem[]` | **required** | `{ key, label, icon?, shortcut?, disabled?, danger?, divider?, children? }` |
| `onSelect` | `(key: string, item: MenuItem) => void` | — | Invoked when a leaf item is selected |
| `label` | `ReactNode` | `'Menu'` | Default trigger button label |
| `triggerIcon` / `triggerVariant` / `triggerSize` | `ReactNode` / `ButtonVariant` / `ButtonSize` | `—` / `'secondary'` / `'md'` | Default trigger customization |
| `renderTrigger` | `(props) => ReactNode` | — | Custom trigger renderer |
| `placement` | `'bottom-start' \| 'bottom-end'` | `'bottom-start'` | Popup alignment |


## `MegaMenu`

Site navigation bar whose top-level items open panels of grouped links. Available in `@design7/react` (`MegaMenu`) and `@design7/angular` (`<d7-mega-menu>`); the menu model and the keyboard and focus rules live in `@design7/core`, so both behave the same.

- **Disclosure pattern, not `role="menubar"`:** each top-level item is a button with `aria-expanded` that controls its panel; panels are plain lists of links, so Tab moves through them in reading order. `Escape` closes a panel and returns focus to its button; `ArrowLeft` and `ArrowRight` move between top-level items.
- **Hover and click:** by default a panel opens after a short hover delay (and at once when moving from one open panel to the next), and always on click or `Enter` / `Space`. Set `trigger="click"` for touch-first sites.
- **Narrow screens:** below `collapseBelow` (900 px) the bar becomes a **Menu** button that opens a drawer with one accordion section per item.
- **Routing:** links are real `<a href>` elements. Pass `onNavigate` (React) or listen to `navigate` with `interceptNavigation` (Angular) to route inside your app without a page load; modified clicks and external links always use the browser.

```tsx
import { MegaMenu, type MegaMenuItem } from '@design7/react';

const items: MegaMenuItem[] = [
  {
    key: 'components',
    label: 'Components',
    columns: [
      { title: 'Data', links: [{ key: 'grid', path: '/components/grid', title: 'Data Grid', summary: 'Sort, filter, group' }] },
      { title: 'Forms', links: [{ key: 'inputs', path: '/components/inputs', title: 'Inputs', badge: 'New' }] },
    ],
    footer: [{ key: 'all', path: '/components', title: 'All components' }],
  },
  { key: 'docs', label: 'Docs', href: '/docs', columns: [] },
];

<MegaMenu items={items} activeKey="components" onNavigate={(path) => router.push(path)} />;
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly MegaMenuItem[]` | **required** | `{ key, label, href?, columns, footer? }`; a column is `{ title, links }`; a link is `{ key, path, title, summary?, icon?, badge?, external?, fullLoad? }` |
| `activeKey` | `string` | — | Item that holds the current page (`aria-current`, active style) |
| `onNavigate` | `(path, link) => void` | — | Handle in-app links without a page load (Angular: `interceptNavigation` + `navigate` output) |
| `trigger` | `'hover' \| 'click'` | `'hover'` | How panels open |
| `openDelay` / `closeDelay` / `skipDelay` | `number` (ms) | `200` / `300` / `300` | Hover timing |
| `collapseBelow` | `number` (px) | `900` | Width below which the bar becomes a drawer |
| `aria-label` | `string` | `'Main'` | Name of the navigation landmark |
| `menuLabel` | `string` | `'Menu'` | Label of the drawer button |
| `className` | `string` | — | Extra class on the root |


## `Tabs`

WAI-ARIA tablist supporting `'line'` and `'pills'` styles and keyboard arrow navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`).

```tsx
import { Tabs } from '@design7/react';

<Tabs
  variant="line"
  defaultActiveId="overview"
  items={[
    { id: 'overview', label: 'Overview', content: <p>Summary panel</p> },
    { id: 'settings', label: 'Settings', content: <p>Preferences panel</p> },
    { id: 'billing', label: 'Billing', content: null, disabled: true },
  ]}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly TabItem[]` | **required** | `{ id, label, content, disabled? }` |
| `activeId` / `defaultActiveId` | `string` | first enabled tab | Controlled / initial active tab ID |
| `onChange` | `(id: string) => void` | — | Active tab change callback |
| `variant` | `'line' \| 'pills'` | `'line'` | Visual tab style |
| `aria-label` | `string` | `'Tabs'` | Accessible label for the tablist |


## `Sidebar`

Collapsible application navigation rail (`<aside>` + `<nav>`) supporting grouped sections, active state (`aria-current="page"`), badges, and custom header/footer slots.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly SidebarItem[]` | **required** | `{ id, label, icon?, badge?, href?, disabled?, items? }` |
| `activeId` / `defaultActiveId` | `string` | first item | Active navigation item ID |
| `onSelect` | `(id: string, item: SidebarItem) => void` | — | Navigation callback |
| `collapsed` / `defaultCollapsed` | `boolean` | `false` | Collapsed rail state |
| `onCollapsedChange` | `(collapsed: boolean) => void` | — | Collapse toggle callback |
| `collapsible` | `boolean` | `true` | Render collapse/expand toggle button |
| `width` / `collapsedWidth` | `number \| string` | `240` / `64` | Expanded and collapsed widths |


## `Toolbar`, `ToolbarGroup` & `ToolbarSpacer`

Accessible WAI-ARIA `role="toolbar"` action bar with Left/Right/Home/End keyboard focus movement across child controls.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'elevated' \| 'transparent'` | `'default'` | Surface style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Vertical padding scale |
| `sticky` | `boolean` | `false` | Stick to top of scroll container |
| `overflow` | `'wrap' \| 'scroll'` | `'wrap'` | Narrow-viewport layout |
| `aria-label` | `string` | `'Toolbar'` | Accessible toolbar label |


## `Breadcrumb` & `Stepper`

- **`Breadcrumb`:** `<nav>` trail (`items: BreadcrumbItem[]`, `separator?`).
- **`Stepper`:** Progress indicator (`steps: StepItem[]`, `activeStep`, `onStepClick?`, `orientation?: 'horizontal' | 'vertical'`).


## `Pager`

Standalone pagination bar (`page`, `pageSize`, `total`, `onPageChange`, `onPageSizeChange?`, `pageSizeOptions?`, `showPageSizeSelector?`, `showPageJump?`).
