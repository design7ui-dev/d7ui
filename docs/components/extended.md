# Extended & Rich Suite

All components below are zero-dependency React components exported from `@design7/react`.

## Actions & Inputs

- **`FloatingActionButton`:** Circular or extended FAB (`icon`, `label?`, `variant?: 'primary' | 'secondary' | 'danger'`, `size?: 'sm' | 'md' | 'lg'`, `position?: 'inline' | 'bottom-right' | 'bottom-left'`).
- **`Rating`:** Accessible star rating (`value?`, `defaultValue?`, `onChange?`, `max?`, `allowClear?`, `label?`, `size?: 'sm' | 'md' | 'lg'`, `disabled?`, `readOnly?`).
- **`ColorPicker`:** Hex & swatch picker (`value?`, `defaultValue?`, `onChange?`, `swatches?`, `showInput?`, `label?`, `size?`).
- **`OtpInput`:** Multi-slot PIN/OTP input with auto-advance and paste (`length?`, `value?`, `defaultValue?`, `onChange?`, `onComplete?`, `mask?`, `alphanumeric?`, `label?`, `size?`).
- **`DocumentEditor`:** Formatted editor composing `Toolbar`, `Separator`, & `Button` (`value?`, `defaultValue?`, `onChange?`, `valueJson?`, `defaultValueJson?`, `onChangeJson?` (the shared [RichDoc JSON](/react-native/document-editor)), `toolbarMode?: 'full' | 'basic'`, `showWordCount?`, `uploadAdapter?` (drag/drop/paste image uploads & attachment chips), `commentsAdapter?` / `commentsCurrentUser?` / `commentsUsers?` (dockable comment threads panel & toolbar badge), `pasteCleanup?` (`deniedTags`, `deniedAttributes`, `plainText`), `label?`, `placeholder?`, `minHeight?`, `readOnly?`, `disabled?`). Scripts, event handlers, unsafe addresses and unknown tags are removed from values and pasted HTML; pasted content also loses the source page's styles and classes.

## Selection & Layout

- **`TreeSelect`:** Hierarchical tree dropdown (`nodes`, `value?`, `defaultValue?`, `onChange?`, `placeholder?`, `showClearButton?`, `label?`, `size?`).
- **`ListBox`:** Single or dual-list transfer box (`items`, `transfer?`, `targetItems?`, `defaultTargetItems?`, `onTransferChange?`, `sourceTitle?`, `targetTitle?`).
- **`Carousel`:** Slide deck (`items: CarouselItem[]`, `activeIndex?`, `defaultIndex?`, `onChange?`, `autoPlayMs?`, `loop?`, `showIndicators?`).
- **`Splitter`:** Resizable split panes (`first`, `second`, `orientation?: 'horizontal' | 'vertical'`, `split?`, `defaultSplit?`, `minSplit?`, `maxSplit?`, `onSplitChange?`, `height?`). From 0.18.0: `resizable?` (`false` fixes the divider), `collapsible?` with controlled `collapsed?` and `onCollapsedChange?`, your own `collapseFirstIcon?` and `collapseSecondIcon?`, and `fill?`, which with the `d7-fill` and `d7-fill__scroll` classes makes a split view scroll in one place.
- **`DashboardLayout`:** 12-column responsive grid of `<Card>` panels (`panels: DashboardPanel[]`, `columns?`, `gap?`). See the [DashboardLayout guide](/components/dashboard).

## Advanced Data, Scheduling & Boards

- **`TreeGrid<T>`:** Expandable hierarchical table (`rows: TreeGridRow<T>[]`, `columns: TreeGridColumn<T>[]`, `expandedIds?`, `defaultExpandedIds?`, `onExpandChange?`).
- **`PivotTable<T>`:** Cross-tab aggregation matrix (`data`, `rowField`, `colField`, `valueField`, `aggregate?: 'sum' | 'count' | 'avg' | 'min' | 'max'`, `formatValue?`, `showTotals?`).
- **`PivotFieldChooser`** (0.14.0): chips say what is on rows, columns and values, and a side sheet changes them (`fields: { field, label }[]`, `value: { row, column, value }`, `onChange` / Angular `(valueChange)`).
- **`Scheduler`:** Month/week/day/agenda event calendar (`events: SchedulerEvent[]`, `date?`, `defaultDate?`, `onDateChange?`, `view?: 'month' | 'week' | 'day' | 'agenda'`, `defaultView?: 'month' | 'week' | 'day' | 'agenda'`, `onEventClick?`, `onSlotClick?`). See the [Scheduler guide](/components/scheduler).
- **`Kanban`:** Drag-and-drop & keyboard-movable task board (`columns: KanbanColumn[]`, `cards?` / `defaultCards?: KanbanCard[]`, `onCardMove?`, `onCardReorder?`, `onCardClick?`, `onCardOpen?`, `height?: number | string`, `density?: 'comfortable' | 'compact'`, `maxCardsPerColumn?`, `showFilterBar?`, `swimlanes?`, `detailPanel?`). See the [Kanban guide](/components/kanban).
- **`Gantt`:** Project-planning Gantt with task grid, summary bars, dependencies, working calendar, task editor and undo/redo. See the [Gantt guide](/components/gantt).
- **`Spreadsheet`:** Formula-capable spreadsheet grid (`rows?`, `cols?`, `value?`, `defaultValue?`, `onChange?` — runs on the `@design7/core` formula engine (0.6.0): about 100 functions, including `IF`, `SUMIF`, `VLOOKUP`, `XLOOKUP`, `INDEX`/`MATCH`, `TEXT`, date functions and `PMT`; cell refs like `=A1` and `$A$1`; ranges; and arithmetic and comparisons. In multi-sheet mode, formulas read other sheets by title (`=Summary!B2` or `='Q1 plan'!A1:A9`). Only the cells that depend on a change recalculate. Errors show as `#DIV/0!`, `#REF!`, `#N/A`, `#CYCLE!` or `#ERR!`, and the [formula engine](/api/core#formula-engine-0-6-0) is also usable without a UI). Since 0.14.0 a sentence under the grid explains the active cell's error. Set `toolbar` to show Undo, Redo and number-format buttons (General, 1.23, $, %, Date) that apply to the selected cells, and handle `onFormatChange({ cells, format })` to persist them. Numbers are right-aligned and the active row and column headers are highlighted.)
- **`CommentsProvider` & `CommentsPanel`:** Threaded inline & panel collaboration with `@mentions`, reactions, file attachments, optimistic sends, offline queue, and incremental text-anchor rebasing. See the [Comments guide](/components/comments).
- **`PdfViewer`:** Document viewer with page navigation & zoom controls (`src?`, `title?`, `totalPages?`, `initialPage?`, `pages?` optional fallback text per page when inline embedding is unavailable, `height?`, `allowDownload?`). Embedding uses the browser's PDF plugin, so an open-in-new-tab link is always shown under the viewer. Search, thumbnails and annotations need `documentData` (0.15.0): see [PDF viewer with page data](/components/documents-print).
- **`MarkdownViewer`:** Zero-dependency CommonMark + GFM `.md` document viewer with safe AST rendering, interactive Table of Contents, Preview/Raw source toggle, word count badge, clipboard copy, and `.md` download (`content?`, `src?`, `title?`, `showToolbar?`, `showToc?`, `showRawToggle?`, `showCopy?`, `allowDownload?`, `height?`, `emptyText?`, `onLinkClick?`).

## Charts & Visualizations (Canvas 2D & SVG)

- **`Chart`:** Canvas 2D (`renderer: 'auto' | 'canvas' | 'svg'`) and SVG chart supporting 34 visualization types (`bar`, `line`, `area`, `step-line`, `range-bar`, `range-area`, `baseline`, `pie`, `donut`, `scatter`, `radar`, `radar-area`, `radial-bar`, `radial-column`, `nightingale`, `waterfall`, `combo`, `funnel`, `cone-funnel`, `pyramid`, `heatmap`, `bubble`, `candlestick`, `hollow-candlestick`, `ohlc`, `hlc`, `high-low`, `heikin-ashi`, `histogram`, `boxplot`, `treemap`, `sunburst`, `sankey`, `chord`), smooth/step curves, Time/Log/Ordinal axes, Zoom/Pan, LTTB downsampling, crosshair sync (`syncId`), brush navigator, and Data Table + CSV/SVG/PNG exports. See the [Charts Overview](/components/chart).
- **`FinancialChart`:** Canvas-first interactive trading/financial workbench with timeframe presets, candlestick/hollow/OHLC/HLC/Heikin-Ashi switching, SMA/EMA/Bollinger/VWAP overlays, and RSI/MACD/Stochastic/ATR sub-panes. See [FinancialChart, Candlestick & OHLC](/components/charts/financial).
- **`Sparkline`:** Inline micro-chart (`values`, `variant?: 'line' | 'area' | 'bar' | 'winloss'`, `curve?: 'linear' | 'smooth'`, `referenceValue?`, `showCrosshair?`, `showMinMax?`, `showEndpoint?`). See [Sparkline & Gauge](/components/charts/sparkline-gauge).
- **`Gauge`:** Accessible `role="meter"` supporting `variant?: 'radial' | 'bullet' | 'linear'`, `segments?`, `target?`, `thresholds?`, `showScaleLabels?`, `label?`, and `formatValue?`. See [Sparkline & Gauge](/components/charts/sparkline-gauge).

## Command, Query & Workflow Primitives

- **`CommandPalette`:** Global `Cmd+K` / `Ctrl+K` command modal (`items: CommandItem[]`, `open?`, `defaultOpen?`, `onOpenChange?`, `onSearch?` for async search, `onSelect?`, `showKeyHints?` (a footer naming the keys, on by default, 0.14.0), `enableShortcut?`, nested `children` scopes; includes stacked `Escape` handling and reduced-motion exit transitions in `@design7/react` and `@design7/angular`).
- **`QueryBuilder`:** Visual recursive `AND`/`OR` rule builder (`fields: QueryBuilderField[]`, `value?`, `defaultValue?`, `onChange?`, `maxDepth?`, `showErrors?` — since 0.14.0, marks rules that still need a value, counts them and focuses the first) outputting `@design7/core` `FilterGroup` trees compatible with `filterByGroup` and `applyFilter`.
- **`EmptyState`:** Standardized zero-data / search-miss container (`title`, `description?`, `icon?`, `actions?`, `compact?`, `variant?: 'default' | 'bordered'`).
- **`Timeline`:** Chronological audit log or milestone stream (`items: TimelineItem[]`, `orientation?: 'vertical' | 'horizontal'`, `interactive?`, and `onItemClick?` / Angular `(itemClick)` with arrow/`Home`/`End` roving keyboard navigation).
- **`CodeBlock` & `CopyButton`:** Code snippet display with optional line numbers, language badge, and clipboard `<CopyButton>` (`code`, `language?`, `title?`, `showCopy?`, `showLineNumbers?`).
