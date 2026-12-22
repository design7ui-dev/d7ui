# Angular Components (Alpha)

All `@design7/angular` form controls implement `ControlValueAccessor` for both Reactive Forms (`FormControl`, `formControlName`) and Template-driven Forms (`[(ngModel)]`).

> Sections follow the same category order as the React catalog and docs.

## Data Grid

- **`D7GridComponent` (`<d7-grid>`) & `D7GridCellDirective` (`[d7GridCell]`):** Powered by `@design7/core` (`GridStore`, `processData`, `ColumnDef<T>`):
  - `[data]`, `[columns]`, `[rowKey]`, `[state]` / `(stateChange)`
  - Sorting (`Shift`-click multi-sort), `[showFilterRow]`, `[showFilterMenu]`, `[showSearch]`
  - Drag-to-group `[showGroupPanel]` (`D7GroupPanelComponent`), column visibility `[showColumnChooser]` (`D7ColumnChooserComponent`), and summary `[showFooter]` (`D7GridFooterComponent`)
  - Inline `[editable]` / `editMode` (`'none' | 'cell' | 'row'`) cells (`D7CellEditorComponent`), `(cellEdit)` & `(rowSave)`, set filter (`D7SetFilterMenuComponent`), and server-side `[serverSide]`/`createBlockRows` support
  - `[showCheckbox]` & `(selectionChange)` (including `Shift`-range selection), `[showRowDrag]` & `(rowReorder)`, `[detailTemplate]` & `(detailExpand)`
  - `[columnGroups]`, `[showHeaderMenu]`, `[contextMenuItems]` & `(contextMenuAction)`, `(rangeFill)` & `(rangePaste)` (TSV paste)
  - Column resizing & frozen left/right columns (`frozen: 'left' | 'right'`)
  - Custom cell templates via `<ng-template d7GridCell="field" let-row let-value="value">`
  - `[showPager]`, `[pageSize]`, `[pageSizeOptions]`, `[virtualizeRows]`, `[virtualizeColumns]`, `[rowHeight]`, `[height]`
  - `[showExport]`, `exportFileName`, & `(exportCsv)`
- **`D7TreeGridComponent` (`<d7-tree-grid>`):** Hierarchical `role="treegrid"` table with expandable branches, roving tabindex keyboard navigation, custom `[cellTemplate]`, and `(rowSelect)`/`(rowActivate)` outputs.
- **`D7PivotTableComponent` (`<d7-pivot-table>`):** Multi-level grouped pivot matrix supporting `sum`, `count`, `avg`, `min`, and `max` aggregates, collapsible row groups, and grand totals.
- **`D7QueryBuilderComponent` (`<d7-query-builder>`):** Recursive `AND`/`OR` boolean rule builder producing `@design7/core` `FilterGroup` ASTs with typed text, numeric, and date value editors.

## Charts

Examples and the full input and output tables are on [Chart, Sparkline & Gauge](./charts).

- **`D7ChartComponent` (`<d7-chart>`):** Canvas 2D & SVG charts supporting all 39 visualization types (`line`, `bar`, `area`, `step-line`, `range-bar`, `range-area`, `baseline`, `pie`, `donut`, `scatter`, `radar`, `radar-area`, `radial-bar`, `radial-column`, `nightingale`, `waterfall`, `combo`, `funnel`, `cone-funnel`, `pyramid`, `heatmap`, `bubble`, `candlestick`, `hollow-candlestick`, `ohlc`, `hlc`, `high-low`, `heikin-ashi`, `histogram`, `boxplot`, `treemap`, `sunburst`, `sankey`, `chord`) with `[renderer]="'auto' | 'canvas' | 'svg'"`, Time/Log/Ordinal axes, `[enableZoom]`, synced crosshairs (`syncId`), pin-on-click tooltip card, `[showToolbar]`, draggable brush navigator (`[showNavigator]`), interactive series legend, keyboard navigation, and screen-reader `<table>` fallback.
- **`D7FinancialChartComponent` (`<d7-financial-chart>`):** Canvas-first interactive financial workbench with timeframe switcher, Candlestick/Hollow/OHLC/HLC/Heikin-Ashi/Line selector, SMA/EMA/Bollinger/VWAP overlays, RSI/MACD/Stochastic/ATR sub-panes, and drawing presets.
- **`D7SparklineComponent` (`<d7-sparkline>`):** Inline trend sparklines (`line`, `area`, `bar`, `winloss`) supporting `curve="smooth"`, `[referenceValue]`, `[showCrosshair]`, `[showMinMax]`, and `[showEndpoint]`.
- **`D7GaugeComponent` (`<d7-gauge>`):** Accessible `role="meter"` gauge supporting `variant="radial" | "bullet" | "linear"`, `[target]` markers, `[showScaleLabels]`, threshold colors, colored segments, custom units, and `[fullCircle]` mode.

## Rich Apps

- **`D7SpreadsheetComponent` (`<d7-spreadsheet>`):** Formula-capable spreadsheet on the shared `@design7/core` formula engine (about 100 functions such as `IF`, `SUMIF`, `VLOOKUP`, `XLOOKUP`, `TEXT` and date functions, plus references to other sheets by title), supporting frozen rows/columns, multi-sheet tabs, range selection, and Ctrl/Cmd+Z undo/redo. Set `[toolbar]="true"` for Undo, Redo and number-format buttons that apply to the selected cells, and listen to `(formatChange)` (`{ cells, format }`) to persist them.
- **`D7DocumentEditorComponent` (`<d7-document-editor>`):** Accessible rich-text HTML & `RichDoc` JSON editor with full/basic toolbar formatting, `@` mentions, `/` slash commands, link/image popups, tables, live word/char count, optional `[uploadAdapter]` image drops, and `[commentsAdapter]` inline thread docking.
- **`D7RichDocumentEditorComponent` (`<d7-rich-document-editor>`):** Block & artifact document editor supporting `RichDoc` JSON, outline navigation, and comment/history panels. See [RichDocumentEditor](/components/rich-document-editor).
- **`D7ChatComponent` (`<d7-chat>`) & `D7ChatProviderComponent` (`<d7-chat-provider>`):** Streaming AI chat and composable agent primitives (`D7MessageListComponent`, `D7ComposerComponent`, `D7ConversationListComponent`, `D7ReasoningBlockComponent`, `D7PlanTimelineComponent`, `D7AskPromptComponent`, `D7AgentStatusListComponent`). See [Chat & Agent UI](/components/chat).
- **`D7CommentsPanelComponent` (`<d7-comments-panel>`), `D7CommentThreadComponent`, `D7CommentItemComponent`, `D7CommentComposerComponent`, `D7MentionPickerComponent`, `D7ReactionBarComponent`, `D7CommentBadgeComponent`, & `D7CommentsService`:** Signal-driven threaded comments with `@mentions`, reactions, file attachments, optimistic sends, offline retry, and anchor rebasing. See the [Comments guide](/components/comments).
- **`D7PdfViewerComponent` (`<d7-pdf-viewer>`):** PDF viewer toolbar and viewport with pagination controls (`ArrowLeft/Right`, `PageUp/PageDown`, `Home/End`), 50%–200% zoom controls (`+/-`), optional `[pages]` plain-text fallback excerpts, and download button.
- **`D7MarkdownViewerComponent` (`<d7-markdown-viewer>`):** Zero-dependency CommonMark + GFM `.md` document viewer accepting inline `[content]` or `[src]` URL fetching, featuring safe AST rendering, interactive TOC sidebar (`[showToc]`), Preview/Raw toggle (`[showRawToggle]`), clipboard copy (`[showCopy]`), word count badge, and `.md` download (`[allowDownload]`).
- **`D7DashboardLayoutComponent` (`<d7-dashboard-layout>`):** Responsive 12-column grid composing `<d7-card>` widgets via `[panels]` or projected `<d7-card>` children.
- **`D7KanbanComponent` (`<d7-kanban>`):** Multi-column drag-and-drop and keyboard-movable Kanban board with WIP limits, swimlanes, quick filter bar, and slide-in card detail drawer.
- **`D7SchedulerComponent` (`<d7-scheduler>`):** Month, week, day, and agenda schedule views supporting recurring events, multi-resource columns, tooltips, drag-to-move, and roving keyboard navigation.
- **`D7GanttComponent` (`<d7-gantt>`) & `createUndoableState()`:** Two-panel Gantt tree-grid & timeline supporting dependency SVG arrows (drag-to-link `(dependencyAdd)` & click `(dependencyRemove)`), `criticalPath="auto"`, conflict detection, calendar working days, rollups, task context menu & editor dialog (`(taskAdd)`, `(taskEdit)`, `(taskDelete)`, `(taskMove)`, `(taskIndent)`, `(taskOutdent)`), `persistKey`, resource view (`D7GanttResourceViewComponent`), CSV/print export, and undo/redo signal history. `createProjectState()` holds a whole editable plan (tasks, calendar, rescheduling, undo) as signals with one handler per Gantt output; see the Gantt page. The panel width is capped at about 42% until the keyboard-operable divider is moved, `[todayDate]` sets the status date of the today line, and Alt+Left / Right (Alt+Shift for resize) moves a focused bar through `(taskUpdate)`.

## Form Inputs

- **`D7FormComponent` (`<d7-form>`) & `D7FormContext`:** Form layout container (`vertical | horizontal | inline`), validation error summary banner, and injectable shared form context.
- **`D7TextBoxComponent` (`<d7-text-box>`):** Single-line input (`text | email | password | search | url | tel`), `[prefix]`, `[suffix]`, `[showClearButton]`, `[showPasswordToggle]`, `[maxLength]`, `[showCount]`, `[size]`, `[error]`, `[helperText]`.
- **`D7TextAreaComponent` (`<d7-text-area>`):** Multi-line input with `[rows]`, `[autoResize]`, `[maxLength]`, `[showCount]`, `[error]`, `[helperText]`.
- **`D7NumericTextBoxComponent` (`<d7-numeric-text-box>`):** Accessible `role="spinbutton"` input with `[min]`, `[max]`, `[step]`, `[decimals]`, `[format]` (`decimal | currency | percent`), `[currency]`, and `[showSpinButtons]`.
- **`D7MaskedTextBoxComponent` (`<d7-masked-text-box>`):** Pattern-masked text input (`[mask]`, `[promptChar]`, `[unmaskValue]`).
- **`D7CheckboxComponent` (`<d7-checkbox>`) & `D7CheckboxGroupComponent` (`<d7-checkbox-group>`):** Single checkbox with `[indeterminate]` plus multi-select `string[]` checkbox group (`[layout]="horizontal | vertical"`).
- **`D7RadioButtonComponent` (`<d7-radio-button>`) & `D7RadioGroupComponent` (`<d7-radio-group>`):** Styled radio buttons and `radiogroup` (`[direction]="horizontal | vertical"`).
- **`D7SwitchComponent` (`<d7-switch>`):** Accessible `role="switch"` toggle with `[onLabel]`, `[offLabel]`, and `[size]`.
- **`D7SliderComponent` (`<d7-slider>`):** Single-thumb and `[range]` two-thumb numeric slider with `[marks]`, `[step]`, keyboard stepping, and CVA support.
- **`D7RatingComponent` (`<d7-rating>`):** Accessible star rating input with `[max]`, `[allowHalf]`, and `[readOnly]`.
- **`D7ColorPickerComponent` (`<d7-color-picker>`):** Hex color input + swatch popup selector.
- **`D7OtpInputComponent` (`<d7-otp-input>`):** Segmented verification code input with paste distribution and `[mask]` mode.
- **`D7FileUploadComponent` (`<d7-file-upload>`) & Attachment Components:** Drag-and-drop / paste / browse uploader with queue mode (`[enableQueue]`, `[uploadAdapter]`, `AttachmentDoc`), file-size & accept validation, `[multiple]`, and uploaded list, alongside composable `<d7-file-dropzone>`, `<d7-attachment-thumb>`, `<d7-upload-progress>`, `<d7-attachment-list>` (`list | compact | grid`), and `<d7-attachment-preview>`.
- **`D7FieldWrapperComponent` (`<d7-field-wrapper>`):** Shared label, required indicator, helper text, and alert error wrapper.

## Dropdowns

- **`D7DropdownListComponent` (`<d7-dropdown-list>`):** Combobox dropdown supporting grouped `DropdownOption` items, `[showClearButton]`, `[loading]`, keyboard navigation (`ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter`/`Escape`), and custom `[itemTemplate]`.
- **`D7ComboBoxComponent` (`<d7-combo-box>`):** Filterable combobox supporting `[creatable]` entries and CVA binding.
- **`D7MultiSelectComponent` (`<d7-multi-select>`):** Multi-value combobox with removable chips, search filter, and `[maxSelected]`.
- **`D7AutoCompleteComponent` (`<d7-auto-complete>`):** Typeahead suggestions supporting sync arrays or async `[filterOptions]`.
- **`D7TreeSelectComponent` (`<d7-tree-select>`):** Hierarchical dropdown composed over `<d7-tree-view>`.

## Date & Time

- **`D7CalendarComponent` (`<d7-calendar>`):** Inline ARIA `role="grid"` calendar supporting `'single'` and `'range'` modes, `[min]`/`[max]`, roving tabindex, and arrow/`Home`/`End`/`PageUp`/`PageDown` navigation.
- **`D7DatePickerComponent` (`<d7-date-picker>`):** Date input + portaled popup calendar supporting `[displayFormat]` (`YYYY`/`MM`/`DD`), `[min]`, `[max]`, `[disabledDates]`, and `[showClearButton]`.
- **`D7DateRangePickerComponent` (`<d7-date-range-picker>`):** Start/end ISO date range selector with popup range calendar.
- **`D7TimePickerComponent` (`<d7-time-picker>`):** 12h/24h time input + dropdown time slots (`[step]`, `[format]`).
- **`D7DateTimePickerComponent` (`<d7-date-time-picker>`):** Combined calendar date + time slot picker producing `YYYY-MM-DDTHH:mm` values.

## Buttons & Actions

- **`D7ButtonComponent` (`<d7-button>`):** Variants `primary | secondary | outline | ghost | danger`, sizes `sm | md | lg`, `[leftIcon]`, `[rightIcon]`, `[loading]`, `[disabled]`, `[fullWidth]`, `[iconOnly]`, and optional `[href]` link rendering.
- **`D7ButtonGroupComponent` (`<d7-button-group>`):** Groups related `<d7-button>` controls into a horizontal or `[vertical]` strip (`role="group"`).
- **`D7DropdownButtonComponent` (`<d7-dropdown-button>`):** Button trigger opening a `<d7-menu>` popup (`[label]`, `[items]`, `(itemSelected)`).
- **`D7SplitButtonComponent` (`<d7-split-button>`):** Primary action button paired with a secondary menu trigger (`(primaryClick)`, `(itemSelected)`).
- **`D7FloatingActionButtonComponent` (`<d7-floating-action-button>`):** Circular icon-only or extended FAB (`[icon]`, `[label]`, `[variant]`, `[size]`, `[position]`).
- **`D7CopyButtonComponent` (`<d7-copy-button>`):** Accessible clipboard trigger with copied confirmation state.
- **`D7ChipComponent` (`<d7-chip>`) & `D7ChipListComponent` (`<d7-chip-list>`):** Selectable and removable tag chips.

## Navigation

- **`D7MenuComponent` (`<d7-menu>`) & `D7ContextMenuComponent` (`<d7-context-menu>`):** Accessible menu and coordinate-anchored right-click menu with submenus and keyboard navigation.
- **`D7TabsComponent` (`<d7-tabs>`):** Horizontal/vertical tabs (`line | pills`) with roving tabindex, scrollable mode, and closable tabs.
- **`D7StepperComponent` (`<d7-stepper>`):** Multi-step progress tracker (`aria-current="step"`) with optional clickable steps.
- **`D7SidebarComponent` (`<d7-sidebar>`):** Collapsible app navigation drawer with `[d7SidebarHeader]` and `[d7SidebarFooter]`.
- **`D7BreadcrumbComponent` (`<d7-breadcrumb>`):** Semantic breadcrumb trail with `[maxItems]` ellipsis expansion.
- **`D7PagerComponent` (`<d7-pager>`):** Standalone pagination bar with page size selector and jump-to-page input.
- **`D7ToolbarComponent` (`<d7-toolbar>`), `D7ToolbarGroupComponent`, & `D7ToolbarSpacerComponent`:** WAI-ARIA `role="toolbar"` bar with arrow-key focus navigation.
- **`D7CommandPaletteComponent` (`<d7-command-palette>`):** `Cmd+K` / `Ctrl+K` modal command launcher with nested scopes, async search, stacked `Escape` handling, and reduced-motion exit transition.

## Layout & Display

- **`D7CardComponent` (`<d7-card>`):** Surface card with `[title]`, `[subtitle]`, `[variant]` (`outlined | elevated | filled`), `[padding]`, plus `[d7CardHeaderExtra]` and `[d7CardFooter]` slots.
- **`D7StackComponent` (`<d7-stack>`):** Flex container with `[direction]`, token `[gap]`, `[align]`, `[justify]`, `[wrap]`.
- **`D7LayoutGridComponent` (`<d7-layout-grid>`):** Responsive CSS Grid with `[columns]`, `[minChildWidth]`, token `[gap]`.
- **`D7SeparatorComponent` (`<d7-separator>`):** Horizontal or vertical separator rule (`[orientation]`, `[decorative]`).
- **`D7ResponsiveContainerComponent` (`<d7-responsive-container>`):** `ResizeObserver` wrapper exposing measured `{ width, height }` to a child `<ng-template>`.
- **`D7SplitterComponent` (`<d7-splitter>`):** Pointer- and keyboard-resizable two-pane container projecting `[d7SplitterFirst]` and `[d7SplitterSecond]`.
- **`D7IconComponent` (`<d7-icon>`):** Renders any icon from `@design7/core`'s `ICON_DESCRIPTORS` (`[name]`, `[size]`, `[filled]`).
- **`D7BadgeComponent` (`<d7-badge>`):** Compact status pill (`neutral | info | success | warning | danger`).
- **`D7AvatarComponent` (`<d7-avatar>`) & `D7AvatarGroupComponent` (`<d7-avatar-group>`):** Image avatar with automatic initials fallback, status indicator, and overflow counter.
- **`D7EmptyStateComponent` (`<d7-empty-state>`):** Zero-data placeholder with `[d7EmptyActions]` (`D7EmptyStateActionsDirective`).
- **`D7CarouselComponent` (`<d7-carousel>`):** Accessible slide viewer with touch swipe, keyboard arrows, and dot indicators.
- **`D7TimelineComponent` (`<d7-timeline>`):** Vertical or horizontal activity log (`<ol>`).
- **`D7TreeViewComponent` (`<d7-tree-view>`):** Accessible WAI-ARIA `tree` supporting expand/collapse, roving tabindex keyboard nav, and checkbox selection.
- **`D7ListViewComponent` (`<d7-list-view>`) & `D7ListBoxComponent` (`<d7-list-box>`):** Selectable list view (`single | multiple`) and dual-list transfer box.
- **`D7CodeBlockComponent` (`<d7-code-block>`):** Code viewer with line numbers, language badge, and clipboard copy button.
- **`D7AccordionComponent` (`<d7-accordion>`):** Single or `[multiple]` collapsible sections (`role="region"`).

## Overlays & Feedback

- **`D7DialogComponent` (`<d7-dialog>`) & `D7ConfirmDialogComponent` (`<d7-confirm-dialog>`):** Modal dialog and confirmation dialog with focus trap, body scroll lock, `[inline]` preview mode, `(closed)`, `(confirmed)`/`(cancelled)`, and `[d7DialogFooter]`.
- **`D7SheetComponent` (`<d7-sheet>`):** Slide-in viewport drawer (`left | right | bottom`) with `[d7SheetFooter]` (`D7SheetFooterDirective`).
- **`D7PopoverComponent` (`<d7-popover>`):** Click-triggered rich overlay composing `D7DropdownPopupComponent` and `D7ButtonComponent`.
- **`D7TooltipComponent` (`<d7-tooltip>`):** Hover/focus `role="tooltip"` hint with `[placement]`, `[openDelay]`, `[closeDelay]`.
- **`D7AlertComponent` (`<d7-alert>`):** Inline notification banner (`info | success | warning | danger`, `[variant]`, `[closable]`).
- **`D7ToastComponent`, `D7ToastProviderComponent`, & `D7ToastService`:** Injectable toast manager (`toast()`, `promise()`, `dismiss()`, `clear()`) + portaled toast region.
- **`D7ProgressBarComponent` (`<d7-progress-bar>`) & `D7SpinnerComponent` (`<d7-spinner>`):** Determinate/indeterminate `role="progressbar"` and animated loading indicator.
- **`D7SkeletonComponent` (`<d7-skeleton>`):** Animated `text | circle | rect` loading placeholder.
