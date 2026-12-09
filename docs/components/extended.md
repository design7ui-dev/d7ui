# Extended & Rich Suite

All components below are zero-dependency React components exported from `@design7/react`.

## Actions & Inputs

- **`FloatingActionButton`:** Circular or extended FAB (`icon`, `label?`, `variant?: 'primary' | 'secondary' | 'danger'`, `size?: 'sm' | 'md' | 'lg'`, `position?: 'inline' | 'bottom-right' | 'bottom-left'`).
- **`Rating`:** Accessible star rating (`value?`, `defaultValue?`, `onChange?`, `max?`, `allowClear?`, `label?`, `size?: 'sm' | 'md' | 'lg'`, `disabled?`, `readOnly?`).
- **`ColorPicker`:** Hex & swatch picker (`value?`, `defaultValue?`, `onChange?`, `swatches?`, `showInput?`, `label?`, `size?`).
- **`OtpInput`:** Multi-slot PIN/OTP input with auto-advance and paste (`length?`, `value?`, `defaultValue?`, `onChange?`, `onComplete?`, `mask?`, `alphanumeric?`, `label?`, `size?`).
- **`RichTextEditor`:** Formatted editor composing `Toolbar`, `Separator`, & `Button` (`value?`, `defaultValue?`, `onChange?`, `toolbarMode?: 'full' | 'basic'`, `showWordCount?`, `label?`, `placeholder?`, `minHeight?`, `readOnly?`, `disabled?`).

## Selection & Layout

- **`TreeSelect`:** Hierarchical tree dropdown (`nodes`, `value?`, `defaultValue?`, `onChange?`, `placeholder?`, `showClearButton?`, `label?`, `size?`).
- **`ListBox`:** Single or dual-list transfer box (`items`, `transfer?`, `targetItems?`, `defaultTargetItems?`, `onTransferChange?`, `sourceTitle?`, `targetTitle?`).
- **`Carousel`:** Slide deck (`items: CarouselItem[]`, `activeIndex?`, `defaultIndex?`, `onChange?`, `autoPlayMs?`, `loop?`, `showIndicators?`).
- **`Splitter`:** Resizable split panes (`first`, `second`, `orientation?: 'horizontal' | 'vertical'`, `split?`, `defaultSplit?`, `minSplit?`, `maxSplit?`, `onSplitChange?`, `height?`).
- **`DashboardLayout`:** 12-column responsive grid of `<Card>` panels (`panels: DashboardPanel[]`, `columns?`, `gap?`). See the [DashboardLayout guide](/components/dashboard).

## Advanced Data, Scheduling & Boards

- **`TreeGrid<T>`:** Expandable hierarchical table (`rows: TreeGridRow<T>[]`, `columns: TreeGridColumn<T>[]`, `expandedIds?`, `defaultExpandedIds?`, `onExpandChange?`).
- **`PivotTable<T>`:** Cross-tab aggregation matrix (`data`, `rowField`, `colField`, `valueField`, `aggregate?: 'sum' | 'count' | 'avg' | 'min' | 'max'`, `formatValue?`, `showTotals?`).
- **`Scheduler`:** Month/week/day/agenda event calendar (`events: SchedulerEvent[]`, `date?`, `defaultDate?`, `onDateChange?`, `view?: 'month' | 'week' | 'day' | 'agenda'`, `defaultView?: 'month' | 'week' | 'day' | 'agenda'`, `onEventClick?`, `onSlotClick?`). See the [Scheduler guide](/components/scheduler).
- **`Kanban`:** Drag-and-drop & keyboard-movable task board (`columns: KanbanColumn[]`, `cards?` / `defaultCards?: KanbanCard[]`, `onCardMove?`, `onCardReorder?`, `onCardClick?`, `onCardOpen?`, `height?: number | string`, `density?: 'comfortable' | 'compact'`, `maxCardsPerColumn?`, `showFilterBar?`, `swimlanes?`, `detailPanel?`). See the [Kanban guide](/components/kanban).
- **`Gantt`:** Project-planning Gantt with task grid, summary bars, dependencies, working calendar, task editor and undo/redo. See the [Gantt guide](/components/gantt).
- **`Spreadsheet`:** Formula-capable spreadsheet grid (`rows?`, `cols?`, `value?`, `defaultValue?`, `onChange?` — supports `=SUM`, `=AVERAGE`, `=MIN`, `=MAX`, `=COUNT`, and cell refs like `=A1`).
- **`PdfViewer`:** Document viewer with page navigation & zoom controls (`src?`, `title?`, `totalPages?`, `initialPage?`, `height?`, `allowDownload?`).

## Charts & Visualizations (Pure SVG)

- **`Chart`:** Pure SVG chart (`type: 'line' | 'bar' | 'area' | 'pie' | 'donut' | 'scatter' | 'radar' | 'waterfall'`, `data?: ChartDatum[]`, `series?: ChartSeries[]`, `categories?: string[]`, `title?`, `showGrid?`, `showLegend?`, `stacked?`, `showDataLabels?`, `referenceLines?`, `valueFormatter?`, `xAxisTitle?`, `yAxisTitle?`, `width?`, `height?`). See the [Chart guide](/components/chart).
- **`Sparkline`:** Inline micro-chart (`values: number[]`, `variant?: 'line' | 'area' | 'bar' | 'winloss'`, `width?`, `height?`, `color?`, `showEndpoint?`).
- **`Gauge`:** Radial meter (`value`, `min?`, `max?`, `unit?`, `thresholds?: { warning?: number; danger?: number }`, `formatValue?`, `label?`, `subtitle?`, `size?`).

## Command, Query & Workflow Primitives

- **`CommandPalette`:** Global `Cmd+K` / `Ctrl+K` command modal (`items: CommandItem[]`, `open?`, `defaultOpen?`, `onOpenChange?`, `onSearch?` for async search, `onSelect?`, `enableShortcut?`, nested `children` scopes).
- **`QueryBuilder`:** Visual recursive `AND`/`OR` rule builder (`fields: QueryBuilderField[]`, `value?`, `defaultValue?`, `onChange?`, `maxDepth?`) outputting `@design7/core` `FilterGroup` trees compatible with `filterByGroup` and `applyFilter`.
- **`EmptyState`:** Standardized zero-data / search-miss container (`title`, `description?`, `icon?`, `actions?`, `compact?`, `variant?: 'default' | 'bordered'`).
- **`Timeline`:** Chronological audit log or activity stream (`items: TimelineItem[]`, `orientation?: 'vertical' | 'horizontal'`).
- **`CodeBlock` & `CopyButton`:** Code snippet display with optional line numbers, language badge, and clipboard `<CopyButton>` (`code`, `language?`, `title?`, `showCopy?`, `showLineNumbers?`).
