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


A top-level item can be checkable with `type: 'radio' | 'checkbox'` and `checked`, and `heading: true` titles a group. `placement` also takes `'top-start'` and `'top-end'`.

Admin layout menu items take `badge` and `badgeVariant`, the same variants as `Badge`.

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

WAI-ARIA tablist supporting `'line'`, `'pills'` and `'segmented'` (soft track, raised selected tab) styles and keyboard arrow navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`).

```tsx
import { Tabs } from '@design7/react';

<Tabs
  variant="line"
  defaultActiveId="overview"
  items={[
    { id: 'overview', label: 'Overview', content: <p>Summary panel</p> },
    { id: 'alerts', label: 'Alerts', icon: 'bell', badge: 12, content: <p>Alert list</p> },
    { id: 'settings', label: 'Settings', content: <p>Preferences panel</p> },
    { id: 'billing', label: 'Billing', content: null, disabled: true },
  ]}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly TabItem[]` | **required** | `{ id, label, content, disabled?, closable?, icon?, badge? }`. `icon` is a decorative icon name shown before the label; `badge` is a count or short status shown after it and read out with the label. |
| `activeId` / `defaultActiveId` | `string` | first enabled tab | Controlled / initial active tab ID |
| `onChange` | `(id: string) => void` | — | Active tab change callback |
| `variant` | `'line' \| 'pills' \| 'segmented'` | `'line'` | Visual tab style |
| `orientation` / `placement` | `'horizontal' \| 'vertical'` / `'top' \| 'bottom' \| 'left' \| 'right'` | `'horizontal'` / — | Tab bar edge placement (`left`/`right` set vertical layout) |
| `justify` | `'start' \| 'center' \| 'end' \| 'stretch'` | `'start'` | Horizontal tab alignment (`stretch` gives equal widths) |
| `keepAlive` | `boolean` | `false` | Keeps visited panels mounted in DOM while hidden |
| `beforeChange` / `onChangeBlocked` | `(next, current) => boolean \| Promise<boolean>` / `(tab) => void` | — | Guard before switching tabs and callback when refused |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tab size: `'sm'` for dense panels and modals, `'lg'` for page headers |
| `aria-label` | `string` | `'Tabs'` | Accessible label for the tablist |


With `scrollable`, an **All** menu lists every tab while they overflow.

A closable tab also closes with the `Delete` key; focus moves to the neighbouring tab (0.14.0). The close cross is for pointer users, and screen readers get a "Close … tab" button for the selected tab after the tab list.

## `Sidebar`

Collapsible application navigation rail (`<aside>` + `<nav>`) supporting grouped sections, nested collapsible sub-groups to any depth, collapsed icon-rail popover flyouts, active style variants, search filtering, dual-pane mode, floating appearance, and an optional footer account switcher.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly SidebarItem[]` | **required** | `{ id, label, icon?, badge?, href?, disabled?, items?, avatar?, dot?, trailing?, external?, collapsible?, defaultCollapsed?, action? }` |
| `activeId` / `defaultActiveId` | `string` | first item | Active navigation item ID |
| `onSelect` | `(id: string, item: SidebarItem) => void` | — | Navigation callback |
| `collapsed` / `defaultCollapsed` | `boolean` | `false` | Collapsed rail state |
| `onCollapsedChange` | `(collapsed: boolean) => void` | — | Collapse toggle callback |
| `collapsible` | `boolean` | `true` | Render collapse/expand toggle button |
| `activeStyle` | `'fill' \| 'bar' \| 'pill' \| 'dot'` | `'fill'` | Visual active-item indicator |
| `appearance` | `'flat' \| 'floating'` | `'flat'` | Bordered panel or floating rounded card with shadow |
| `layout` / `onPaneChange` | `'stacked' \| 'dual'` / `(id: string) => void` | `'stacked'` | Icon rail alongside a section panel |
| `searchable` / `searchPlaceholder` / `searchShortcut` | `boolean` / `string` / `string` | `false` / `'Search'` / — | Filter items by label inside the sidebar |
| `account` / `accounts` / `accountMenu` | `SidebarAccount` / arrays | — | Signed-in account trigger in footer with action menu (`onAccountAction`) and switcher (`onAccountSwitch`) |
| `nativeTooltips` / `showFooterWhenCollapsed` | `boolean` | `true` / `false` | Rail `title` tooltips (off if using custom `data-label` styling) and collapsed footer visibility |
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


## `AdminLayout`, `AdminPage`, `DashboardGrid` & `StatCard`

App shell for admin and desktop-style apps: a sticky header with configurable slots (`AdminBrand`, `AdminSearch`, `AdminNotifications`, `AdminUserMenu`), a navigation sidebar built from the shared `NavNode` tree in `@design7/core`, and the page content (`AdminPage`, `DashboardGrid`, `StatCard`). Available in both `@design7/react` (`<AdminLayout>`) and `@design7/angular` (`<d7-admin-layout>`).

::: code-group

```tsx [React]
import {
  AdminBrand, AdminLayout, AdminNotifications, AdminPage, AdminSearch, AdminUserMenu,
  DashboardGrid, StatCard,
} from '@design7/react';
import type { NavNode } from '@design7/core';

<AdminLayout
  items={nav}
  activePath={path}
  storageKey="app"
  sidebarAppearance="floating"
  sidebarActiveStyle="pill"
  sidebarSearchable
  headerVariant="elevated"
  headerSize="md"
  onNavigate={(node) => go(node.href)}
  brand={<AdminBrand name="Your App" badge="PROD" />}
  search={<AdminSearch suggestions={quickLinks} onSearch={find} onSelect={(item) => go(item.href)} />}
  headerEnd={<><AdminNotifications items={notifications} /><AdminUserMenu name="Vijay Kumar" showName={false} /></>}
>
  <AdminPage title="Dashboard" breadcrumbs={breadcrumbs} maxWidth="wide" description="Overview">
    <DashboardGrid>
      <StatCard label="Orders today" value="318" trend="6.2%" />
      <StatCard label="Open tickets" value="47" trend="9%" trendDirection="down" trendSentiment="positive" />
    </DashboardGrid>
  </AdminPage>
</AdminLayout>
```

```html [Angular]
<d7-admin-layout
  [items]="nav"
  [activePath]="path()"
  storageKey="app"
  sidebarAppearance="floating"
  sidebarActiveStyle="pill"
  [sidebarSearchable]="true"
  headerVariant="elevated"
  (navigate)="go($event.href)"
>
  <d7-admin-brand name="Your App" badge="PROD" />
  <d7-admin-search [suggestions]="quickLinks" (search)="find($event)" (itemSelected)="go($event.href)" />
  <d7-admin-notifications [items]="notifications" />
  <d7-admin-user-menu name="Vijay Kumar" [showName]="false" />
  <d7-admin-page title="Dashboard" [breadcrumbs]="breadcrumbs" maxWidth="wide" description="Overview">
    <d7-dashboard-grid>
      <d7-stat-card label="Orders today" value="318" trend="6.2%" />
      <d7-stat-card label="Open tickets" value="47" trend="9%" trendDirection="down" trendSentiment="positive" />
    </d7-dashboard-grid>
  </d7-admin-page>
</d7-admin-layout>
```

:::

| Input / prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly NavNode[]` | `[]` | Groups, items and sub-items (`NavNode` also carries `dot`, `trailing`, `external`, `avatar`) |
| `activeId` / `activePath` | `string` | — | The active item by id, or by route path matched to `href` (a detail page keeps its section active) |
| `collapsed` / `[(collapsed)]` | `boolean` | `false` | Icon-rail state |
| `storageKey` | `string` | — | Saves the rail state in `localStorage` under this key |
| `breakpoint` | `number` | `768` | Viewport width in px below which the sidebar becomes a drawer |
| `width` / `collapsedWidth` | `number \| string` | `248` / `60` (`304` / `72` in dual mode) | Sidebar widths |
| `sidebarActiveStyle` | `'fill' \| 'bar' \| 'pill' \| 'dot'` | `'fill'` | Active nav indicator forwarded to `Sidebar` |
| `sidebarAppearance` | `'flat' \| 'floating'` | `'flat'` | Bordered flat rail or floating rounded card |
| `sidebarLayout` | `'stacked' \| 'dual'` | `'stacked'` | Single-column nav or icon rail with side section pane |
| `sidebarSearchable` | `boolean` | `false` | Adds a live filter field inside the sidebar |
| `sidebarAccount` / `sidebarAccounts` / `sidebarAccountMenu` | `SidebarAccount` / `SidebarAccount[]` / `SidebarAccountMenuItem[]` | — | Footer account trigger opening menu rows and account switcher inside the built-in `Sidebar` |
| `onSidebarAccountAction` / `(sidebarAccountAction)` | `(id: string) => void` | — | Fires when a row from `sidebarAccountMenu` is chosen |
| `onSidebarAccountSwitch` / `(sidebarAccountSwitch)` | `(id: string) => void` | — | Fires when another account from `sidebarAccounts` is chosen |
| `headerVariant` | `'default' \| 'elevated' \| 'subtle' \| 'floating'` | `'default'` | Visual treatment of the header bar |
| `headerSize` | `'sm' \| 'md' \| 'lg'` | `'md'` | Header bar height density |
| `contentPadding` | `'none' \| 'sm' \| 'md'` | `'md'` | Inner spacing of the `<main>` content region (`'none'` for full-bleed grids or editors) |
| `inspectorOpen` | `boolean` | `false` | Opens the collapsible right-side inspector drawer |
| `navLabel` / `nav-label` | `string` | `'Main navigation'` | Name of the navigation landmark |
| `skipLabel` | `string` | `'Skip to main content'` | Text of the skip link |
| `focusOnNavigate` | `boolean` | `true` | Move focus to the content when the active item changes |
| `onNavigate` / `(navigate)` | `NavNode` | — | An item was chosen |

`AdminPage` accepts `breadcrumbs`, `maxWidth` (`'narrow' | 'default' | 'wide' | 'full'`), and `actions` (`d7PageActions`). `StatCard` accepts `icon`, `loading`, `trendSentiment` (`'positive' | 'negative' | 'neutral'`), and child content (such as `<Sparkline>`).

For long work screens:

- `AdminLayout density="compact"` gives 30px menu rows with a mouse; touch screens keep 44px.
- `AdminPage fill` takes the full height with a short head, and `meta` puts a small line beside the title.
- `StatCard hintTone` (`'warning'` or `'danger'`) colours the hint and adds an icon.
- A pressable `StatCard` can filter the list below it:

```tsx
<StatCard label="Overdue" value={3} hint="Oldest 12 days" hintTone="danger" pressed={only} onPress={() => setOnly(!only)} />
```

```html
<d7-stat-card label="Overdue" [value]="3" hint="Oldest 12 days" hintTone="danger" [pressed]="only" (pressedChange)="only = $event" />
```
 Slots (`d7AdminBanner`, `d7AdminBrand`, `d7AdminHeaderStart`, `d7AdminSearch`, `d7AdminHeaderEnd`, `d7AdminInspector`, `d7AdminFooter` in Angular; `banner`, `brand`, `headerStart`, `search`, `headerEnd`, `inspector`, `footer`, `sidebar` in React) are optional and omitted when unused.

**Accessibility:** a skip link, `header`, labelled `nav` and focusable `main` landmarks, `aria-current="page"` on the active link, a toggle button with `aria-expanded` and `aria-controls`, and a modal drawer (Escape closes it, Tab stays inside, focus returns to the toggle). In the icon rail every item keeps its accessible name and shows its label on hover and keyboard focus.

## Menu and pager options (0.18.0)

- Menu items take `color` and `iconClass` (a colour alone draws a dot) and can be drawn by your own item renderer. Popup width can be set, opening and closing can be followed with `onOpenChange`, and `chevron={false}` removes the trigger arrow.
- `SplitButton` takes `fullWidth`, `popupWidth` and custom menu items (`renderItem`; Angular `itemTemplate`, plus `labelTemplate` for the main label).
- The pager takes `showFirstLast` and `showSummary`; the grid passes them through `pagerOptions`.
