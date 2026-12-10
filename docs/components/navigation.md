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
