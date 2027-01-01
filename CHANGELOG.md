# Changelog

All notable changes to Design7 UI (`@design7/core`, `@design7/react`, `@design7/angular`, `@design7/themes`, `@design7/tokens`, `@design7/excel-export`) are documented here.

## `0.18.0` — 2027-01-01

Published versions: `@design7/angular` 0.15.0, `@design7/core` 0.17.0, `@design7/excel-export` 0.4.13, `@design7/react` 0.18.0, `@design7/react-native` 0.9.3, `@design7/themes` 0.17.0, `@design7/tokens` 0.7.0.
Unchanged since 0.17.0: `@design7/tokens`.

### `@design7/angular` 0.15.0

#### Minor changes

- The minimum Angular version is now 18.1 (was 17.3).

  <!-- component none -->

- Auto-growing textareas measure again when shown or when their width changes, and take `maxRows`. The comment box now grows with the text up to eight lines; its drag handle is gone.
- Charts: `dataLabelPosition="outside"` puts bar values above the bars. Bar charts shorten category names before leaving any out.

  <!-- component chart-bar-line: Bar labels -->

- Every chart with points can be read from the keyboard: one Tab stop, arrow keys move between points and series, Home and End jump, Escape closes. A ring and the value tip follow, and screen readers hear the same text.

  <!-- component none -->

- Chat: dictate a message and have replies read aloud, both off until the app turns them on; common maths written as `$$ … $$` is drawn. The browser does the listening, and some browsers send the audio to their own online service.

  <!-- component none -->

- Comments: a `compact` comment box (avatar, text and send button in one row) through `composerVariant`, with `showComposerAvatar` to leave the avatar out.
  `composerPlaceholder` sets the hint text of the new-thread box.
- Comments panel: `showFilters`, `showSearch` and `showFormatting` switch off the filter tabs, the search box and the formatting buttons of every comment box.
- Gantt paging and wrapping: `pageSize` adds a pager that keeps sub-tasks with their parent, `totalRows` with `page` handles server paging, `wrapText` lets task names take two lines and `rowHeight` sets the row height. Angular rows are now 40px by default, matching the stylesheet.

  The pager lists the page size in use even when it is not one of the preset sizes, and the Angular Gantt no longer stretches a grid layout.

  <!-- component gantt: Paging and wrapped names -->

- Gantt unscheduled tasks: a task marked `unscheduled`, or a record with neither `start` nor `startDate`, keeps its row but has no bar or dates and stays out of the timeline. Before, it was drawn as a one-day task at the start.

  <!-- component gantt: Unscheduled tasks -->

- Grid empty state: with no data the grid now shows only an icon and text, without headers, search or toolbar. Set `emptyState.showHeader` and `emptyState.showToolbar` to keep them, or replace the message with `renderEmpty` (React) or a `d7GridEmpty` template (Angular). A search or filter that matches nothing keeps the headers and search.

  <!-- component grid: Empty state -->

- Grid toolbar: put your own controls at the start of it with the `toolbar` prop (React) or a `d7GridToolbar` template (Angular).

  <!-- component grid: Your own toolbar controls -->

- Kanban: a custom column header through `columnHeaderTemplate` (Angular) or `renderColumnHeader` (React).
- Kanban card labels take an icon (with or without text) and their own text and background colours.
- Kanban: `showPriorityStripe` and `showPriorityLabel` switches, and `priorityOptions` for the name, colour and icon of each priority.
- Menus: any icon can be used (icon-font classes, or a template of your own in Angular; React already takes any node). Items take `color` and `iconClass` (a colour alone draws a dot) and can be drawn by an item template; popup width and open/close can be set and followed; the trigger arrow can be removed (`chevron={false}`). The Angular dropdown button also takes `iconClass` and `triggerTemplate`.
- Dropdown options built with `labelField` / `valueField` keep their record in `data`, so item templates can show more than the label.
- More parts can be switched off: date picker `showCalendarButton`, `showTodayButton`, `showFooterClear`; dropdown list and multi-select `chevron`; pager `showFirstLast`, `showSummary`; grid `pagerOptions`; text box `expandable` (a round icon that widens into the box) and `showSearchIcon` (off by default), or any other icon through an element marked `d7Prefix` in Angular and `prefix` in React; comments panel `showTitle`, `showUnread`, `showHint`, `showReactions`.
- Split button: `fullWidth`, `popupWidth`, custom menu items (`itemTemplate` / `renderItem`) and, in Angular, a custom main label (`labelTemplate`).
- Splitter: `resizable`, `collapsible`, controlled `collapsed`, and your own collapse icons.

  <!-- component splitter: Collapse and resize -->

- Splitter: a `fill` option and the `d7-fill` and `d7-fill__scroll` classes, so a split view of any content length scrolls in one place without page styles.

#### Patch changes

- `openColumnChooser()` now works when the grid shows no chooser button of its own, and a splitter pane at 0 closes fully.

  <!-- component grid: Column chooser from your own button -->

- The published bundle is minified: about 2.9 MB (505 KB gzipped), down from 3.7 MB (614 KB).

  <!-- component none -->

- Chart and map labels that would be cut off at the sides on narrow screens are moved back inside the drawing (`keepChartLabelsInside` in core).

  <!-- component none -->

- Comments: new `canReply` and `canMute` permissions, `filters` and `showSort` on the panel, and a `label` on page anchors. Line breaks in a comment are now shown.
- Date fields understand month names: `MMM` and `MMMM` in `displayFormat` (also written `dd` and `yyyy`), when showing and when typing.
- Diagram: the export menu items that save a file now say "Download".

  <!-- component diagram: Download labels -->

- Diagram: a run of arrow-key moves is one undo step, and a shape stays selected after its text is saved.

  <!-- component diagram: Diagram undo and selection -->

- `d7-document-editor` works with Angular forms (`formControlName`, `formControl` and `ngModel`).
- Document editor toolbar: pressing a format again now removes it, headings, lists and quotes cover the whole paragraph, and undo reverses formatting (inline code toggles but is not part of undo).
- Document editor: the mention and slash-command lists now open next to the cursor, including inside dialogs. A new `mentionFormat` saves and reads mentions as your own text. Their rows are now plain full-width rows.
- Fields show the enclosing `Form`'s error for their `name`: on React, `TextBox`, `TextArea`, `NumericTextBox`, `MaskedTextBox` and `FieldWrapper` (new `name` prop), as Angular already did; on Angular, `NumericTextBox` now does too. A field's own `error` still wins.

  <!-- component none -->

- `d7-gantt` edits start, end, duration and progress in the grid, and its task dialog shows the real duration with start and end dates.
- Grid select options can carry an icon class, a class name, and text and background colours (Angular). A column with `expandOnFocus` shows the whole text of a focused cell without moving the rows. `fillCell` colours the whole cell with the choice.

  <!-- component grid: Option cells -->

- Grid: changing `[pageSize]` after the first load now takes effect.
- Kanban: columns and the board scroll while a card is dragged to an edge; a drop marker shows the position, also in another column; long virtualized columns no longer show a blank area on tall screens; a page's heading style no longer changes the casing of card titles.
- Multi-select: arrows, Home, End, first letters, Enter and Space pick options from the keyboard. In a sheet grid, moving to another cell saves the picked values.

  Dropdown list: opening with Enter or Space starts on the current value.

  <!-- component multiselect: Keyboard -->

- Dropdown and date popups open above a dialog that is layered higher than the stylesheet expects.

  Angular grid: arrows inside an open cell list no longer move the grid; focus returns to the cell when an editor closes; Escape clears a range selection without closing a surrounding dialog; arrows move between the column headers and the rows.

  <!-- component grid: Popups and keyboard in dialogs -->

- Sheet grid: Cmd/Ctrl+C copies a single cell, Cmd/Ctrl+X cuts, and pasting one value fills the selected cells. `tabToNextCell` makes Tab move from cell to cell.

  <!-- component grid: Sheet clipboard -->

- The tab close cross carries a name, so checkers that list hidden buttons no longer report it as unnamed.

  <!-- component none -->

### `@design7/core` 0.17.0

#### Minor changes

- Auto-growing textareas measure again when shown or when their width changes, and take `maxRows`. The comment box now grows with the text up to eight lines; its drag handle is gone.
- Every chart with points can be read from the keyboard: one Tab stop, arrow keys move between points and series, Home and End jump, Escape closes. A ring and the value tip follow, and screen readers hear the same text.

  <!-- component none -->

- Chart and map labels that would be cut off at the sides on narrow screens are moved back inside the drawing (`keepChartLabelsInside` in core).

  <!-- component none -->

- Chat: dictate a message and have replies read aloud, both off until the app turns them on; common maths written as `$$ … $$` is drawn. The browser does the listening, and some browsers send the audio to their own online service.

  <!-- component none -->

- Date fields understand month names: `MMM` and `MMMM` in `displayFormat` (also written `dd` and `yyyy`), when showing and when typing.
- Gantt paging and wrapping: `pageSize` adds a pager that keeps sub-tasks with their parent, `totalRows` with `page` handles server paging, `wrapText` lets task names take two lines and `rowHeight` sets the row height. Angular rows are now 40px by default, matching the stylesheet.

  The pager lists the page size in use even when it is not one of the preset sizes, and the Angular Gantt no longer stretches a grid layout.

  <!-- component gantt: Paging and wrapped names -->

- Gantt unscheduled tasks: a task marked `unscheduled`, or a record with neither `start` nor `startDate`, keeps its row but has no bar or dates and stays out of the timeline. Before, it was drawn as a one-day task at the start.

  <!-- component gantt: Unscheduled tasks -->

- Kanban: columns and the board scroll while a card is dragged to an edge; a drop marker shows the position, also in another column; long virtualized columns no longer show a blank area on tall screens; a page's heading style no longer changes the casing of card titles.
- Kanban card labels take an icon (with or without text) and their own text and background colours.
- Kanban: `showPriorityStripe` and `showPriorityLabel` switches, and `priorityOptions` for the name, colour and icon of each priority.
- Saved documents keep the fields this version does not know: rich documents (document and block level) and diagrams (document and shape level). A rich document block of an unknown type keeps what was saved and is read again once the type is known. A grid document without a version is read as version 1.

  <!-- component none -->

- Dropdown options built with `labelField` / `valueField` keep their record in `data`, so item templates can show more than the label.

#### Patch changes

- Comments: new `canReply` and `canMute` permissions, `filters` and `showSort` on the panel, and a `label` on page anchors. Line breaks in a comment are now shown.
- Document editor toolbar: pressing a format again now removes it, headings, lists and quotes cover the whole paragraph, and undo reverses formatting (inline code toggles but is not part of undo).
- Document editor: the mention and slash-command lists now open next to the cursor, including inside dialogs. A new `mentionFormat` saves and reads mentions as your own text. Their rows are now plain full-width rows.
- New `externalLink` icon, for "open in a new tab".
- Grid select options can carry an icon class, a class name, and text and background colours (Angular). A column with `expandOnFocus` shows the whole text of a focused cell without moving the rows. `fillCell` colours the whole cell with the choice.

  <!-- component grid: Option cells -->

- Dropdown and date popups open above a dialog that is layered higher than the stylesheet expects.

  Angular grid: arrows inside an open cell list no longer move the grid; focus returns to the cell when an editor closes; Escape clears a range selection without closing a surrounding dialog; arrows move between the column headers and the rows.

  <!-- component grid: Popups and keyboard in dialogs -->

### `@design7/react` 0.18.0

#### Minor changes

- Auto-growing textareas measure again when shown or when their width changes, and take `maxRows`. The comment box now grows with the text up to eight lines; its drag handle is gone.
- Charts: `dataLabelPosition="outside"` puts bar values above the bars. Bar charts shorten category names before leaving any out.

  <!-- component chart-bar-line: Bar labels -->

- Every chart with points can be read from the keyboard: one Tab stop, arrow keys move between points and series, Home and End jump, Escape closes. A ring and the value tip follow, and screen readers hear the same text.

  <!-- component none -->

- Chat: dictate a message and have replies read aloud, both off until the app turns them on; common maths written as `$$ … $$` is drawn. The browser does the listening, and some browsers send the audio to their own online service.

  <!-- component none -->

- Comments: a `compact` comment box (avatar, text and send button in one row) through `composerVariant`, with `showComposerAvatar` to leave the avatar out.
  `composerPlaceholder` sets the hint text of the new-thread box.
- Comments panel: `showFilters`, `showSearch` and `showFormatting` switch off the filter tabs, the search box and the formatting buttons of every comment box.
- Gantt paging and wrapping: `pageSize` adds a pager that keeps sub-tasks with their parent, `totalRows` with `page` handles server paging, `wrapText` lets task names take two lines and `rowHeight` sets the row height. Angular rows are now 40px by default, matching the stylesheet.

  The pager lists the page size in use even when it is not one of the preset sizes, and the Angular Gantt no longer stretches a grid layout.

  <!-- component gantt: Paging and wrapped names -->

- Gantt unscheduled tasks: a task marked `unscheduled`, or a record with neither `start` nor `startDate`, keeps its row but has no bar or dates and stays out of the timeline. Before, it was drawn as a one-day task at the start.

  <!-- component gantt: Unscheduled tasks -->

- Grid empty state: with no data the grid now shows only an icon and text, without headers, search or toolbar. Set `emptyState.showHeader` and `emptyState.showToolbar` to keep them, or replace the message with `renderEmpty` (React) or a `d7GridEmpty` template (Angular). A search or filter that matches nothing keeps the headers and search.

  <!-- component grid: Empty state -->

- Grid toolbar: put your own controls at the start of it with the `toolbar` prop (React) or a `d7GridToolbar` template (Angular).

  <!-- component grid: Your own toolbar controls -->

- Kanban: a custom column header through `columnHeaderTemplate` (Angular) or `renderColumnHeader` (React).
- Kanban card labels take an icon (with or without text) and their own text and background colours.
- Kanban: `showPriorityStripe` and `showPriorityLabel` switches, and `priorityOptions` for the name, colour and icon of each priority.
- Menus: any icon can be used (icon-font classes, or a template of your own in Angular; React already takes any node). Items take `color` and `iconClass` (a colour alone draws a dot) and can be drawn by an item template; popup width and open/close can be set and followed; the trigger arrow can be removed (`chevron={false}`). The Angular dropdown button also takes `iconClass` and `triggerTemplate`.
- Dropdown options built with `labelField` / `valueField` keep their record in `data`, so item templates can show more than the label.
- More parts can be switched off: date picker `showCalendarButton`, `showTodayButton`, `showFooterClear`; dropdown list and multi-select `chevron`; pager `showFirstLast`, `showSummary`; grid `pagerOptions`; text box `expandable` (a round icon that widens into the box) and `showSearchIcon` (off by default), or any other icon through an element marked `d7Prefix` in Angular and `prefix` in React; comments panel `showTitle`, `showUnread`, `showHint`, `showReactions`.
- Split button: `fullWidth`, `popupWidth`, custom menu items (`itemTemplate` / `renderItem`) and, in Angular, a custom main label (`labelTemplate`).
- Splitter: `resizable`, `collapsible`, controlled `collapsed`, and your own collapse icons.

  <!-- component splitter: Collapse and resize -->

- Splitter: a `fill` option and the `d7-fill` and `d7-fill__scroll` classes, so a split view of any content length scrolls in one place without page styles.

#### Patch changes

- `openColumnChooser()` now works when the grid shows no chooser button of its own, and a splitter pane at 0 closes fully.

  <!-- component grid: Column chooser from your own button -->

- Chart and map labels that would be cut off at the sides on narrow screens are moved back inside the drawing (`keepChartLabelsInside` in core).

  <!-- component none -->

- Comments: new `canReply` and `canMute` permissions, `filters` and `showSort` on the panel, and a `label` on page anchors. Line breaks in a comment are now shown.
- Date fields understand month names: `MMM` and `MMMM` in `displayFormat` (also written `dd` and `yyyy`), when showing and when typing.
- Diagram: the export menu items that save a file now say "Download".

  <!-- component diagram: Download labels -->

- Diagram: a run of arrow-key moves is one undo step, and a shape stays selected after its text is saved.

  <!-- component diagram: Diagram undo and selection -->

- Document editor toolbar: pressing a format again now removes it, headings, lists and quotes cover the whole paragraph, and undo reverses formatting (inline code toggles but is not part of undo).
- Document editor: the mention and slash-command lists now open next to the cursor, including inside dialogs. A new `mentionFormat` saves and reads mentions as your own text. Their rows are now plain full-width rows.
- Fields show the enclosing `Form`'s error for their `name`: on React, `TextBox`, `TextArea`, `NumericTextBox`, `MaskedTextBox` and `FieldWrapper` (new `name` prop), as Angular already did; on Angular, `NumericTextBox` now does too. A field's own `error` still wins.

  <!-- component none -->

- `Gantt` edits end and progress in the grid, keeps the working days when a start date changes, and its task dialog shows the same End date as the grid.
- Kanban: columns and the board scroll while a card is dragged to an edge; a drop marker shows the position, also in another column; long virtualized columns no longer show a blank area on tall screens; a page's heading style no longer changes the casing of card titles.
- Dropdown and date popups open above a dialog that is layered higher than the stylesheet expects.

  Angular grid: arrows inside an open cell list no longer move the grid; focus returns to the cell when an editor closes; Escape clears a range selection without closing a surrounding dialog; arrows move between the column headers and the rows.

  <!-- component grid: Popups and keyboard in dialogs -->

- The tab close cross carries a name, so checkers that list hidden buttons no longer report it as unnamed.

  <!-- component none -->

### `@design7/themes` 0.17.0

#### Minor changes

- Every chart with points can be read from the keyboard: one Tab stop, arrow keys move between points and series, Home and End jump, Escape closes. A ring and the value tip follow, and screen readers hear the same text.

  <!-- component none -->

- Chat: dictate a message and have replies read aloud, both off until the app turns them on; common maths written as `$$ … $$` is drawn. The browser does the listening, and some browsers send the audio to their own online service.

  <!-- component none -->

- Comments: a `compact` comment box (avatar, text and send button in one row) through `composerVariant`, with `showComposerAvatar` to leave the avatar out.
  `composerPlaceholder` sets the hint text of the new-thread box.
- Kanban card labels take an icon (with or without text) and their own text and background colours.
- Kanban: `showPriorityStripe` and `showPriorityLabel` switches, and `priorityOptions` for the name, colour and icon of each priority.
- Splitter: `resizable`, `collapsible`, controlled `collapsed`, and your own collapse icons.

  <!-- component splitter: Collapse and resize -->

#### Patch changes

- `openColumnChooser()` now works when the grid shows no chooser button of its own, and a splitter pane at 0 closes fully.

  <!-- component grid: Column chooser from your own button -->

- Auto-growing textareas measure again when shown or when their width changes, and take `maxRows`. The comment box now grows with the text up to eight lines; its drag handle is gone.
- Comments: new `canReply` and `canMute` permissions, `filters` and `showSort` on the panel, and a `label` on page anchors. Line breaks in a comment are now shown.
- Document editor: the mention and slash-command lists now open next to the cursor, including inside dialogs. A new `mentionFormat` saves and reads mentions as your own text. Their rows are now plain full-width rows.
- Splitter and Gantt dividers show a dotted grip.
- The date field opened in a `d7-gantt` grid cell shows the whole date.
- Gantt paging and wrapping: `pageSize` adds a pager that keeps sub-tasks with their parent, `totalRows` with `page` handles server paging, `wrapText` lets task names take two lines and `rowHeight` sets the row height. Angular rows are now 40px by default, matching the stylesheet.

  The pager lists the page size in use even when it is not one of the preset sizes, and the Angular Gantt no longer stretches a grid layout.

  <!-- component gantt: Paging and wrapped names -->

- Grid empty state: with no data the grid now shows only an icon and text, without headers, search or toolbar. Set `emptyState.showHeader` and `emptyState.showToolbar` to keep them, or replace the message with `renderEmpty` (React) or a `d7GridEmpty` template (Angular). A search or filter that matches nothing keeps the headers and search.

  <!-- component grid: Empty state -->

- Grid select options can carry an icon class, a class name, and text and background colours (Angular). A column with `expandOnFocus` shows the whole text of a focused cell without moving the rows. `fillCell` colours the whole cell with the choice.

  <!-- component grid: Option cells -->

- Grid toolbar: put your own controls at the start of it with the `toolbar` prop (React) or a `d7GridToolbar` template (Angular).

  <!-- component grid: Your own toolbar controls -->

- Icon-only buttons are as tall as text buttons of the same size, so their borders line up in a button group or toolbar.
- Kanban: columns and the board scroll while a card is dragged to an edge; a drop marker shows the position, also in another column; long virtualized columns no longer show a blank area on tall screens; a page's heading style no longer changes the casing of card titles.
- Kanban: a column's scrollbar sits at the edge of the column.
- Menus: any icon can be used (icon-font classes, or a template of your own in Angular; React already takes any node). Items take `color` and `iconClass` (a colour alone draws a dot) and can be drawn by an item template; popup width and open/close can be set and followed; the trigger arrow can be removed (`chevron={false}`). The Angular dropdown button also takes `iconClass` and `triggerTemplate`.
- Splitter: a `fill` option and the `d7-fill` and `d7-fill__scroll` classes, so a split view of any content length scrolls in one place without page styles.
- The splitter divider shows a grip, so it reads as something to drag.

## `0.17.0` — 2026-12-31

Published versions: `@design7/angular` 0.14.0, `@design7/core` 0.16.1, `@design7/excel-export` 0.4.12, `@design7/react` 0.17.0, `@design7/react-native` 0.9.2, `@design7/themes` 0.16.0, `@design7/tokens` 0.7.0.
Unchanged since 0.16.0: `@design7/excel-export`, `@design7/tokens`.

### `@design7/angular` 0.14.0

#### Minor changes

- Admin screens: `Avatar` can open its picture large with a Download link (`preview`); `StatCard` can be pressed to filter a list (`onPress`/`pressed`, Angular `pressed`/`pressedChange`) and can colour its hint (`hintTone`); `AdminPage` gains `fill` and `meta`; `EmptyState` gains `fill`; `AdminLayout` gains `density="compact"`. A grid column shows its sort arrow only when sorted, hovered or focused, on the same line as the heading.

  <!-- component avatar: Large picture preview -->
  <!-- component emptystate: Fill the space -->
  <!-- component adminlayout: Admin screen options -->

#### Patch changes

- Closing a tab, removing a chip, deleting a comment and undoing changes are now announced to screen readers. `announce(message)` in core says a message of your own.

  <!-- component none -->

- A value is printed inside a bar only when the whole of it fits; narrow bars no longer show clipped numbers.

  <!-- component none -->

- A chart with no title is named by its type and its series, so charts on one page can be told apart.

  <!-- component none -->

- Chart legend buttons report "pressed" for a series that is shown, and are at least 24 pixels high. Radar charts show values on hover.

  <!-- component chart: Legend state and radar values -->

- A filled one-time code can be typed over. A long row of select buttons stays inside its container in Angular. Angular AutoComplete takes `popupWidth`, and grid lookup cells show a list wide enough to read.

  <!-- component none -->

- A submitted form moves focus to the first field marked invalid.

  <!-- component none -->

- Security: a link in chat text or a source that hid a tab or line break inside `javascript:` is now refused. CSV exports keep a cell that starts like a formula as text, so a spreadsheet does not run it.

  <!-- component none -->

- Treemap labels are shortened with an ellipsis, or left out, instead of running past a small tile.

  <!-- component none -->

### `@design7/core` 0.16.1

#### Patch changes

- Closing a tab, removing a chip, deleting a comment and undoing changes are now announced to screen readers. `announce(message)` in core says a message of your own.

  <!-- component none -->

- A chart with no title is named by its type and its series, so charts on one page can be told apart.

  <!-- component none -->

- A saved grid view (`serializeState`) carries `version: 1`. Views saved without it still load as they did.

  <!-- component none -->

- Security: a link in chat text or a source that hid a tab or line break inside `javascript:` is now refused. CSV exports keep a cell that starts like a formula as text, so a spreadsheet does not run it.

  <!-- component none -->

- Treemap labels are shortened with an ellipsis, or left out, instead of running past a small tile.

  <!-- component none -->

### `@design7/react` 0.17.0

#### Minor changes

- Admin screens: `Avatar` can open its picture large with a Download link (`preview`); `StatCard` can be pressed to filter a list (`onPress`/`pressed`, Angular `pressed`/`pressedChange`) and can colour its hint (`hintTone`); `AdminPage` gains `fill` and `meta`; `EmptyState` gains `fill`; `AdminLayout` gains `density="compact"`. A grid column shows its sort arrow only when sorted, hovered or focused, on the same line as the heading.

  <!-- component avatar: Large picture preview -->
  <!-- component emptystate: Fill the space -->
  <!-- component adminlayout: Admin screen options -->

#### Patch changes

- Closing a tab, removing a chip, deleting a comment and undoing changes are now announced to screen readers. `announce(message)` in core says a message of your own.

  <!-- component none -->

- The documentation lists the props, inputs and outputs of every exported component.

  <!-- component none -->

- A value is printed inside a bar only when the whole of it fits; narrow bars no longer show clipped numbers.

  <!-- component none -->

- A chart with no title is named by its type and its series, so charts on one page can be told apart.

  <!-- component none -->

- Chart legend buttons report "pressed" for a series that is shown, and are at least 24 pixels high. Radar charts show values on hover.

  <!-- component chart: Legend state and radar values -->

- Closing a dialog puts focus back where it was, also when a field in the dialog had focused itself. This covers the grid's edit-row dialog.

  <!-- component dialog: Focus returns after closing -->

- A filled one-time code can be typed over. A long row of select buttons stays inside its container in Angular. Angular AutoComplete takes `popupWidth`, and grid lookup cells show a list wide enough to read.

  <!-- component none -->

- A submitted form moves focus to the first field marked invalid.

  <!-- component none -->

- Security: a link in chat text or a source that hid a tab or line break inside `javascript:` is now refused. CSV exports keep a cell that starts like a formula as text, so a spreadsheet does not run it.

  <!-- component none -->

- Treemap labels are shortened with an ellipsis, or left out, instead of running past a small tile.

  <!-- component none -->

### `@design7/react-native` 0.9.2

#### Patch changes

- A validation message in a narrow grid cell wraps instead of being cut off, and the saved mark has more room. React Native charts drop the picked value when the chart type changes, and round the prices in the volume profile label.

  <!-- component none -->

- On the web, a Select tells assistive technology that its list opens as a dialog.

  <!-- component none -->

### `@design7/themes` 0.16.0

#### Minor changes

- Admin screens: `Avatar` can open its picture large with a Download link (`preview`); `StatCard` can be pressed to filter a list (`onPress`/`pressed`, Angular `pressed`/`pressedChange`) and can colour its hint (`hintTone`); `AdminPage` gains `fill` and `meta`; `EmptyState` gains `fill`; `AdminLayout` gains `density="compact"`. A grid column shows its sort arrow only when sorted, hovered or focused, on the same line as the heading.

  <!-- component avatar: Large picture preview -->
  <!-- component emptystate: Fill the space -->
  <!-- component adminlayout: Admin screen options -->

#### Patch changes

- Chart legend buttons report "pressed" for a series that is shown, and are at least 24 pixels high. Radar charts show values on hover.

  <!-- component chart: Legend state and radar values -->

- A validation message in a narrow grid cell wraps instead of being cut off, and the saved mark has more room. React Native charts drop the picked value when the chart type changes, and round the prices in the volume profile label.

  <!-- component none -->

- A filled one-time code can be typed over. A long row of select buttons stays inside its container in Angular. Angular AutoComplete takes `popupWidth`, and grid lookup cells show a list wide enough to read.

  <!-- component none -->

## `0.16.0` — 2026-12-30

Published versions: `@design7/angular` 0.13.0, `@design7/core` 0.16.0, `@design7/excel-export` 0.4.12, `@design7/react` 0.16.0, `@design7/react-native` 0.9.1, `@design7/themes` 0.15.0, `@design7/tokens` 0.7.0.
Unchanged since 0.15.0: `@design7/tokens`.

### `@design7/angular` 0.13.0

#### Minor changes

- Gantt `beforeEdit` and `beforeSave`: stop an edit before it starts, or drop a change before it is reported.

  <!-- component gantt: Check a change before it is made -->

- A Gantt column can be kept at a fixed width with `resizable: false`.

  <!-- component gantt: Fixed-width columns -->

- Save many rows together: `saveMode="batch"` holds sheet changes, shows them tinted, and sends them when the user presses Save all. Refused cells stay marked.

  <!-- component grid: Save many rows together -->

- Import rows from a CSV file: `GridImport` (`d7-grid-import`) takes the user from choosing the file through matching columns to checking rows, and offers the refused rows as a file to correct.

  <!-- component grid: Import rows from a file -->

- Keyboard entry for sheet grids: with `enterKey="next"`, Tab and Enter save and open the next editable cell, Up and Down change row, the last cell can add a row, and Escape leaves.

  <!-- component grid: Keyboard entry -->

- Lookup cells: a column with `editorType: 'lookup'` searches as you type, stores the picked result and can fill other cells of the row.

  <!-- component grid: Lookup cells -->

- Marks in the image editor can be resized by their handles or with the arrow keys, and the crop takes a custom ratio. Right-angled diagram connectors go around shapes they would otherwise cross.

  <!-- component imageeditor: Resizing marks and custom crop ratios -->
  <!-- component diagram: Connectors go around shapes -->

- `mask` on the date-time and date range pickers: the value can be typed, with separators added as the digits go in.

  <!-- component datetimepicker: Typed date and time -->
  <!-- component daterangepicker: Typed date range -->

- `openOnFocus` on the date-time and date range pickers opens the panel when focus reaches the field.

  <!-- component datetimepicker: Open on focus -->
  <!-- component daterangepicker: Open on focus -->

#### Patch changes

- Fixes found while building business screens:

  - Angular: a button with `href` shows its label; grid phone cards give cell templates the row; the date picker keeps `displayFormat` while focused; the OTP input no longer loses digits typed quickly.
  - `Stack` and `LayoutGrid` accept `gap="xs" | "sm" | "md" | "lg" | "xl"`.
  - AutoComplete remembers an Enter pressed before the results arrive and picks the first one.
  - Header search moves through results with the arrow keys, and `filterSuggestions={false}` shows server results as given.
  - Menu badges take `badgeVariant`.
  - File upload without an uploader no longer shows a picked file as queued.
  - Themes: one clear button in search boxes, no gap under empty tab panels, a smaller notification count, scrolling for long select button rows, and the whole phone card opens its row.

  <!-- component button: link buttons show their label -->
  <!-- component grid: phone cards open from anywhere; cell templates get the row -->
  <!-- component datepicker: keeps the display format while focused -->
  <!-- component otpinput: keeps digits typed quickly -->
  <!-- component stack: named gap sizes -->
  <!-- component layoutgrid: named gap sizes -->
  <!-- component autocomplete: keeps an early Enter -->
  <!-- component adminlayout: arrow keys in search; menu badge colours -->
  <!-- component fileupload: pick-only files are not shown as queued -->
  <!-- component textbox: one clear button in search boxes -->
  <!-- component tabs: no gap under empty panels -->
  <!-- component selectbutton: long rows scroll -->

- The first drag on the Gantt Task column no longer jumps ahead of the pointer.

  <!-- component gantt: Task column resize -->

- The diagram editor announces deleting, undoing, redoing and arrow-key moves to screen readers.

  <!-- component diagram: Screen-reader announcements for edits -->

- Editing a row in a dialog keeps the form open and says what is wrong when a number cannot be read, and links each message to its field. An Angular tree grid lets you collapse every row that was open by default.

  <!-- component grid: Editing errors in the row dialog -->
  <!-- component treegrid: Collapsing default-open rows in Angular -->

### `@design7/core` 0.16.0

#### Minor changes

- 54 new icons for menus and screens of trade, pharma and consumer goods software: home, receipt, truck, rupee, store, users, cart, factory, pill, box, bank, settings, mapPin, logOut, printer, barcode, qrCode, phone, upload, warehouse, user, lock and more.

  <!-- component none -->

- Gantt `beforeEdit` and `beforeSave`: stop an edit before it starts, or drop a change before it is reported.

  <!-- component gantt: Check a change before it is made -->

- Save many rows together: `saveMode="batch"` holds sheet changes, shows them tinted, and sends them when the user presses Save all. Refused cells stay marked.

  <!-- component grid: Save many rows together -->

- Import rows from a CSV file: `GridImport` (`d7-grid-import`) takes the user from choosing the file through matching columns to checking rows, and offers the refused rows as a file to correct.

  <!-- component grid: Import rows from a file -->

- Keyboard entry for sheet grids: with `enterKey="next"`, Tab and Enter save and open the next editable cell, Up and Down change row, the last cell can add a row, and Escape leaves.

  <!-- component grid: Keyboard entry -->

- Lookup cells: a column with `editorType: 'lookup'` searches as you type, stores the picked result and can fill other cells of the row.

  <!-- component grid: Lookup cells -->

- Marks in the image editor can be resized by their handles or with the arrow keys, and the crop takes a custom ratio. Right-angled diagram connectors go around shapes they would otherwise cross.

  <!-- component imageeditor: Resizing marks and custom crop ratios -->
  <!-- component diagram: Connectors go around shapes -->

- `mask` on the date-time and date range pickers: the value can be typed, with separators added as the digits go in.

  <!-- component datetimepicker: Typed date and time -->
  <!-- component daterangepicker: Typed date range -->

#### Patch changes

- Fixes found while building business screens:

  - Angular: a button with `href` shows its label; grid phone cards give cell templates the row; the date picker keeps `displayFormat` while focused; the OTP input no longer loses digits typed quickly.
  - `Stack` and `LayoutGrid` accept `gap="xs" | "sm" | "md" | "lg" | "xl"`.
  - AutoComplete remembers an Enter pressed before the results arrive and picks the first one.
  - Header search moves through results with the arrow keys, and `filterSuggestions={false}` shows server results as given.
  - Menu badges take `badgeVariant`.
  - File upload without an uploader no longer shows a picked file as queued.
  - Themes: one clear button in search boxes, no gap under empty tab panels, a smaller notification count, scrolling for long select button rows, and the whole phone card opens its row.

  <!-- component button: link buttons show their label -->
  <!-- component grid: phone cards open from anywhere; cell templates get the row -->
  <!-- component datepicker: keeps the display format while focused -->
  <!-- component otpinput: keeps digits typed quickly -->
  <!-- component stack: named gap sizes -->
  <!-- component layoutgrid: named gap sizes -->
  <!-- component autocomplete: keeps an early Enter -->
  <!-- component adminlayout: arrow keys in search; menu badge colours -->
  <!-- component fileupload: pick-only files are not shown as queued -->
  <!-- component textbox: one clear button in search boxes -->
  <!-- component tabs: no gap under empty panels -->
  <!-- component selectbutton: long rows scroll -->

- The diagram editor announces deleting, undoing, redoing and arrow-key moves to screen readers.

  <!-- component diagram: Screen-reader announcements for edits -->

### `@design7/react` 0.16.0

#### Minor changes

- Gantt `beforeEdit` and `beforeSave`: stop an edit before it starts, or drop a change before it is reported.

  <!-- component gantt: Check a change before it is made -->

- A Gantt column can be kept at a fixed width with `resizable: false`.

  <!-- component gantt: Fixed-width columns -->

- Save many rows together: `saveMode="batch"` holds sheet changes, shows them tinted, and sends them when the user presses Save all. Refused cells stay marked.

  <!-- component grid: Save many rows together -->

- Import rows from a CSV file: `GridImport` (`d7-grid-import`) takes the user from choosing the file through matching columns to checking rows, and offers the refused rows as a file to correct.

  <!-- component grid: Import rows from a file -->

- Keyboard entry for sheet grids: with `enterKey="next"`, Tab and Enter save and open the next editable cell, Up and Down change row, the last cell can add a row, and Escape leaves.

  <!-- component grid: Keyboard entry -->

- Lookup cells: a column with `editorType: 'lookup'` searches as you type, stores the picked result and can fill other cells of the row.

  <!-- component grid: Lookup cells -->

- Marks in the image editor can be resized by their handles or with the arrow keys, and the crop takes a custom ratio. Right-angled diagram connectors go around shapes they would otherwise cross.

  <!-- component imageeditor: Resizing marks and custom crop ratios -->
  <!-- component diagram: Connectors go around shapes -->

- `mask` on the date-time and date range pickers: the value can be typed, with separators added as the digits go in.

  <!-- component datetimepicker: Typed date and time -->
  <!-- component daterangepicker: Typed date range -->

- `openOnFocus` on the date-time and date range pickers opens the panel when focus reaches the field.

  <!-- component datetimepicker: Open on focus -->
  <!-- component daterangepicker: Open on focus -->

#### Patch changes

- The column menu's `onOpen` is described in the Grid's API reference.

  <!-- component none -->

- Fixes found while building business screens:

  - Angular: a button with `href` shows its label; grid phone cards give cell templates the row; the date picker keeps `displayFormat` while focused; the OTP input no longer loses digits typed quickly.
  - `Stack` and `LayoutGrid` accept `gap="xs" | "sm" | "md" | "lg" | "xl"`.
  - AutoComplete remembers an Enter pressed before the results arrive and picks the first one.
  - Header search moves through results with the arrow keys, and `filterSuggestions={false}` shows server results as given.
  - Menu badges take `badgeVariant`.
  - File upload without an uploader no longer shows a picked file as queued.
  - Themes: one clear button in search boxes, no gap under empty tab panels, a smaller notification count, scrolling for long select button rows, and the whole phone card opens its row.

  <!-- component button: link buttons show their label -->
  <!-- component grid: phone cards open from anywhere; cell templates get the row -->
  <!-- component datepicker: keeps the display format while focused -->
  <!-- component otpinput: keeps digits typed quickly -->
  <!-- component stack: named gap sizes -->
  <!-- component layoutgrid: named gap sizes -->
  <!-- component autocomplete: keeps an early Enter -->
  <!-- component adminlayout: arrow keys in search; menu badge colours -->
  <!-- component fileupload: pick-only files are not shown as queued -->
  <!-- component textbox: one clear button in search boxes -->
  <!-- component tabs: no gap under empty panels -->
  <!-- component selectbutton: long rows scroll -->

- The first drag on the Gantt Task column no longer jumps ahead of the pointer.

  <!-- component gantt: Task column resize -->

- The diagram editor announces deleting, undoing, redoing and arrow-key moves to screen readers.

  <!-- component diagram: Screen-reader announcements for edits -->

- Editing a row in a dialog keeps the form open and says what is wrong when a number cannot be read, and links each message to its field. An Angular tree grid lets you collapse every row that was open by default.

  <!-- component grid: Editing errors in the row dialog -->
  <!-- component treegrid: Collapsing default-open rows in Angular -->

### `@design7/themes` 0.15.0

#### Minor changes

- Save many rows together: `saveMode="batch"` holds sheet changes, shows them tinted, and sends them when the user presses Save all. Refused cells stay marked.

  <!-- component grid: Save many rows together -->

- Import rows from a CSV file: `GridImport` (`d7-grid-import`) takes the user from choosing the file through matching columns to checking rows, and offers the refused rows as a file to correct.

  <!-- component grid: Import rows from a file -->

- Lookup cells: a column with `editorType: 'lookup'` searches as you type, stores the picked result and can fill other cells of the row.

  <!-- component grid: Lookup cells -->

#### Patch changes

- Fixes found while building business screens:

  - Angular: a button with `href` shows its label; grid phone cards give cell templates the row; the date picker keeps `displayFormat` while focused; the OTP input no longer loses digits typed quickly.
  - `Stack` and `LayoutGrid` accept `gap="xs" | "sm" | "md" | "lg" | "xl"`.
  - AutoComplete remembers an Enter pressed before the results arrive and picks the first one.
  - Header search moves through results with the arrow keys, and `filterSuggestions={false}` shows server results as given.
  - Menu badges take `badgeVariant`.
  - File upload without an uploader no longer shows a picked file as queued.
  - Themes: one clear button in search boxes, no gap under empty tab panels, a smaller notification count, scrolling for long select button rows, and the whole phone card opens its row.

  <!-- component button: link buttons show their label -->
  <!-- component grid: phone cards open from anywhere; cell templates get the row -->
  <!-- component datepicker: keeps the display format while focused -->
  <!-- component otpinput: keeps digits typed quickly -->
  <!-- component stack: named gap sizes -->
  <!-- component layoutgrid: named gap sizes -->
  <!-- component autocomplete: keeps an early Enter -->
  <!-- component adminlayout: arrow keys in search; menu badge colours -->
  <!-- component fileupload: pick-only files are not shown as queued -->
  <!-- component textbox: one clear button in search boxes -->
  <!-- component tabs: no gap under empty panels -->
  <!-- component selectbutton: long rows scroll -->

- Marks in the image editor can be resized by their handles or with the arrow keys, and the crop takes a custom ratio. Right-angled diagram connectors go around shapes they would otherwise cross.

  <!-- component imageeditor: Resizing marks and custom crop ratios -->
  <!-- component diagram: Connectors go around shapes -->

- Grid group and detail toggles and chip buttons, including the image editor's crop choices, are at least 24 px tall and wide.

  <!-- component none -->

- Small controls have a clickable area of at least 24 by 24 pixels with a mouse as well as on touch screens. Tapping a value on a phone card opens its editor again.

  <!-- component none -->

## `0.15.0` — 2026-12-29

Published versions: `@design7/angular` 0.12.0, `@design7/core` 0.15.0, `@design7/excel-export` 0.4.11, `@design7/react` 0.15.0, `@design7/react-native` 0.9.0, `@design7/themes` 0.14.0, `@design7/tokens` 0.7.0.
Unchanged since 0.14.0: `@design7/tokens`.

### `@design7/angular` 0.12.0

#### Minor changes

- feat: works on Angular 17.3 and later (was 19).

  <!-- component none -->

- <!-- component barcode: new Code 128, EAN-13 and QR component -->
  <!-- component printlayout: new print pages, receipts and labels -->
  Barcode: Code 128, EAN-13 and QR codes as SVG, with a clear message for a value that cannot be encoded. Print layout: A4, A5, 80 mm roll and label sheets with repeating table headings, carried forward totals, page numbers, and printing or saving as PDF from the browser.
- feat: kanban takes a card template and shows a loading state; scheduler takes event templates and reports its visible range; stepper can require steps in order and put labels underneath; progress can be a ring.

  <!-- component kanban: card template and loading state -->
  <!-- component scheduler: event templates and visible range -->
  <!-- component stepper: linear steps and label position -->
  <!-- component progressbar: ring shape -->

- feat: text cells can be formatted (`formattedField`), with a formatting bar on the selected text; the plain value stays what sorting, paste, fill and CSV use.

  <!-- component grid: formatting bar in text cells -->

- feat: charts take a legend position, horizontal bars, your own tooltip, data label and category formatters, a point colour hook and axis label styles.

  <!-- component chart: legend position, horizontal bars, formatters and axis style -->

- Chat workspace parts: sidebar rows can have their own menu (rename, pin, delete), a Changed files card with Undo and Review, and the side panel shows several documents as tabs with a Changes view. New file icon.
- feat: `focus()`, `open()` and `close()` on selects, tree select and date and time pickers, and `focus()` on text fields (`apiRef` in React, methods on the component in Angular).

  <!-- component dropdownlist: focus, open and close methods -->
  <!-- component datepicker: focus, open and close methods -->

- feat: selects take a popup width and height and an empty-list template; dropdown list can filter and combo box can complete typed text; selection and removal can be refused; tree select takes a node template and flat records through `treeFromFlat`; date and time pickers can open on focus and keep rejected text; file upload has `clear()`; document editor and tree grid have methods.

  <!-- component dropdownlist: filtering, popup size and refusing a choice -->
  <!-- component combobox: completes typed text -->
  <!-- component datepicker: open on focus and a strict mode setting -->
  <!-- component treegrid: expand and collapse from code -->
  <!-- component fileupload: clear() -->

- feat: new Diagram component for flowcharts and org charts: shapes, connectors with labels, tidy layout, move, resize, copy, undo, pan, zoom, minimap, list view, keyboard editing, a phone layout, and SVG, PNG, JSON and print output.

  <!-- component diagram: new flowchart and org chart editor -->

- feat: `editMode="dialog"` edits a whole row in a dialog, full screen on a phone. Save checks every editable column; `editForm` supplies your own form.

  <!-- component grid: dialog editing -->

- feat: dialogs take a width, height and position and can be moved and resized; tooltips take a trigger and an offset. In Angular, dialog headings and tooltip content can be templates.

  <!-- component dialog: Size, position, move and resize -->
  <!-- component tooltip: Trigger, offset and rich content -->

- feat: a table can be a block in the rich document editor. Pass your tables as `databases`, insert one from the slash or insert menu, move it with its block handle and edit it in place. Read-only documents show it as a grid. React Native shows the table's name.

  <!-- component richdocumenteditor: tables as blocks -->

- feat: document editor counts characters and takes a limit, runs commands and inserts HTML from code, reports actions, blur and key presses, and limits image size, type and width.

  <!-- component documenteditor: character limit, commands, events and image settings -->

- feat: Gantt reads your own records, needs no `start` or `duration` for dated tasks, sorts by a column, takes chosen timeline tiers, shows a loading state and saves to Excel with `excelExport(downloadXlsx)`.

  <!-- component gantt: own records, sorting, timeline tiers, loading and Excel export -->

- feat: grid saves to Excel with `excelExport(downloadXlsx)`, with a `fetchAll` hook for server data, and has `wrapText`, `gridLines` and a per-column `clip` setting.

  <!-- component grid: Excel export, text wrap and grid lines -->

- <!-- component imageeditor: new picture editor -->
  Image editor: crop with preset shapes, turn, flip and straighten, brightness, contrast and saturation, filters, drawing, text and shapes, undo and redo, compare, and save as PNG, JPEG or WebP. New icons: crop, rotate, droplet and text.
- feat: world map takes a centre and zoom level and reports marker hover; dialog can be non-modal.

  <!-- component chart: map centre, zoom level and marker hover -->
  <!-- component dialog: non-modal mode -->

- feat: the PDF viewer takes page data (`documentData`) and adds thumbnails, outline, search, highlight, notes with replies, drawing, form fields, printing and a phone layout. It does not read PDF files itself.

  <!-- component pdfviewer: search, mark up and fill in from page data -->

- feat: rows shown as cards can be edited: tap a field and its picker or editor opens as a bottom sheet. `cardActions` puts controls on each card; the database view uses it for its row menu.

  <!-- component grid: editing on phone cards -->

- Tooltip: a `target` selector lets one tooltip serve many elements, showing each one's `data-tooltip` text.
- feat: a date cell in an editable sheet has a calendar beside the text box, opened by its button or Alt+Down; typing works as before.

  <!-- component grid: calendar in sheet date cells -->

- feat: pick-list cell editors — add a choice from a cell, searchable person picker, relation picker, link and email checks.

  <!-- component grid: person, relation, link and email cell editors -->
  <!-- component multiselect: create a new choice -->

- feat: table rows have a menu to open, insert, duplicate, move and delete; the column menu can filter; date range cells offer ready-made ranges.

  <!-- component grid: database row menu and date range presets in cells -->

- feat: tree grid has a search box, takes a flat list with parent ids, shows a loading state and exports its rows to CSV.

  <!-- component treegrid: search, flat records, loading and CSV export -->

#### Patch changes

- fix: the package README no longer calls the package alpha.

  <!-- component none -->

- fix: list, person, tag and range editors take focus when a cell opens; formatting a run keeps its text colour.

  <!-- component grid: cell editors take focus -->

- fix: database view table cells can be edited again in React; on phone cards the row title no longer contains other buttons (`plainCardTitle`). `DatabaseView` takes `cardsBelow`.

  <!-- component grid: database view cell editing and phone cards -->

- fix: the date picker keeps a date typed in `displayFormat`, no longer drops digits typed after a change, and its error message shows that format.

  <!-- component datepicker: Typed dates in your format -->

- fix: a date range keeps keyboard focus after a range is picked from its calendar.

  <!-- component daterangepicker: keeps focus after a choice -->

- fix: tree grid resize handles report a width with a minimum and a maximum.

  <!-- component treegrid: Resize handles -->

### `@design7/core` 0.15.0

#### Minor changes

- <!-- component barcode: new Code 128, EAN-13 and QR component -->
  <!-- component printlayout: new print pages, receipts and labels -->
  Barcode: Code 128, EAN-13 and QR codes as SVG, with a clear message for a value that cannot be encoded. Print layout: A4, A5, 80 mm roll and label sheets with repeating table headings, carried forward totals, page numbers, and printing or saving as PDF from the browser.
- feat: text cells can be formatted (`formattedField`), with a formatting bar on the selected text; the plain value stays what sorting, paste, fill and CSV use.

  <!-- component grid: formatting bar in text cells -->

- Chat workspace parts: sidebar rows can have their own menu (rename, pin, delete), a Changed files card with Undo and Review, and the side panel shows several documents as tabs with a Changes view. New file icon.
- feat: `focus()`, `open()` and `close()` on selects, tree select and date and time pickers, and `focus()` on text fields (`apiRef` in React, methods on the component in Angular).

  <!-- component dropdownlist: focus, open and close methods -->
  <!-- component datepicker: focus, open and close methods -->

- feat: selects take a popup width and height and an empty-list template; dropdown list can filter and combo box can complete typed text; selection and removal can be refused; tree select takes a node template and flat records through `treeFromFlat`; date and time pickers can open on focus and keep rejected text; file upload has `clear()`; document editor and tree grid have methods.

  <!-- component dropdownlist: filtering, popup size and refusing a choice -->
  <!-- component combobox: completes typed text -->
  <!-- component datepicker: open on focus and a strict mode setting -->
  <!-- component treegrid: expand and collapse from code -->
  <!-- component fileupload: clear() -->

- feat: new Diagram component for flowcharts and org charts: shapes, connectors with labels, tidy layout, move, resize, copy, undo, pan, zoom, minimap, list view, keyboard editing, a phone layout, and SVG, PNG, JSON and print output.

  <!-- component diagram: new flowchart and org chart editor -->

- feat: `editMode="dialog"` edits a whole row in a dialog, full screen on a phone. Save checks every editable column; `editForm` supplies your own form.

  <!-- component grid: dialog editing -->

- feat: a table can be a block in the rich document editor. Pass your tables as `databases`, insert one from the slash or insert menu, move it with its block handle and edit it in place. Read-only documents show it as a grid. React Native shows the table's name.

  <!-- component richdocumenteditor: tables as blocks -->

- feat: document editor counts characters and takes a limit, runs commands and inserts HTML from code, reports actions, blur and key presses, and limits image size, type and width.

  <!-- component documenteditor: character limit, commands, events and image settings -->

- feat: Gantt reads your own records, needs no `start` or `duration` for dated tasks, sorts by a column, takes chosen timeline tiers, shows a loading state and saves to Excel with `excelExport(downloadXlsx)`.

  <!-- component gantt: own records, sorting, timeline tiers, loading and Excel export -->

- feat: grid saves to Excel with `excelExport(downloadXlsx)`, with a `fetchAll` hook for server data, and has `wrapText`, `gridLines` and a per-column `clip` setting.

  <!-- component grid: Excel export, text wrap and grid lines -->

- <!-- component imageeditor: new picture editor -->
  Image editor: crop with preset shapes, turn, flip and straighten, brightness, contrast and saturation, filters, drawing, text and shapes, undo and redo, compare, and save as PNG, JPEG or WebP. New icons: crop, rotate, droplet and text.
- feat: the PDF viewer takes page data (`documentData`) and adds thumbnails, outline, search, highlight, notes with replies, drawing, form fields, printing and a phone layout. It does not read PDF files itself.

  <!-- component pdfviewer: search, mark up and fill in from page data -->

- feat: pick-list cell editors — add a choice from a cell, searchable person picker, relation picker, link and email checks.

  <!-- component grid: person, relation, link and email cell editors -->
  <!-- component multiselect: create a new choice -->

- feat: datasets add choices and duplicate rows; person and relation columns take a list from your app.
- feat: table rows have a menu to open, insert, duplicate, move and delete; the column menu can filter; date range cells offer ready-made ranges.

  <!-- component grid: database row menu and date range presets in cells -->

- feat: tree grid has a search box, takes a flat list with parent ids, shows a loading state and exports its rows to CSV.

  <!-- component treegrid: search, flat records, loading and CSV export -->

#### Patch changes

- fix: list, person, tag and range editors take focus when a cell opens; formatting a run keeps its text colour.

  <!-- component grid: cell editors take focus -->

- fix: database view table cells can be edited again in React; on phone cards the row title no longer contains other buttons (`plainCardTitle`). `DatabaseView` takes `cardsBelow`.

  <!-- component grid: database view cell editing and phone cards -->

- feat: rows shown as cards can be edited: tap a field and its picker or editor opens as a bottom sheet. `cardActions` puts controls on each card; the database view uses it for its row menu.

  <!-- component grid: editing on phone cards -->

### `@design7/react` 0.15.0

#### Minor changes

- <!-- component barcode: new Code 128, EAN-13 and QR component -->
  <!-- component printlayout: new print pages, receipts and labels -->
  Barcode: Code 128, EAN-13 and QR codes as SVG, with a clear message for a value that cannot be encoded. Print layout: A4, A5, 80 mm roll and label sheets with repeating table headings, carried forward totals, page numbers, and printing or saving as PDF from the browser.
- feat: kanban takes a card template and shows a loading state; scheduler takes event templates and reports its visible range; stepper can require steps in order and put labels underneath; progress can be a ring.

  <!-- component kanban: card template and loading state -->
  <!-- component scheduler: event templates and visible range -->
  <!-- component stepper: linear steps and label position -->
  <!-- component progressbar: ring shape -->

- feat: text cells can be formatted (`formattedField`), with a formatting bar on the selected text; the plain value stays what sorting, paste, fill and CSV use.

  <!-- component grid: formatting bar in text cells -->

- feat: charts take a legend position, horizontal bars, your own tooltip, data label and category formatters, a point colour hook and axis label styles.

  <!-- component chart: legend position, horizontal bars, formatters and axis style -->

- Chat workspace parts: sidebar rows can have their own menu (rename, pin, delete), a Changed files card with Undo and Review, and the side panel shows several documents as tabs with a Changes view. New file icon.
- feat: `focus()`, `open()` and `close()` on selects, tree select and date and time pickers, and `focus()` on text fields (`apiRef` in React, methods on the component in Angular).

  <!-- component dropdownlist: focus, open and close methods -->
  <!-- component datepicker: focus, open and close methods -->

- feat: selects take a popup width and height and an empty-list template; dropdown list can filter and combo box can complete typed text; selection and removal can be refused; tree select takes a node template and flat records through `treeFromFlat`; date and time pickers can open on focus and keep rejected text; file upload has `clear()`; document editor and tree grid have methods.

  <!-- component dropdownlist: filtering, popup size and refusing a choice -->
  <!-- component combobox: completes typed text -->
  <!-- component datepicker: open on focus and a strict mode setting -->
  <!-- component treegrid: expand and collapse from code -->
  <!-- component fileupload: clear() -->

- feat: new Diagram component for flowcharts and org charts: shapes, connectors with labels, tidy layout, move, resize, copy, undo, pan, zoom, minimap, list view, keyboard editing, a phone layout, and SVG, PNG, JSON and print output.

  <!-- component diagram: new flowchart and org chart editor -->

- feat: `editMode="dialog"` edits a whole row in a dialog, full screen on a phone. Save checks every editable column; `editForm` supplies your own form.

  <!-- component grid: dialog editing -->

- feat: dialogs take a width, height and position and can be moved and resized; tooltips take a trigger and an offset. In Angular, dialog headings and tooltip content can be templates.

  <!-- component dialog: Size, position, move and resize -->
  <!-- component tooltip: Trigger, offset and rich content -->

- feat: a table can be a block in the rich document editor. Pass your tables as `databases`, insert one from the slash or insert menu, move it with its block handle and edit it in place. Read-only documents show it as a grid. React Native shows the table's name.

  <!-- component richdocumenteditor: tables as blocks -->

- feat: document editor counts characters and takes a limit, runs commands and inserts HTML from code, reports actions, blur and key presses, and limits image size, type and width.

  <!-- component documenteditor: character limit, commands, events and image settings -->

- feat: Gantt reads your own records, needs no `start` or `duration` for dated tasks, sorts by a column, takes chosen timeline tiers, shows a loading state and saves to Excel with `excelExport(downloadXlsx)`.

  <!-- component gantt: own records, sorting, timeline tiers, loading and Excel export -->

- feat: grid saves to Excel with `excelExport(downloadXlsx)`, with a `fetchAll` hook for server data, and has `wrapText`, `gridLines` and a per-column `clip` setting.

  <!-- component grid: Excel export, text wrap and grid lines -->

- <!-- component imageeditor: new picture editor -->
  Image editor: crop with preset shapes, turn, flip and straighten, brightness, contrast and saturation, filters, drawing, text and shapes, undo and redo, compare, and save as PNG, JPEG or WebP. New icons: crop, rotate, droplet and text.
- feat: world map takes a centre and zoom level and reports marker hover; dialog can be non-modal.

  <!-- component chart: map centre, zoom level and marker hover -->
  <!-- component dialog: non-modal mode -->

- feat: the PDF viewer takes page data (`documentData`) and adds thumbnails, outline, search, highlight, notes with replies, drawing, form fields, printing and a phone layout. It does not read PDF files itself.

  <!-- component pdfviewer: search, mark up and fill in from page data -->

- feat: rows shown as cards can be edited: tap a field and its picker or editor opens as a bottom sheet. `cardActions` puts controls on each card; the database view uses it for its row menu.

  <!-- component grid: editing on phone cards -->

- Tooltip: a `target` selector lets one tooltip serve many elements, showing each one's `data-tooltip` text.
- feat: a date cell in an editable sheet has a calendar beside the text box, opened by its button or Alt+Down; typing works as before.

  <!-- component grid: calendar in sheet date cells -->

- feat: pick-list cell editors — add a choice from a cell, searchable person picker, relation picker, link and email checks.

  <!-- component grid: person, relation, link and email cell editors -->
  <!-- component multiselect: create a new choice -->

- feat: table rows have a menu to open, insert, duplicate, move and delete; the column menu can filter; date range cells offer ready-made ranges.

  <!-- component grid: database row menu and date range presets in cells -->

- feat: tree grid has a search box, takes a flat list with parent ids, shows a loading state and exports its rows to CSV.

  <!-- component treegrid: search, flat records, loading and CSV export -->

#### Patch changes

- fix: list, person, tag and range editors take focus when a cell opens; formatting a run keeps its text colour.

  <!-- component grid: cell editors take focus -->

- fix: database view table cells can be edited again in React; on phone cards the row title no longer contains other buttons (`plainCardTitle`). `DatabaseView` takes `cardsBelow`.

  <!-- component grid: database view cell editing and phone cards -->

- fix: the date picker keeps a date typed in `displayFormat`, no longer drops digits typed after a change, and its error message shows that format.

  <!-- component datepicker: Typed dates in your format -->

- fix: a date range keeps keyboard focus after a range is picked from its calendar.

  <!-- component daterangepicker: keeps focus after a choice -->

- fix: tree grid resize handles report a width with a minimum and a maximum.

  <!-- component treegrid: Resize handles -->

### `@design7/react-native` 0.9.0

#### Minor changes

- feat: a table can be a block in the rich document editor. Pass your tables as `databases`, insert one from the slash or insert menu, move it with its block handle and edit it in place. Read-only documents show it as a grid. React Native shows the table's name.

  <!-- component richdocumenteditor: tables as blocks -->

#### Patch changes

### `@design7/themes` 0.14.0

#### Minor changes

- <!-- component barcode: new Code 128, EAN-13 and QR component -->
  <!-- component printlayout: new print pages, receipts and labels -->
  Barcode: Code 128, EAN-13 and QR codes as SVG, with a clear message for a value that cannot be encoded. Print layout: A4, A5, 80 mm roll and label sheets with repeating table headings, carried forward totals, page numbers, and printing or saving as PDF from the browser.
- feat: kanban takes a card template and shows a loading state; scheduler takes event templates and reports its visible range; stepper can require steps in order and put labels underneath; progress can be a ring.

  <!-- component kanban: card template and loading state -->
  <!-- component scheduler: event templates and visible range -->
  <!-- component stepper: linear steps and label position -->
  <!-- component progressbar: ring shape -->

- feat: text cells can be formatted (`formattedField`), with a formatting bar on the selected text; the plain value stays what sorting, paste, fill and CSV use.

  <!-- component grid: formatting bar in text cells -->

- feat: charts take a legend position, horizontal bars, your own tooltip, data label and category formatters, a point colour hook and axis label styles.

  <!-- component chart: legend position, horizontal bars, formatters and axis style -->

- Chat workspace parts: sidebar rows can have their own menu (rename, pin, delete), a Changed files card with Undo and Review, and the side panel shows several documents as tabs with a Changes view. New file icon.
- feat: new Diagram component for flowcharts and org charts: shapes, connectors with labels, tidy layout, move, resize, copy, undo, pan, zoom, minimap, list view, keyboard editing, a phone layout, and SVG, PNG, JSON and print output.

  <!-- component diagram: new flowchart and org chart editor -->

- feat: `editMode="dialog"` edits a whole row in a dialog, full screen on a phone. Save checks every editable column; `editForm` supplies your own form.

  <!-- component grid: dialog editing -->

- feat: dialogs take a width, height and position and can be moved and resized; tooltips take a trigger and an offset. In Angular, dialog headings and tooltip content can be templates.

  <!-- component dialog: Size, position, move and resize -->
  <!-- component tooltip: Trigger, offset and rich content -->

- feat: a table can be a block in the rich document editor. Pass your tables as `databases`, insert one from the slash or insert menu, move it with its block handle and edit it in place. Read-only documents show it as a grid. React Native shows the table's name.

  <!-- component richdocumenteditor: tables as blocks -->

- feat: document editor counts characters and takes a limit, runs commands and inserts HTML from code, reports actions, blur and key presses, and limits image size, type and width.

  <!-- component documenteditor: character limit, commands, events and image settings -->

- feat: Gantt reads your own records, needs no `start` or `duration` for dated tasks, sorts by a column, takes chosen timeline tiers, shows a loading state and saves to Excel with `excelExport(downloadXlsx)`.

  <!-- component gantt: own records, sorting, timeline tiers, loading and Excel export -->

- feat: grid saves to Excel with `excelExport(downloadXlsx)`, with a `fetchAll` hook for server data, and has `wrapText`, `gridLines` and a per-column `clip` setting.

  <!-- component grid: Excel export, text wrap and grid lines -->

- <!-- component imageeditor: new picture editor -->
  Image editor: crop with preset shapes, turn, flip and straighten, brightness, contrast and saturation, filters, drawing, text and shapes, undo and redo, compare, and save as PNG, JPEG or WebP. New icons: crop, rotate, droplet and text.
- feat: world map takes a centre and zoom level and reports marker hover; dialog can be non-modal.

  <!-- component chart: map centre, zoom level and marker hover -->
  <!-- component dialog: non-modal mode -->

- feat: the PDF viewer takes page data (`documentData`) and adds thumbnails, outline, search, highlight, notes with replies, drawing, form fields, printing and a phone layout. It does not read PDF files itself.

  <!-- component pdfviewer: search, mark up and fill in from page data -->

- feat: rows shown as cards can be edited: tap a field and its picker or editor opens as a bottom sheet. `cardActions` puts controls on each card; the database view uses it for its row menu.

  <!-- component grid: editing on phone cards -->

- Tooltip: a `target` selector lets one tooltip serve many elements, showing each one's `data-tooltip` text.
- feat: a date cell in an editable sheet has a calendar beside the text box, opened by its button or Alt+Down; typing works as before.

  <!-- component grid: calendar in sheet date cells -->

- feat: pick-list cell editors — add a choice from a cell, searchable person picker, relation picker, link and email checks.

  <!-- component grid: person, relation, link and email cell editors -->
  <!-- component multiselect: create a new choice -->

- feat: table rows have a menu to open, insert, duplicate, move and delete; the column menu can filter; date range cells offer ready-made ranges.

  <!-- component grid: database row menu and date range presets in cells -->

- feat: tree grid has a search box, takes a flat list with parent ids, shows a loading state and exports its rows to CSV.

  <!-- component treegrid: search, flat records, loading and CSV export -->

#### Patch changes

- fix: the checkbox on a grid card is 24px.

  <!-- component grid: Card checkbox size -->

- fix: a card header's trailing content moves below a long title instead of overlapping it.

  <!-- component card: Long titles -->

- fix: database view table cells can be edited again in React; on phone cards the row title no longer contains other buttons (`plainCardTitle`). `DatabaseView` takes `cardsBelow`.

  <!-- component grid: database view cell editing and phone cards -->

- fix: a full screen dialog reaches the edges of the screen.

  <!-- component dialog: full screen reaches the edges -->

- fix: a wide mega menu panel stays inside the window.

  <!-- component megamenu: wide panels stay inside the window -->

## `0.14.0` — 2026-12-27

Published versions: `@design7/angular` 0.11.0, `@design7/core` 0.14.0, `@design7/excel-export` 0.4.10, `@design7/react` 0.14.0, `@design7/react-native` 0.8.0, `@design7/themes` 0.13.0, `@design7/tokens` 0.7.0.
Unchanged since 0.13.0: `@design7/tokens`.

### `@design7/angular` 0.11.0

#### Minor changes

- feat: charts take fixed value axis limits (`yAxisMin`, `yAxisMax`, `yAxisInterval`).

  <!-- component chart: Value axis limits -->

- feat: date picker input mask (`mask`): type digits and the separators of `displayFormat` are added.

  <!-- component datepicker: Input mask -->

- feat: date pickers and the calendar accept `Date` values, report changes as `Date`s (`onDateChange`, `dateChange`), and Angular forms can bind `Date`s with `valueType="date"`.

  <!-- component datepicker: Date values -->
  <!-- component daterangepicker: Date values -->
  <!-- component datetimepicker: Date values -->
  <!-- component calendar: Date values -->

- Multi-select "Select all" and "+N"; date range presets, event dots and Monday week start; Kanban Move menu; pivot field chooser; errors in the query builder and spreadsheet; command palette key hints; agenda status words; closer match to the designs in the optional modern look.

  <!-- component multiselect: Select all and "+N" -->
  <!-- component daterangepicker: Presets, event dots, Monday start -->
  <!-- component datepicker: Event dots, Monday start -->
  <!-- component kanban: Move menu -->
  <!-- component pivottable: Field chooser -->
  <!-- component querybuilder: Missing-value errors -->
  <!-- component spreadsheet: Error message -->
  <!-- component commandpalette: Key hints -->
  <!-- component scheduler: Status words -->
  <!-- component carousel: Slide position -->
  <!-- component fileupload: Drop state -->
  <!-- component codeblock: Copy icon -->

- feat: the document editor takes `toolbarItems` to choose its toolbar buttons.

  <!-- component documenteditor: Choose toolbar buttons -->

- feat: the Gantt chart takes your own columns, cell, taskbar, label and tooltip content and `taskbarClass`, and has methods to expand, collapse, scroll, clear the selection and export (`apiRef` in React, public methods in Angular).

  <!-- component gantt: Columns, templates and methods -->

- feat: the grid can cancel a sort, filter, page change, edit or save (`beforeSort`, `beforeFilter`, `beforePage`, `beforeEdit`, `beforeSave`), and column menus report opening (`onOpen`).

  <!-- component grid: Cancellable events -->

- feat: grid methods for paging, search, selection, columns and records (`apiRef` in React, public methods in Angular), with `onDataChange` / `dataChange`.

  <!-- component grid: Grid methods -->

- feat: the grid takes your own header and editor templates (`d7GridHeader`, `d7GridEdit`) and no longer ignores `headerTemplate` text.

  <!-- component grid: Header and edit templates -->

- feat: `@` mentions on a plain input, textarea or contenteditable element (`<Mention>`, `d7-mention`).

  <!-- component textarea: Mentions -->

- feat: the grid exports to PDF (`pdfExport`), and `buildPdfTable` writes a table as a PDF file with no other library.

  <!-- component grid: PDF export -->

- feat: dropdowns, combo boxes and multi-selects take values of any type, your own records (`labelField`, `valueField`) and `compareWith`.

  <!-- component dropdownlist: Any value type -->
  <!-- component combobox: Any value type -->
  <!-- component multiselect: Any value type -->

- feat: the Admin and Chat shells take a bottom bar that shows on a phone-width window.

  <!-- component appshell: Bottom bar -->

- feat: tree grid sorting (`sortable`, column `comparer`), column resizing (`resizable`) and paging by top-level row (`pageSize`).

  <!-- component treegrid: Sorting, column resizing and paging -->

- feat: tree select takes several values (`multiple`), checkboxes that cascade (`showCheckbox`), a search box (`searchable`, `filterType`) and nodes with their own `value`.

  <!-- component treeselect: Multiple, checkboxes and search -->
  <!-- component treeview: Checkboxes -->

#### Patch changes

- fix: closable tabs keep only tabs in the tab list and close with the Delete key; a vertical slider no longer puts an orientation on its track; icon-only select buttons in Angular have a name; empty grid column headers have hidden text.

  <!-- component tabs: Delete closes a tab -->
  <!-- component slider: Vertical accessibility -->
  <!-- component selectbutton: Icon-only names -->
  <!-- component grid: Header cell names -->

- fix: the grouping panel, query builder and chat message list are groups instead of page landmarks, the message list is named "Messages" by default, a grid with a name labels its pager with it, and document footnotes are notes.

  <!-- component grid: Landmarks -->
  <!-- component querybuilder: Landmarks -->
  <!-- component chat: Message list role -->

- fix: a Gantt dependency line to a task that starts early goes between the rows and enters from the left, so it no longer crosses a milestone and takes its taps.

  <!-- component gantt: Dependency lines -->

- fix: the chat empty title and conversation group names no longer add headings to the page outline, and on a phone-width screen the Gantt task columns leave room for the timeline.

  <!-- component chat: Page outline -->
  <!-- component gantt: Phone width -->

### `@design7/core` 0.14.0

#### Minor changes

- feat: charts take fixed value axis limits (`yAxisMin`, `yAxisMax`, `yAxisInterval`).

  <!-- component chart: Value axis limits -->

- feat: date picker input mask (`mask`): type digits and the separators of `displayFormat` are added.

  <!-- component datepicker: Input mask -->

- feat: date pickers and the calendar accept `Date` values, report changes as `Date`s (`onDateChange`, `dateChange`), and Angular forms can bind `Date`s with `valueType="date"`.

  <!-- component datepicker: Date values -->
  <!-- component daterangepicker: Date values -->
  <!-- component datetimepicker: Date values -->
  <!-- component calendar: Date values -->

- Multi-select "Select all" and "+N"; date range presets, event dots and Monday week start; Kanban Move menu; pivot field chooser; errors in the query builder and spreadsheet; command palette key hints; agenda status words; closer match to the designs in the optional modern look.

  <!-- component multiselect: Select all and "+N" -->
  <!-- component daterangepicker: Presets, event dots, Monday start -->
  <!-- component datepicker: Event dots, Monday start -->
  <!-- component kanban: Move menu -->
  <!-- component pivottable: Field chooser -->
  <!-- component querybuilder: Missing-value errors -->
  <!-- component spreadsheet: Error message -->
  <!-- component commandpalette: Key hints -->
  <!-- component scheduler: Status words -->
  <!-- component carousel: Slide position -->
  <!-- component fileupload: Drop state -->
  <!-- component codeblock: Copy icon -->

- feat: the grid can cancel a sort, filter, page change, edit or save (`beforeSort`, `beforeFilter`, `beforePage`, `beforeEdit`, `beforeSave`), and column menus report opening (`onOpen`).

  <!-- component grid: Cancellable events -->

- feat: grid methods for paging, search, selection, columns and records (`apiRef` in React, public methods in Angular), with `onDataChange` / `dataChange`.

  <!-- component grid: Grid methods -->

- feat: `@` mentions on a plain input, textarea or contenteditable element (`<Mention>`, `d7-mention`).

  <!-- component textarea: Mentions -->

- feat: the grid exports to PDF (`pdfExport`), and `buildPdfTable` writes a table as a PDF file with no other library.

  <!-- component grid: PDF export -->

- feat: dropdowns, combo boxes and multi-selects take values of any type, your own records (`labelField`, `valueField`) and `compareWith`.

  <!-- component dropdownlist: Any value type -->
  <!-- component combobox: Any value type -->
  <!-- component multiselect: Any value type -->

- feat: tree grid sorting (`sortable`, column `comparer`), column resizing (`resizable`) and paging by top-level row (`pageSize`).

  <!-- component treegrid: Sorting, column resizing and paging -->

- feat: tree select takes several values (`multiple`), checkboxes that cascade (`showCheckbox`), a search box (`searchable`, `filterType`) and nodes with their own `value`.

  <!-- component treeselect: Multiple, checkboxes and search -->
  <!-- component treeview: Checkboxes -->

#### Patch changes

- fix: icons are centred in the sheet close button and in icon-only Angular buttons, and database view columns are wide enough for their headings.

  <!-- component sheet: Close icon centred -->
  <!-- component grid: Database view headings fit -->

### `@design7/react` 0.14.0

#### Minor changes

- feat: charts take fixed value axis limits (`yAxisMin`, `yAxisMax`, `yAxisInterval`).

  <!-- component chart: Value axis limits -->

- feat: date picker input mask (`mask`): type digits and the separators of `displayFormat` are added.

  <!-- component datepicker: Input mask -->

- feat: date pickers and the calendar accept `Date` values, report changes as `Date`s (`onDateChange`, `dateChange`), and Angular forms can bind `Date`s with `valueType="date"`.

  <!-- component datepicker: Date values -->
  <!-- component daterangepicker: Date values -->
  <!-- component datetimepicker: Date values -->
  <!-- component calendar: Date values -->

- Multi-select "Select all" and "+N"; date range presets, event dots and Monday week start; Kanban Move menu; pivot field chooser; errors in the query builder and spreadsheet; command palette key hints; agenda status words; closer match to the designs in the optional modern look.

  <!-- component multiselect: Select all and "+N" -->
  <!-- component daterangepicker: Presets, event dots, Monday start -->
  <!-- component datepicker: Event dots, Monday start -->
  <!-- component kanban: Move menu -->
  <!-- component pivottable: Field chooser -->
  <!-- component querybuilder: Missing-value errors -->
  <!-- component spreadsheet: Error message -->
  <!-- component commandpalette: Key hints -->
  <!-- component scheduler: Status words -->
  <!-- component carousel: Slide position -->
  <!-- component fileupload: Drop state -->
  <!-- component codeblock: Copy icon -->

- feat: the document editor takes `toolbarItems` to choose its toolbar buttons.

  <!-- component documenteditor: Choose toolbar buttons -->

- feat: the Gantt chart takes your own columns, cell, taskbar, label and tooltip content and `taskbarClass`, and has methods to expand, collapse, scroll, clear the selection and export (`apiRef` in React, public methods in Angular).

  <!-- component gantt: Columns, templates and methods -->

- feat: the grid can cancel a sort, filter, page change, edit or save (`beforeSort`, `beforeFilter`, `beforePage`, `beforeEdit`, `beforeSave`), and column menus report opening (`onOpen`).

  <!-- component grid: Cancellable events -->

- feat: grid methods for paging, search, selection, columns and records (`apiRef` in React, public methods in Angular), with `onDataChange` / `dataChange`.

  <!-- component grid: Grid methods -->

- feat: `@` mentions on a plain input, textarea or contenteditable element (`<Mention>`, `d7-mention`).

  <!-- component textarea: Mentions -->

- feat: the grid exports to PDF (`pdfExport`), and `buildPdfTable` writes a table as a PDF file with no other library.

  <!-- component grid: PDF export -->

- feat: dropdowns, combo boxes and multi-selects take values of any type, your own records (`labelField`, `valueField`) and `compareWith`.

  <!-- component dropdownlist: Any value type -->
  <!-- component combobox: Any value type -->
  <!-- component multiselect: Any value type -->

- feat: the Admin and Chat shells take a bottom bar that shows on a phone-width window.

  <!-- component appshell: Bottom bar -->

- feat: tree grid sorting (`sortable`, column `comparer`), column resizing (`resizable`) and paging by top-level row (`pageSize`).

  <!-- component treegrid: Sorting, column resizing and paging -->

- feat: tree select takes several values (`multiple`), checkboxes that cascade (`showCheckbox`), a search box (`searchable`, `filterType`) and nodes with their own `value`.

  <!-- component treeselect: Multiple, checkboxes and search -->
  <!-- component treeview: Checkboxes -->

#### Patch changes

- fix: closable tabs keep only tabs in the tab list and close with the Delete key; a vertical slider no longer puts an orientation on its track; icon-only select buttons in Angular have a name; empty grid column headers have hidden text.

  <!-- component tabs: Delete closes a tab -->
  <!-- component slider: Vertical accessibility -->
  <!-- component selectbutton: Icon-only names -->
  <!-- component grid: Header cell names -->

- fix: the grouping panel, query builder and chat message list are groups instead of page landmarks, the message list is named "Messages" by default, a grid with a name labels its pager with it, and document footnotes are notes.

  <!-- component grid: Landmarks -->
  <!-- component querybuilder: Landmarks -->
  <!-- component chat: Message list role -->

- fix: a Gantt dependency line to a task that starts early goes between the rows and enters from the left, so it no longer crosses a milestone and takes its taps.

  <!-- component gantt: Dependency lines -->

- fix: the chat empty title and conversation group names no longer add headings to the page outline, and on a phone-width screen the Gantt task columns leave room for the timeline.

  <!-- component chat: Page outline -->
  <!-- component gantt: Phone width -->

### `@design7/react-native` 0.8.0

#### Minor changes

- feat: Kanban cards show description, labels, cover and a single assignee; charts take a second value axis, a curve and fill per series, and drawings; the Scheduler has a timeline view. Five-part segmented controls no longer cut off their labels.

  <!-- component kanban: Card description, labels and cover -->
  <!-- component scheduler: Timeline view -->
  <!-- component chart: Second axis and drawings -->

#### Patch changes

### `@design7/themes` 0.13.0

#### Minor changes

- Multi-select "Select all" and "+N"; date range presets, event dots and Monday week start; Kanban Move menu; pivot field chooser; errors in the query builder and spreadsheet; command palette key hints; agenda status words; closer match to the designs in the optional modern look.

  <!-- component multiselect: Select all and "+N" -->
  <!-- component daterangepicker: Presets, event dots, Monday start -->
  <!-- component datepicker: Event dots, Monday start -->
  <!-- component kanban: Move menu -->
  <!-- component pivottable: Field chooser -->
  <!-- component querybuilder: Missing-value errors -->
  <!-- component spreadsheet: Error message -->
  <!-- component commandpalette: Key hints -->
  <!-- component scheduler: Status words -->
  <!-- component carousel: Slide position -->
  <!-- component fileupload: Drop state -->
  <!-- component codeblock: Copy icon -->

- feat: the document editor takes `toolbarItems` to choose its toolbar buttons.

  <!-- component documenteditor: Choose toolbar buttons -->

- feat: the Gantt chart takes your own columns, cell, taskbar, label and tooltip content and `taskbarClass`, and has methods to expand, collapse, scroll, clear the selection and export (`apiRef` in React, public methods in Angular).

  <!-- component gantt: Columns, templates and methods -->

- feat: `@` mentions on a plain input, textarea or contenteditable element (`<Mention>`, `d7-mention`).

  <!-- component textarea: Mentions -->

- feat: tree grid sorting (`sortable`, column `comparer`), column resizing (`resizable`) and paging by top-level row (`pageSize`).

  <!-- component treegrid: Sorting, column resizing and paging -->

- feat: tree select takes several values (`multiple`), checkboxes that cascade (`showCheckbox`), a search box (`searchable`, `filterType`) and nodes with their own `value`.

  <!-- component treeselect: Multiple, checkboxes and search -->
  <!-- component treeview: Checkboxes -->

#### Patch changes

- fix: Angular icons are vertically centred in the grid pager and other icon buttons.

  <!-- component grid: Pager icons centred -->

- fix: admin and app frames no longer show a second, window-level scrollbar on long pages.

  <!-- component adminlayout: Double scrollbar -->

- fix: icons are centred in the sheet close button and in icon-only Angular buttons, and database view columns are wide enough for their headings.

  <!-- component sheet: Close icon centred -->
  <!-- component grid: Database view headings fit -->

## `0.13.0` — 2026-12-26

Published versions: `@design7/angular` 0.10.0, `@design7/core` 0.13.0, `@design7/excel-export` 0.4.9, `@design7/react` 0.13.0, `@design7/react-native` 0.7.0, `@design7/themes` 0.12.0, `@design7/tokens` 0.7.0.
Unchanged since 0.12.0: `@design7/tokens`.

### `@design7/angular` 0.10.0

#### Minor changes

- - feat: add currency and status column types to the grids (9040a1d)
  - fix: tidy sheet draft typing in the Angular grid (2765d55)
  - feat: add sheet editing to the grid with saving, rollback and undo (b5dca40)
  - feat: sanitise editor HTML, add paste cleanup, grid row events and column formats (7154961)
  - feat(demo): App shells page; fix pixel default pane sizes and the closed page tree (5aef1cb)
  - fix: the Scheduler Timeline opens at the first event of the day, not at midnight (f685ae3)
  - feat: the web demos use one demo data set; KanbanSwimlane is shared from core (62f6373)
  - feat: chart drawings use one format and layout; Angular charts now draw them (37a93b8)
  - feat: one data format for Kanban, Scheduler and chart series in all frameworks (975473d)

#### Patch changes

### `@design7/core` 0.13.0

#### Minor changes

- - fix: tidy server chat adapter option types (ec5b647)
  - feat: add a chat adapter for servers that keep their own ids (fbb8c5e)
  - feat: add currency and status column types to the grids (9040a1d)
  - feat: add sheet editing to the grid with saving, rollback and undo (b5dca40)
  - feat: sanitise editor HTML, add paste cleanup, grid row events and column formats (7154961)
  - feat(demo): App shells page; fix pixel default pane sizes and the closed page tree (5aef1cb)
  - fix: a collapsed pane's separator reports a value inside its range (ac3be91)
  - feat: the web demos use one demo data set; KanbanSwimlane is shared from core (62f6373)
  - feat: chart drawings use one format and layout; Angular charts now draw them (37a93b8)
  - feat: one data format for Kanban, Scheduler and chart series in all frameworks (975473d)

### `@design7/react` 0.13.0

#### Minor changes

- - feat: add currency and status column types to the grids (9040a1d)
  - feat: add sheet editing to the grid with saving, rollback and undo (b5dca40)
  - feat: sanitise editor HTML, add paste cleanup, grid row events and column formats (7154961)
  - feat(react): useDataset (c884b7d)
  - feat(react): ChatWorkspace, DocumentWorkspace, TeamsLayout and a resizable chat artifact panel (6321a98)
  - feat(react): AdminShell (f26e18a)
  - feat(react): AppShell, SizeClassProvider and useSizeClass (33aa9c7)
  - fix: the Scheduler Timeline opens at the first event of the day, not at midnight (f685ae3)
  - fix(react): Home reaches the first grid column when rows can be dragged (c8778b7)
  - feat: the web demos use one demo data set; KanbanSwimlane is shared from core (62f6373)
  - feat: chart drawings use one format and layout; Angular charts now draw them (37a93b8)
  - feat: one data format for Kanban, Scheduler and chart series in all frameworks (975473d)

#### Patch changes

### `@design7/react-native` 0.7.0

#### Minor changes

- - feat: one data format for Kanban, Scheduler and chart series in all frameworks (975473d)

#### Patch changes

### `@design7/themes` 0.12.0

#### Minor changes

- - feat: add sheet editing to the grid with saving, rollback and undo (b5dca40)
  - fix(themes): Gantt bars take a tap over 24px on touch screens (dbf1659)

## `0.12.0` — 2026-12-26

Published versions: `@design7/angular` 0.9.0, `@design7/core` 0.12.0, `@design7/excel-export` 0.4.8, `@design7/react` 0.12.0, `@design7/react-native` 0.6.0, `@design7/themes` 0.11.0, `@design7/tokens` 0.7.0.
Unchanged since 0.11.0: `@design7/tokens`.

### `@design7/angular` 0.9.0

#### Minor changes

- - fix(angular,themes): org chart boxes keep their position under the slice animation; 24 px hit areas for small controls on touch screens (b0f8570)
  - fix(react,angular): Kanban roving tab stop with arrow keys; Angular grid column index with virtualized columns (9ae000e)
  - feat(core,react,angular,react-native): compare symbols on FinancialChart, live feed demo (d721df2)
  - feat(core,react,angular,react-native): equi-volume, volume profile, quadrant and org charts (96a66d5)
  - feat(core,react,angular,react-native): error bars on line, area and grouped bar charts (d1df927)
  - fix(react,angular): Dialog initialFocus, Angular Home key on virtualized columns, Shift+Alt guard and Kanban move focus; wider Query Builder results columns (3a01d07)
  - fix(core,react,angular): start the Williams %R and ADX panes flat instead of at a made-up value (2f56bed)
  - feat(core,react,angular,react-native): Ichimoku, Keltner, Williams %R, ADX, Kagi, point and figure and error bar maths (5a4e4b7)
  - fix(demo): Dark theme logo, PaneGroup sample and version, sitemap, lint (e6e7305)
  - feat(react,angular,themes): readOnly on Checkbox, CheckboxGroup, RadioButton, RadioGroup, Switch and ColorPicker (722edd1)
  - feat(react,angular): OBV and volume MA panes, Renko and line-break price styles on FinancialChart (f1041c6)

#### Patch changes

### `@design7/core` 0.12.0

#### Minor changes

- - feat(core,react,angular,react-native): compare symbols on FinancialChart, live feed demo (d721df2)
  - fix(core): org chart icon inside the live area; regenerate sitemap (97a36c7)
  - feat(core,react,angular,react-native): equi-volume, volume profile, quadrant and org charts (96a66d5)
  - feat(core,react,angular,react-native): error bars on line, area and grouped bar charts (d1df927)
  - fix(core,react,angular): start the Williams %R and ADX panes flat instead of at a made-up value (2f56bed)
  - feat(core,react,angular,react-native): Ichimoku, Keltner, Williams %R, ADX, Kagi, point and figure and error bar maths (5a4e4b7)

### `@design7/react` 0.12.0

#### Minor changes

- - fix(react,angular): Kanban roving tab stop with arrow keys; Angular grid column index with virtualized columns (9ae000e)
  - feat(core,react,angular,react-native): compare symbols on FinancialChart, live feed demo (d721df2)
  - feat(core,react,angular,react-native): equi-volume, volume profile, quadrant and org charts (96a66d5)
  - feat(core,react,angular,react-native): error bars on line, area and grouped bar charts (d1df927)
  - fix(react,angular): Dialog initialFocus, Angular Home key on virtualized columns, Shift+Alt guard and Kanban move focus; wider Query Builder results columns (3a01d07)
  - fix(core,react,angular): start the Williams %R and ADX panes flat instead of at a made-up value (2f56bed)
  - feat(core,react,angular,react-native): Ichimoku, Keltner, Williams %R, ADX, Kagi, point and figure and error bar maths (5a4e4b7)
  - feat(react,angular,themes): readOnly on Checkbox, CheckboxGroup, RadioButton, RadioGroup, Switch and ColorPicker (722edd1)
  - fix(react,themes): Kanban move buttons, Grid Home key, Shift+Alt resize guard; demos for rrule, pinned rows and PaneGroup (40393f0)
  - feat(react,angular): OBV and volume MA panes, Renko and line-break price styles on FinancialChart (f1041c6)

#### Patch changes

### `@design7/react-native` 0.6.0

#### Minor changes

- - feat(core,react,angular,react-native): compare symbols on FinancialChart, live feed demo (d721df2)
  - feat(core,react,angular,react-native): equi-volume, volume profile, quadrant and org charts (96a66d5)
  - feat(core,react,angular,react-native): error bars on line, area and grouped bar charts (d1df927)
  - feat(react-native): FinancialChart with range, price style and indicator chips (ba24ab8)
  - feat(core,react,angular,react-native): Ichimoku, Keltner, Williams %R, ADX, Kagi, point and figure and error bar maths (5a4e4b7)
  - feat(react-native): Renko and line-break price steps on candlestick charts (e17afa0)

#### Patch changes

### `@design7/themes` 0.11.0

#### Minor changes

- - fix(angular,themes): org chart boxes keep their position under the slice animation; 24 px hit areas for small controls on touch screens (b0f8570)
  - feat(react,angular,themes): readOnly on Checkbox, CheckboxGroup, RadioButton, RadioGroup, Switch and ColorPicker (722edd1)
  - fix(react,themes): Kanban move buttons, Grid Home key, Shift+Alt resize guard; demos for rrule, pinned rows and PaneGroup (40393f0)

## `0.11.0` — 2026-12-25

Published versions: `@design7/angular` 0.8.0, `@design7/core` 0.11.0, `@design7/excel-export` 0.4.7, `@design7/react` 0.11.0, `@design7/react-native` 0.5.0, `@design7/themes` 0.10.0, `@design7/tokens` 0.7.0.

### `@design7/angular` 0.8.0

#### Minor changes

- - fix(angular,react,themes): grid paging accessibility and styling updates (c9f62d2)
  - feat(react): Scheduler rrule and exdates, shared expansion in core (73a9dbe)
  - feat(angular,react,themes): grid height="fill" and a page scrollbar at the edge (ee2de6c)
  - feat(angular,react,themes): admin layout height option and fixed page header (b97b263)
  - fix(angular,demo): Kanban comment button, comments permalinkBase, per-page HTML titles (d002704)
  - feat(react,angular,themes): readOnly, loading and size on form controls (7d979bb)
  - fix(react,angular): Scheduler drag keeps the event's duration and the React drag follows the resource column (f3269ac)
  - fix(react,angular): focus return and ARIA on Popconfirm, Sidebar account menu, TagInput and Grid headers (49a2384)
  - feat(angular): block handle in the document editor with add, actions menu and drag to reorder (5edcf5f)
  - fix(angular): AdminShell menu button uses a boolean iconOnly binding (2bb44ef)
  - feat(angular,react): move, duplicate, delete and turn blocks in the document editor (190493c)
  - feat(angular,themes): AdminShell, the admin frame on AppShell (e937340)
  - feat(angular,themes): DocumentWorkspace and TeamsLayout presets on AppShell (cfaf263)
  - feat(core,angular): Dataset, one data model for grid, board and timeline views (b5f4ff3)
  - feat(angular,themes): ChatWorkspace and a resizable artifact panel for Chat (f88c132)
  - feat(angular,themes): AppShell with rail, sidebar, inspector and bottom bar by size class (c39ee32)
  - feat(core,angular): shared size classes and injectSizeClass (f4e8971)
  - feat(angular): PaneGroup, Pane and ResizeHandle for resizable panes (43e3147)

#### Patch changes

### `@design7/core` 0.11.0

#### Minor changes

- - feat(react): Gantt row virtualization and link-drag announcements (c9e0566)
  - feat(react): Scheduler rrule and exdates, shared expansion in core (73a9dbe)
  - feat(core): block operations for rich documents (move, duplicate, remove, turn into) (89f25aa)
  - feat(core): page tree store for document workspaces (b3068aa)
  - feat(core,angular): Dataset, one data model for grid, board and timeline views (b5f4ff3)
  - feat(core,angular): shared size classes and injectSizeClass (f4e8971)
  - feat(core): syncPanes keeps a pane group in step with the panes rendered (44f7887)
  - feat(core): pane layout reducers for resizable pane groups (1afb80c)

### `@design7/react` 0.11.0

#### Minor changes

- - feat(react-native,demo): wave demo pages, motion and component updates (d6ed282)
  - fix(angular,react,themes): grid paging accessibility and styling updates (c9f62d2)
  - feat(react): Gantt row virtualization and link-drag announcements (c9e0566)
  - feat(react): Scheduler Timeline resource view (e540616)
  - feat(react): shared overlay Escape stack for Dialog, Sheet, Popover and CommandPalette (d013093)
  - feat(react): Kanban column virtualization (3c33d0e)
  - feat(react): CommandPalette exit motion (b2aca94)
  - feat(react): Calendar range hover preview and solid end caps (54bfa3f)
  - feat(react): DateTimePicker keyboard time list, popup matchAnchorWidth (5d85d52)
  - feat(react): Grid pinned top and bottom rows, keyboard row reorder (6977bb1)
  - feat(react): Scheduler overlap lanes, event resize, keyboard move and resize (c12e5d2)
  - feat(react): Scheduler rrule and exdates, shared expansion in core (73a9dbe)
  - feat(react): Gantt quarter and year zoom, compact density (28b79c2)
  - feat(react): Kanban keyboard moves and WIP block, interactive Timeline (3271875)
  - feat(angular,react,themes): grid height="fill" and a page scrollbar at the edge (ee2de6c)
  - feat(angular,react,themes): admin layout height option and fixed page header (b97b263)
  - feat(react,angular,themes): readOnly, loading and size on form controls (7d979bb)
  - fix(demo,react): Angular API tables list the missing inputs, a Grid keyboard regression test and a shorter results header (f3295b1)
  - fix(demo,react): 0.10.0 highlights on the landing pages, one component count, switcher tooltips and React wording for TagInput and SelectButton (a1bd160)
  - fix(react,angular): Scheduler drag keeps the event's duration and the React drag follows the resource column (f3269ac)
  - fix(react,angular): focus return and ARIA on Popconfirm, Sidebar account menu, TagInput and Grid headers (49a2384)
  - feat(angular): block handle in the document editor with add, actions menu and drag to reorder (5edcf5f)
  - feat(angular,react): move, duplicate, delete and turn blocks in the document editor (190493c)
  - feat(core): syncPanes keeps a pane group in step with the panes rendered (44f7887)
  - feat(react,themes): PaneGroup with resizable, collapsible panes (64b5974)

#### Patch changes

### `@design7/react-native` 0.5.0

#### Minor changes

- - feat(react-native): iOS tab bar is a flat bar by default; radii follow the boards (f8e4f0b)
  - feat(react-native): StatCard follows the iOS and Android card shape (e0e1eb6)
  - feat(react-native): Accordion iOS and Android looks with hairline rows (409c924)
  - feat(react-native): drag a Kanban card on iOS and Android looks (9ad92f5)
  - feat(react-native): TabBar showLabels option for icon-only tab bars (c7e1181)
  - feat(react-native): visible more button on Kanban cards for iOS and Android looks (ef6bae3)
  - feat(react-native): voice screen status heading and microphone-blocked notice (a356216)
  - feat(react-native): artifact sheet segmented Preview/Source and footer actions (b5fd3a9)
  - feat(react-native): alert-style tool approval on iOS and Android looks (2d9a826)
  - feat(react-native): Gantt summary strip and compact Zoom button (a9c3a6e)
  - fix(react-native): simplify SideNav trailing type (7b09aa5)
  - feat(react-native): ScreenHeader, wide bottom-center FloatingActionButton, readable FAB label (b2a2261)
  - feat(react-native): SideNav app sidebar with sections and floating bar (4d98d8e)
  - feat(react-native): VoiceScreen full-screen voice conversation (13acc10)
  - feat(react-native): chat composer voice and dictate buttons, centred empty state, floating header (7d40bb3)
  - fix(react-native): drop redundant null check in AutoComplete recent list (908dd32)
  - feat(react-native): Kanban card menu with Edit and Delete (26f0c5c)
  - feat(react-native): rich Tooltip with title and action (1d00726)
  - feat(react-native): AutoComplete recent searches, bold match and suggestion descriptions (9718f0f)
  - feat(react-native): Chart legendPosition side for pie and donut (3eb9842)
  - feat(react-native): TreeView node icons and clearer add-new wording in combo lists (210a7ad)
  - fix(react-native): centre comment composer text and clear the Android text area label (9c157e8)
  - fix(react-native): clearer selected segment and Gantt tracks in dark mode (f3e8e0d)
  - feat(react-native): DocumentEditor toolbar below the text on platform looks and a status line (f584393)
  - feat(react-native): Chart highlightIndex for bars and a thin donut ring (3d1afae)
  - feat(react-native): Gantt today line, tinted bars and row lines follow the roadmap board (867fe25)
  - feat(react-native): Kanban cards and column follow the platform boards (606311a)
  - feat(react-native): range slider, half stars, calendar event dots, toast and state looks follow the boards (2950fcf)
  - feat(react-native): Avatar presence status, TextArea auto-grow and character count (1d9b1b5)
  - feat(react-native): pressed, disabled, read-only and loading states follow the boards (38a3a1d)
  - feat(react-native): bold match in dropdown search results, tree rows follow the board (44396a1)
  - feat(react-native): Pager load-more and numbered modes, count and dot badges (af38fe8)
  - feat(react-native): Comments follow the board (ebe2486)
  - feat(react-native): chat history search pill, compact new-chat button and tonal send (0f82614)
  - feat(react-native): chat composer and history follow the boards (3b5a472)
  - feat(react-native): Kanban column switcher follows the platform boards (a2b9bc8)
  - feat(react-native): Tabs use the accent indicator on the platform looks (194ac9a)
  - fix(react-native): Kanban columns page by dragging on the web (6344613)
  - feat(react-native): list row heights follow the boards (5054050)
  - feat(react-native): platform field and button looks, drawn icons (3d84229)
  - feat(tokens): Design7 indigo accent and danger on every look (3b44826)
  - fix(react-native): toast show callback depends on onHaptic (87af93f)
  - feat(react-native): full-height boards, schedule and roadmap screens (4514193)
  - feat(react-native): full-screen agent screens and large artifact sheet (053d354)
  - feat(react-native): large title in the iOS navigation list (5c00974)
  - feat(react-native): sheet detents, iOS type scale and demo fixes (79c715f)
  - feat(react-native,demo): wave demo pages, motion and component updates (d6ed282)
  - feat(react-native): onHaptic hooks across tabs, choices, menus, dialogs and toasts (1a425ff)
  - feat(react-native): adopt the shared motion tokens (8feb33f)
  - feat(react-native): Spreadsheet (4124468)
  - feat(react-native): DashboardLayout and DashboardGrid (5329379)
  - feat(react-native): Sparkline and Gauge (d24e7ca)
  - feat(react-native): MarkdownViewer (17dd541)
  - feat(react-native): CommandPalette and QueryBuilder (81cdbb8)
  - feat(react-native): PivotTable and TreeGrid (38271b3)
  - feat(react-native): FloatingActionButton, Form, CopyButton, MaskedTextBox, Splitter, ResponsiveContainer, LayoutGrid (c4250ac)
  - feat(react-native): Gantt (304eb97)
  - feat(react-native): Scheduler (dc8a33e)
  - feat(react-native): Kanban (4c0e5c2)
  - feat(react-native): Calendar with single and range modes (309a3ad)
  - feat(react-native): Pager, TreeView, TreeSelect, Carousel, Toolbar, DateRangePicker, DateTimePicker (3c7426b)
  - feat(react-native): DropdownList, ComboBox, MultiSelect, AutoComplete, SelectButton, ListBox, DropdownButton, SplitButton (fa721b6)
  - feat(react-native): Popconfirm, ChipList, AvatarGroup, Rating, StatCard, Timeline, CodeBlock (35f05f9)
  - feat(react-native): CheckboxGroup, NumericTextBox, OtpInput, TagInput (ec5c8f5)
  - feat(react-native): Accordion, Breadcrumb, Tooltip, Popover, TextBox (e91b4a6)
  - feat(react-native): Alert, ProgressBar, Spinner, Skeleton (475b955)
  - feat(react-native): AgentStatus (383936e)
  - feat(react-native): VoiceComposer (86aae9b)
  - feat(react-native): AgentOrb (beda5cd)
  - feat(react-native): rail and phone More menu, drawer groups (78396ae)
  - feat(react-native): NavigationList drill-down menu (ebc97cd)
  - feat(react-native): TabBar More overflow (b2168ac)
  - feat(core,angular): shared size classes and injectSizeClass (f4e8971)

#### Patch changes

### `@design7/themes` 0.10.0

#### Minor changes

- - fix(angular,react,themes): grid paging accessibility and styling updates (c9f62d2)
  - feat(angular,react,themes): grid height="fill" and a page scrollbar at the edge (ee2de6c)
  - feat(angular,react,themes): admin layout height option and fixed page header (b97b263)
  - fix(themes): keep side sheets inside narrow viewports (c5f68b9)
  - feat(react,angular,themes): readOnly, loading and size on form controls (7d979bb)
  - fix(themes): tabs in one list share the same height with or without icons and badges (7a93dd4)
  - feat(angular): block handle in the document editor with add, actions menu and drag to reorder (5edcf5f)
  - feat(angular,themes): AdminShell, the admin frame on AppShell (e937340)
  - feat(angular,themes): DocumentWorkspace and TeamsLayout presets on AppShell (cfaf263)
  - feat(angular,themes): ChatWorkspace and a resizable artifact panel for Chat (f88c132)
  - feat(angular,themes): AppShell with rail, sidebar, inspector and bottom bar by size class (c39ee32)
  - feat(react,themes): PaneGroup with resizable, collapsible panes (64b5974)

### `@design7/tokens` 0.7.0

#### Minor changes

- - feat(tokens): Design7 indigo accent and danger on every look (3b44826)

## `0.10.0` — 2026-12-22

Published versions: `@design7/angular` 0.7.0, `@design7/core` 0.10.0, `@design7/excel-export` 0.4.6, `@design7/react` 0.10.0, `@design7/react-native` 0.4.1, `@design7/themes` 0.9.0, `@design7/tokens` 0.6.0.

### `@design7/angular` 0.7.0

#### Minor changes

- - feat: add new angular and react components, tests, and demo updates for design system parity (dd8c910)
  - feat(angular,themes,tokens): Sidebar redesign with search, sections, dual-pane, floating and account menu (174765f)
  - feat(angular,core,themes): Popconfirm confirmation popover (2a3846e)
  - feat(angular): File Upload maxRetries, dropAnywhere, maxVisible and messages (ac514e0)
  - feat(angular,themes): Tabs placement, justify, keepAlive and beforeChange guard (f292d3e)
  - feat(angular,core,themes): TagInput free-text tags control (3ab2016)
  - feat(angular,core,themes): AdminLayout shell, sidebar and grid updates, engine and theme additions (a1b5ac7)
  - feat(angular,core,themes): SelectButton segmented choice control (afcce69)
  - feat(react,angular): autocomplete input on TextBox, TextArea, MaskedTextBox and NumericTextBox (40665fb)
  - fix(angular): link error and helper text to every form control, add Switch, Slider and Radio group states (5183a4d)
  - feat(angular,core): File Upload works with ngModel and reactive forms (a979ea9)
  - feat(react,angular,themes): TextBox appearance input for outlined, filled and underlined fields (17a2e69)
  - feat(react,angular,themes): optional icon and badge on tabs and a size input (46ca81e)
  - fix(angular): Scheduler resource columns stay readable and Gantt moves keep working days (ef0d8fd)
  - fix(angular): put the grid's F2 case and scrollbar effect in the right place (4060fea)
  - fix(angular,themes): Angular grid header lines up with the body, F2 edits, sheet cells stay in their column (093c0e0)
  - fix(angular): bring the site QA fixes to the Angular components (41e8236)
  - fix(react,angular,themes): CSV buttons say what they export and get their own file names (f69b33e)
  - fix(angular,react): a collapsed Sidebar shows each parent item as one icon (9bf9930)
  - fix(angular): peer range is now >=19.0.0, the version the library needs (244d3ce)

#### Patch changes

### `@design7/core` 0.10.0

#### Minor changes

- - feat: add new angular and react components, tests, and demo updates for design system parity (dd8c910)
  - feat(angular,core,themes): Popconfirm confirmation popover (2a3846e)
  - feat(angular,core,themes): TagInput free-text tags control (3ab2016)
  - feat(angular,core,themes): AdminLayout shell, sidebar and grid updates, engine and theme additions (a1b5ac7)
  - feat(angular,core,themes): SelectButton segmented choice control (afcce69)
  - feat(angular,core): File Upload works with ngModel and reactive forms (a979ea9)
  - fix(core): quick search matches the text a column shows (b1ec88c)
  - feat(core): navigation tree model shared by the sidebar, mega menu and mobile menus (6666bfa)
  - feat(core,tokens,themes): motion scale with durations, easings and a reduced-motion rule (bf5e419)

### `@design7/react` 0.10.0

#### Minor changes

- - feat: add new angular and react components, tests, and demo updates for design system parity (dd8c910)
  - feat: add QA test reports, design research, and sidebar component updates (bc28252)
  - feat(angular,core,themes): AdminLayout shell, sidebar and grid updates, engine and theme additions (a1b5ac7)
  - feat(react,angular): autocomplete input on TextBox, TextArea, MaskedTextBox and NumericTextBox (40665fb)
  - feat(react,angular,themes): TextBox appearance input for outlined, filled and underlined fields (17a2e69)
  - feat(react,angular,themes): optional icon and badge on tabs and a size input (46ca81e)
  - fix(react,demo): branded 404 page, Cmd+Home/End in the grid, narrow rule-engine results grid, compiling samples (58dcf57)
  - fix(react): DateTimePicker scrolls the chosen time into view (8ae6f4e)
  - fix(react,themes): accessibility and input feedback fixes from the site QA (0647a49)
  - fix(react,themes): Scheduler resource week view keeps events readable (e7b5ab5)
  - fix(react): moving a Gantt task keeps its working-day count (6ea1f84)
  - fix(react): keep focus and formatting right in MultiSelect, MaskedTextBox and the grid editor (54ecc89)
  - fix(react): typing in a selected Spreadsheet cell replaces its value (a3557f3)
  - fix(react): Form blocks submit while a required field is empty (4180fcd)
  - fix(react,angular,themes): CSV buttons say what they export and get their own file names (f69b33e)
  - fix(angular,react): a collapsed Sidebar shows each parent item as one icon (9bf9930)

#### Patch changes

### `@design7/themes` 0.9.0

#### Minor changes

- - fix(themes): give citation chips a 24px minimum target size (bdc2624)
  - feat: add new angular and react components, tests, and demo updates for design system parity (dd8c910)
  - feat(angular,themes,tokens): Sidebar redesign with search, sections, dual-pane, floating and account menu (174765f)
  - feat(angular,core,themes): Popconfirm confirmation popover (2a3846e)
  - feat(angular,themes): Tabs placement, justify, keepAlive and beforeChange guard (f292d3e)
  - feat(angular,core,themes): TagInput free-text tags control (3ab2016)
  - feat(angular,core,themes): AdminLayout shell, sidebar and grid updates, engine and theme additions (a1b5ac7)
  - feat(angular,core,themes): SelectButton segmented choice control (afcce69)
  - feat(react,angular,themes): TextBox appearance input for outlined, filled and underlined fields (17a2e69)
  - feat(react,angular,themes): optional icon and badge on tabs and a size input (46ca81e)
  - fix(angular,themes): Angular grid header lines up with the body, F2 edits, sheet cells stay in their column (093c0e0)
  - fix(react,themes): accessibility and input feedback fixes from the site QA (0647a49)
  - fix(react,themes): Scheduler resource week view keeps events readable (e7b5ab5)
  - fix(themes): MegaMenu labels stay on one line (477eedd)
  - fix(react,angular,themes): CSV buttons say what they export and get their own file names (f69b33e)
  - feat(core,tokens,themes): motion scale with durations, easings and a reduced-motion rule (bf5e419)

### `@design7/tokens` 0.6.0

#### Minor changes

- - feat(angular,themes,tokens): Sidebar redesign with search, sections, dual-pane, floating and account menu (174765f)
  - feat(core,tokens,themes): motion scale with durations, easings and a reduced-motion rule (bf5e419)

## `0.9.0` — 2026-12-19

Published versions: `@design7/angular` 0.6.0, `@design7/core` 0.9.0, `@design7/excel-export` 0.4.5, `@design7/react` 0.9.0, `@design7/react-native` 0.4.0, `@design7/themes` 0.8.0, `@design7/tokens` 0.5.0.

### `@design7/angular` 0.6.0

#### Minor changes

- - feat(icons): animated status icons in React, Angular and React Native (34290c5)
  - feat(icons): named icon sizes, weight prop and icon design tokens (993658d)
  - feat(icons): show component and chart icons in menus, sidebars, cards and page headers (debf53f)
  - feat(icons): redraw the 62 icons on the 24 grid with size-based stroke (9b7d8f0)

#### Patch changes

### `@design7/core` 0.9.0

#### Minor changes

- - feat(icons): animated status icons in React, Angular and React Native (34290c5)
  - feat(demo): MegaMenu page in the React demo; fix Date Time Picker and Time Picker icons (a0b1fec)
  - feat(icons): named icon sizes, weight prop and icon design tokens (993658d)
  - feat(icons): show component and chart icons in menus, sidebars, cards and page headers (debf53f)
  - feat(icons): chart icons for all 40 chart pages (79fb092)
  - feat(icons): component icons for Charts, KPI and Rich Apps (d5c4196)
  - feat(icons): component icons for Overlays & Feedback and Layout & Display (c60abb1)
  - feat(icons): component icons for Dropdowns, Date & Time, Navigation and Data Grid (0e7315a)
  - feat(icons): component icons for Buttons & Actions and Form Inputs (66c3b94)
  - feat(icons): redraw the 62 icons on the 24 grid with size-based stroke (9b7d8f0)

### `@design7/react` 0.9.0

#### Minor changes

- - feat(icons): animated status icons in React, Angular and React Native (34290c5)
  - feat(icons): named icon sizes, weight prop and icon design tokens (993658d)
  - feat(icons): show component and chart icons in menus, sidebars, cards and page headers (debf53f)
  - feat(icons): redraw the 62 icons on the 24 grid with size-based stroke (9b7d8f0)

#### Patch changes

### `@design7/react-native` 0.4.0

#### Minor changes

- - feat(icons): animated status icons in React, Angular and React Native (34290c5)
  - feat(demo): MegaMenu page in the React demo; fix Date Time Picker and Time Picker icons (a0b1fec)
  - feat(icons): named icon sizes, weight prop and icon design tokens (993658d)
  - feat(icons): redraw the 62 icons on the 24 grid with size-based stroke (9b7d8f0)

#### Patch changes

### `@design7/themes` 0.8.0

#### Minor changes

- - feat(icons): animated status icons in React, Angular and React Native (34290c5)
  - feat(icons): show component and chart icons in menus, sidebars, cards and page headers (debf53f)

### `@design7/tokens` 0.5.0

#### Minor changes

- - feat(icons): animated status icons in React, Angular and React Native (34290c5)
  - feat(icons): named icon sizes, weight prop and icon design tokens (993658d)

## `0.8.0` — 2026-12-19

Published versions: `@design7/angular` 0.5.0, `@design7/core` 0.8.0, `@design7/excel-export` 0.4.4, `@design7/react` 0.8.0, `@design7/react-native` 0.3.0, `@design7/themes` 0.7.0, `@design7/tokens` 0.4.0.
Unchanged since 0.7.0: `@design7/tokens`.

### `@design7/angular` 0.5.0

#### Minor changes

- - feat(angular): add group footer rows and a jump-to-page box to the grid (2be7665)
  - fix(angular): render sidebar badges as styled badge pills with an optional variant (a4ebb75)
  - feat(angular): add D7MegaMenuComponent and use it in the Angular demo header (f8a9a71)

#### Patch changes

### `@design7/core` 0.8.0

#### Minor changes

- - feat(react): use MegaMenu in the demo header; four-column panel, hover click pins, stays in window (ffeb134)
  - feat(core): MegaMenu model, open/close state machine, safe-triangle and keyboard helpers (3a0876b)

### `@design7/react` 0.8.0

#### Minor changes

- - feat(react): add MoreIcon and list all 62 icons in the gallery (9a91996)
  - feat(react): use MegaMenu in the demo header; four-column panel, hover click pins, stays in window (ffeb134)
  - feat(react): MegaMenu component with hover, click and keyboard disclosure and a narrow-screen drawer (b6b3878)

#### Patch changes

### `@design7/react-native` 0.3.0

#### Minor changes

- - feat(react-native): add the radar-area chart type (9984e88)

#### Patch changes

### `@design7/themes` 0.7.0

#### Minor changes

- - fix(themes): MegaMenu chevron toggle meets the 24 px touch target size (8c70d52)
  - fix(themes): active chart range preset uses the accent text token for dark-mode contrast (0d602e9)
  - feat(react): use MegaMenu in the demo header; four-column panel, hover click pins, stays in window (ffeb134)
  - feat(react): MegaMenu component with hover, click and keyboard disclosure and a narrow-screen drawer (b6b3878)

## `0.7.0` — 2026-12-19

Packages in this suite: `@design7/core` 0.7.0, `@design7/react` 0.7.0, `@design7/angular` 0.4.0, `@design7/themes` 0.6.0, `@design7/excel-export` 0.4.3, `@design7/react-native` 0.2.0 and `@design7/tokens` 0.4.0 (unchanged). Packages release independently, so each package keeps its own version.

### Android look for React Native
- **Android look (`@design7/react-native`):** New `platformTheme="android"` on `ThemeProvider` (also `createAndroidTheme`, `androidLightTheme`, `androidDarkTheme`) restyles the components with tonal colours, pill buttons, outlined fields, a flat top app bar, a bottom bar with a pill, dropdown menus, rounded dialogs and a snackbar. `NavigationBar` gains a `medium` variant and `Card` gains a `variant`. New `Tabs`, `NavigationDrawer`, `NavigationRail`, `AdaptiveScaffold`, `TwoPane`, `windowSizeClass`, `useWindowSizeClass` and `useTwoPane` adapt to the window width in every look. See [Android look](/react-native/android-look).
- **Design7 look refinements (`@design7/react-native`):** Field and control edges now meet 3:1 contrast, buttons are 40, 48 and 56 points high, grouped lists have a border, the menu has hairlines and a full-width Cancel, and accent-coloured text is darker in dark mode.

### iOS look for React Native
- **iOS look (`@design7/react-native`):** New `platformTheme="ios"` on `ThemeProvider` (also `createIosTheme`, `iosLightTheme`, `iosDarkTheme`) restyles the components as a mobile iOS-style interface, and adds `NavigationBar`, `TabBar`, `BottomToolbar`, `ToolbarButton`, `ListSection`, `ListRow` (with swipe actions), `Stepper`, `PopUpButton`, `ValuePill`, `SegmentedControl`, `EmptyState`, `ContextMenu`, `DatePicker`, `TimePicker`, `ActivityView`, `FaceIdPrompt`, `ColorPicker`, `FindBar` and `KeyboardToolbar`. `Sheet` gains `confirm`. See [iOS look](/react-native/ios-look).

### Chat & Document Editor
- **Chat & Agent UI (`@design7/react`, `@design7/angular`, `@design7/react-native`):** Added `Chat`, `ChatProvider`, `useChat` and agent parts (`AgentStatusList`, `AskPrompt`, `PlanTimeline`, `ReasoningBlock`, `TypingIndicator`) on one adapter-driven chat engine. See [Chat & Agent UI](/components/chat).
- **`RichDocumentEditor` (`@design7/react`, `@design7/angular`, `@design7/react-native`):** Added a rich document editor on the shared `RichDoc` format with edit, suggest and view modes, comments, version history, Ask AI and export. See [Rich Document Editor](/components/rich-document-editor).

### Charts (Canvas 2D, 39 Chart Types & FinancialChart)
- **HiDPI Canvas 2D & SVG dual renderer (`@design7/core`, `@design7/react`, `@design7/angular`):** Added `renderer: 'auto' | 'canvas' | 'svg'` and `canvasThreshold` (default `2000`) backed by `buildChartScene` + `renderChartSceneToCanvas`, keeping 50k–100k+ point datasets smooth.
- **39 Chart Types:** Added `step-line`, `range-bar`, `range-area`, `baseline`, `radar-area`, `radial-bar`, `radial-column`, `nightingale`, `cone-funnel`, `pyramid`, `sunburst`, `sankey`, `chord`, `hollow-candlestick`, `hlc`, `high-low`, and `heikin-ashi`.
- **`FinancialChart` / `<d7-financial-chart>`:** Dedicated Canvas-first financial workbench with timeframe presets, OHLC/Candlestick/Hollow/Heikin-Ashi switching, Linear/Logarithmic price axes, Zoom/Pan, SMA/EMA/Bollinger/VWAP overlays, and RSI/MACD/Stochastic/ATR indicator panes.
- **Specialty charts (`@design7/react`, `@design7/angular`, `@design7/react-native`):** Added `spike-ring`, `petal`, `radial-tree`, `edge-bundle` and `variable-sunburst` chart types, plus `WorldMap` with bundled country outlines (India drawn with its official boundary). In React Native, `Chart` now covers every chart type, and `WorldMap` is available from `@design7/react-native/world-map`.
- **Chart entry animation:** New `animationType` (`fade`, `grow`, `zoom`, `draw`), `animationDuration`, `animationStagger` and `animationEasing` props on React and Angular charts; React Native supports type, duration and easing and respects reduced motion.
- **Angular chart parity:** `<d7-chart>` gains `peakLabels`, `lastValueTag`, `yAxisPosition`, `polarGlow`, `radarBands`, `radarShape`, `categoryIcons`, `barShape`, `barTrack`, `mirrored`, `sankeyColumnLabels`, `sankeyGradient` and a data-point `icon`; `<d7-gauge>` gains the dial styles `knob`, `pointer`, `ticks`, `scaleNumbers`, `gradient`, `fillStyle`, `segmentGap`, `delta`, `stateLabel`, `callout` and `trackWidth`.

### Attachments (`FileUpload` Upgrade & Composable Primitives)
- **`@design7/core`:** Added `AttachmentDoc` (`d7.attachments` v1), `UploadEngine` (validation, concurrency, pause/resume/cancel/retry, speed & ETA stats), and 5 upload adapters (`createMockUploadAdapter`, `createFetchUploadAdapter`, `createXhrUploadAdapter`, `createChunkedUploadAdapter`, `createS3PresignedAdapter`).
- **`@design7/react` & `@design7/angular`:** Upgraded `FileUpload` / `<d7-file-upload>` with optional queued upload mode while keeping legacy `files`/`onFilesChange` compatibility, plus exported `FileDropzone`, `AttachmentThumb`, `UploadProgress`, `AttachmentList` (`list | compact | grid`), `AttachmentPreview`, and `useAttachments` (`<d7-*>` equivalents in Angular). Also integrated with `DocumentEditor` (drag/drop/paste image uploads) and `CommentComposer`.
- **`@design7/react-native`:** Added dependency-free `FilePickerAdapter`, `useAttachments`, `FileDropzone`, `AttachmentThumb`, `UploadProgress`, `AttachmentList`, and bottom-`Sheet` `AttachmentPreview`.

### Comments & Collaboration
- **`@design7/core`:** Added `CommentDoc` (`d7.comments` v3), V2→V3 migration, `CommentEngine` (optimistic send, retry/discard, offline queue, per-anchor drafts, reactions, delete tombstones, real-time merge/conflict handling, and incremental anchor rebasing + orphan detection), plus in-memory, REST, and BroadcastChannel adapters.
- **`@design7/react`, `@design7/angular` & `@design7/react-native`:** Added `CommentsProvider` (`D7CommentsService` in Angular), `CommentsPanel`, `CommentThread`, `CommentItem` (`Comment` in RN), `CommentComposer`, `MentionPicker`, `ReactionBar`, and `CommentBadge`, wired into `DocumentEditor` and `Kanban` unread badges.

### Breaking Changes
- **Component rename (`RichTextEditor` → `DocumentEditor`):**
  - `@design7/react` & `@design7/react-native`: renamed `RichTextEditor`, `RichTextEditorProps`, and `RichTextToolbarMode` to `DocumentEditor`, `DocumentEditorProps`, and `DocumentEditorToolbarMode`.
  - `@design7/angular`: renamed `D7RichTextEditorComponent` (`<d7-rich-text-editor>`) to `D7DocumentEditorComponent` (`<d7-document-editor>`), `RteMentionSuggestion` to `DocumentMentionSuggestion`, and `RteSlashCommand` to `DocumentSlashCommand`.
- `@design7/react-native`: `DocumentEditor` supports `RichDoc v2` read-only blocks (task lists, toggles, bordered tables, chips, footnotes, table of contents, and annotations summary).

## `0.6.0` — 2026-12-15

Planned versions: `@design7/core` 0.6.0, `@design7/react` 0.6.0, `@design7/angular` 0.3.0 and `@design7/excel-export` 0.4.2, which only picks up the new core. `@design7/themes` 0.5.0 and `@design7/tokens` 0.4.0 are unchanged. `@design7/react-native` 0.1.0 is new and is in alpha. The 0.5.1 fixes ship in this release.

### Grid
- `@design7/angular`: `d7-grid` with the `doc` input lets users edit cells in columns the document marks `editable`, as the React grid and React Native `DataGrid` already did.

### React Native demo and docs
- The React Native components have their own demo at `/react-native/` (separate from the React demo), with a page per component, a live phone frame, and `DataGrid` and `RichTextEditor` pages. These docs have group pages: [Foundations](https://d7ui.com/react-native/foundations), [Inputs & Actions](https://d7ui.com/react-native/inputs), [Overlays](https://d7ui.com/react-native/overlays) and [Lists & Grid](https://d7ui.com/react-native/lists).

### Spreadsheet formulas
- `@design7/core`, `@design7/react` and `@design7/angular`: formula engine v2.
  - About 100 functions across math, statistics, logic, text, lookup (`VLOOKUP`, `HLOOKUP`, `INDEX`, `MATCH`, `XLOOKUP`), dates and finance (`PMT`, `FV`, `PV`, `NPER`, `NPV`, `IRR`).
  - References to other sheets (`Sheet2!A1`, `'Q1 plan'!A1:B9`) and named ranges.
  - Only the cells that depend on a change recalculate, and circular references show `#CYCLE!`.
  - New error values: `#N/A`, `#VALUE!`, `#NAME?`, `#NUM!` and `#NULL!`.
- `Spreadsheet` uses the new engine with the same props and inputs. Formulas that used five functions and arithmetic give the same results as before. Formulas with other functions used to show `#ERR!`; they now calculate. In multi-sheet mode, formulas can read other sheets by title.
- The engine is exported for use without a UI: `FormulaWorkbook`, `parseFormula`, `evaluateFormula` and `FORMULA_FUNCTION_NAMES`. A 100,000-cell sheet calculates in about 0.4 s, and one edit recalculates in about 30 ms.

### Scheduler & recurring events
- `@design7/core`: recurring events following the iCalendar standard (RFC 5545). `expandRecurrence` lists the occurrences inside a visible window, using FREQ, INTERVAL, COUNT, UNTIL, BYDAY with ordinals, BYMONTHDAY, BYMONTH, BYSETPOS and WKST.
- `applyRecurrenceEdit` and `applyRecurrenceDelete` handle "this occurrence", "this and following" and "all" edits and deletes.
- `parseRRule` and `formatRRule` read and write RRULE text, and `importICal` and `exportICal` read and write `.ics` events, with warnings for anything unsupported.
- `fromSchedulerRecurrence` converts the Scheduler's simple rule; `expandSchedulerRecurrence` is unchanged.

### Gantt & project model
- `@design7/core`: resources and assignments for `createProjectModel()`. They are opt-in, and plans without them work as before.
  - Resources have a capacity (`maxUnits`), hours per day and their own working calendar.
  - Assignments have units and an optional fixed effort.
  - `assign`, `unassign` and `setResources` are undoable and go through validation.
  - `computeProjectLoad` uses assignments, each resource's capacity and its calendar.
  - New helpers: `assignmentWork`, `taskWork`, `effortDrivenDays` and `resourceCalendar`.
- `@design7/core`: before-change validation. A validator returns `accept()`, `reject(reason)` or `adjust(change)`, and `composeValidators` and the async variants chain validators. `createProjectModel({ beforeChange, onChangeRejected })` validates every edit.
- `@design7/core`: `createHistory()` provides undo and redo over immutable snapshots. It supports transactions, merging of consecutive edits, a depth limit and serialisation. The project model now uses it, with no change to its API.
- `@design7/core`: time axis engine for timeline views. `createTimeAxis()` covers time-to-pixel mapping, up to three header rows, snapping and non-working ranges. `fitTimeAxis()` and `zoomTimeAxis()` fit a range and zoom around the cursor, and `TIME_AXIS_PRESETS` provides zoom levels from hours to years.

### One grid JSON format
- `@design7/core`: the shared GridDoc format describes a grid (columns, rows, sort, filters, search, page, grouping) as JSON. `createGridDoc`, `validateGridDoc` and `gridDocView` give the same rows in the same order on every platform, and `gridDocBinding`, `gridDocFromState`, `applyGridDocEdit`, `moveGridDocColumn`, `toggleGridDocGroup` and `replaceGridDocRow` move it in and out of a grid.
- `@design7/react` and `@design7/angular`: `<Grid doc={doc} onDocChange={…} />` and `<d7-grid [doc]="doc" (docChange)="…" />` take the document and report the updated one after a sort, filter, search, page, grouping, column or cell change.
- `@design7/angular`: `d7-grid` groups rows (`state.grouping.fields`) with collapsible group headers, matching the React grid.
- `@design7/react-native`: `DataGrid` shows the document with tap-to-sort headers, search, filter row, paging, selection, frozen columns, column resize and reorder, cell editing and collapsible groups. See [Data Grid](/react-native/data-grid).

### Rich Text Editor on every platform
- `@design7/core`: `RichDoc`, one JSON format for rich text. Paragraphs, headings 1 to 3, nested bullet and numbered lists, quotes, code blocks and dividers, with bold, italic, underline, strike, code and links.
  - `richDocFromHtml` reads HTML saved by other editors (standard tags and inline styles). `richDocFromMarkdown` reads Markdown. `richDocToHtml`, `richDocToMarkdown` and `richDocToPlainText` write them back.
  - Content RichDoc cannot hold yet (tables, images, mentions, unknown tags and styles) is kept as read-only blocks or reported in `warnings`, never dropped silently. Unsafe link addresses are removed.
  - The editing operations of a block editor are exported too, for example `applyTextChange`, `toggleMarkInRuns` and `splitBlockAt`.
- `@design7/react` and `@design7/angular`: `RichTextEditor` takes and returns RichDoc JSON next to its HTML value (`valueJson`, `defaultValueJson` and `onChangeJson` in React; `valueJson`, `defaultValueJson` and `valueJsonChange` in Angular).
- `@design7/react-native`: new `RichTextEditor` (renamed `DocumentEditor` in `0.7.0`) that edits the same RichDoc block by block, with a toolbar for bold, italic, underline, strike-through, headings, lists, quote and links, undo and redo, and a read-only mode. A document saved on the web opens on the phone and the other way round. See [Document Editor](/react-native/document-editor).

### React Native
- `@design7/react-native` 0.1.0 (alpha, `next` tag): mobile components on the same tokens and `@design7/core` logic as the web packages.
  - Foundations: `ThemeProvider`, `Text`, `Button`, `Card`, `Stack`, `Badge`, `Separator`, `Icon`.
  - Inputs & Actions: `TextInput`, `TextArea`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `ButtonGroup`, `Chip`, `Avatar`.
  - Overlays: `Sheet`, `Dialog`, `ConfirmDialog`, `Menu`, toasts.
  - Lists: `ListView`, plus `GridList` for 10,000+ rows.
- Playground: new React Native pages (Overview, Foundations, Inputs & Actions, Overlays, Lists & Grid, Mobile App Example). Each example runs live in a phone frame, with three screen sizes, Light and Dark, and landscape. The Mobile App Example shows the Orbit ERP Sales and Manager apps.
- Docs: new React Native guide page.

### Fixes from 0.5.1
- `@design7/react` `Grid`: "Rows per page" lists the active page size when it is not 10, 25, 50 or 100. Data rows carry an `aria-rowindex` offset by the page start, so it agrees with `aria-rowcount`.
- `@design7/react` and `@design7/angular` `Sparkline`: without an `aria-label`, the accessible name summarises the data instead of repeating the word "Sparkline".

### Documentation
- New Angular page: Chart, Sparkline & Gauge, with examples and the full input and output tables.
- Core API reference: new sections for recurring events, the formula engine, and resources and assignments. The Scheduler page now explains how to use full recurrence rules.

## `0.5.0` — 2026-12-10

Published versions: `@design7/core` 0.5.0, `@design7/react` 0.5.0, `@design7/themes` 0.5.0, `@design7/angular` 0.2.0, `@design7/excel-export` 0.4.1. `@design7/tokens` is unchanged at 0.4.0. Packages now version independently, so each one lists its own number.

### Rich Apps
- `@design7/core`: spreadsheet formulas now evaluate arithmetic such as `=B1-B2` and `=(B1+B2)*2/4`, and return `#DIV/0!`, `#REF!`, `#ERR!` or `#CYCLE!` instead of showing the raw formula. New `isSpreadsheetError()`.
- `@design7/react` and `@design7/angular`: error cells are marked for assistive technology; `PdfViewer` always offers an open-in-new-tab link and shows a clear message when the preview cannot load; `RichTextEditor` rejects `javascript:` and other unsafe link or image URLs.
- Rich Apps demos (Gantt, Scheduler, Kanban, Spreadsheet, RichTextEditor, PdfViewer, MarkdownViewer) now tell one story: a fictional SaaS ERP delivered as a Web app, a Sales mobile app and a Manager app, from lead capture to paid invoice.

### Charts & Rich Apps design refresh
- `@design7/angular` and `@design7/react`: Rich Apps visual refresh. Kanban swimlane boards share one sticky column header row with compact cards (priority accent, reference, points); Scheduler, Spreadsheet, PdfViewer, RichTextEditor and MarkdownViewer have refreshed layouts; `Spreadsheet` gains an optional `toolbar` (undo, redo, number formats) and an `onFormatChange` callback (`formatChange` in Angular).
- `Chart`: Table and export actions move into a "Chart options" menu, range presets sit inline with the date range, the brush is a miniature of the data with first and last labels, single-series bars use one colour, and gauge needles appear only on segmented gauges. Angular line and area charts now label the x-axis with category names.

### Gantt
- `@design7/react` and `@design7/angular`: `Gantt` layout and look refresh. The task panel takes at most about 42% of the component until you drag the divider, the Task column shrinks first, and the divider has a visible grip and arrow-key support. The toolbar is grouped, summary bars are a lighter grey bracket, the today line is thinner, and rows highlight on hover.
- `Gantt`: new `todayDate` prop (`todayDate` input in Angular) draws the today line from a status date, defaulting to the current date.
- `@design7/core`, `@design7/react` and `@design7/angular`: shared project model. `createProjectModel()` holds a plan (task tree, dependencies, working calendar), reschedules after every change and keeps undo history. `useProjectModel()` (React) and `createProjectState()` (Angular) wire it to the Gantt, so a fully editable plan no longer needs a handler per interaction.
- `@design7/core` and `@design7/react`: `parseProjectXml()` imports a plan exported in the MSPDI XML format (outline, dates, progress, milestones, links with type and lag, start constraints, baseline, assignees and the working calendar) and reports anything it could not represent. `ProjectModel.setTasks(tasks, calendar)` also replaces the calendar, as one undoable step.
- `@design7/core`, `@design7/react` and `@design7/angular`: resource workload histogram in the Gantt Resources view (load per day, week or month against each resource's capacity, red above capacity). New `resourceCapacity` prop / input and task `allocation` field; tasks with several assignees appear in each assignee's row. The task editor has an Allocation (%) field. `computeResourceLoad()` and `computeProjectLoad()` give the same numbers without a UI.
- `Gantt`: focus a bar and press Alt+Left / Right to move it, or Alt+Shift+Left / Right to resize it, and a live badge shows the length and start date while you drag.

### Icons
- `@design7/core`, `@design7/react` and `@design7/angular`: redrew the undo, redo, eye-off, at, quote, align, clear-format, table, image, filter, comment, paperclip, alert triangle, bold, bulleted-list, grip and drag-handle icons so they are centred, evenly weighted and stay inside the 16px grid. The grid row drag handle is now a borderless six-dot grip in both frameworks.

### Documentation
- Component docs and the Angular component index now share one category order (Form Inputs, Dropdowns, Date & Time, Buttons & Actions, Navigation, Layout & Display, Overlays & Feedback). The former Pickers & Overlays page is split into Date & Time, Navigation and Overlays & Feedback.

### `@design7/angular` (`0.2.0`, first public alpha)
- Fixed the same chart data table issues (candlestick, OHLC, box plot, funnel) in `<d7-chart>`.
- First public alpha release (`0.2.0`; `0.1.0` was never published) of the zero-dependency Angular (`17.1+`) UI package built with standalone components, signal inputs (`input()`), `ControlValueAccessor` on form controls, and `@design7/themes` CSS tokens:
  - **Data Grid & Grid Family:** `D7GridComponent` (`<d7-grid>`) and `D7GridCellDirective` (`[d7GridCell]`) powered by `@design7/core`, supporting sorting, `D7FilterRowComponent`, `D7FilterMenuComponent`, `D7SetFilterMenuComponent`, `D7GroupPanelComponent`, `D7ColumnChooserComponent`, `D7CellEditorComponent`, `D7GridFooterComponent`, `createBlockRows`, global quick search, pagination, row selection, column resize and pinning, sticky headers, keyboard navigation, CSV export, and row virtualization, plus `D7TreeGridComponent`, `D7PivotTableComponent`, and `D7QueryBuilderComponent`.
  - **Time, Flow & Charts:** `D7DashboardLayoutComponent`, `D7KanbanComponent`, `D7SchedulerComponent`, `D7GanttComponent` (`D7GanttResourceViewComponent` + `createUndoableState`), `D7ChartComponent`, `D7SparklineComponent`, `D7GaugeComponent`, `D7SpreadsheetComponent`, `D7RichTextEditorComponent`, `D7PdfViewerComponent`, and `D7MarkdownViewerComponent` — completing 100% component parity with `@design7/react`.
  - **Foundation, Actions & Layout:** `D7ButtonComponent`, `D7ButtonGroupComponent`, `D7DropdownButtonComponent`, `D7SplitButtonComponent`, `D7FloatingActionButtonComponent`, `D7IconComponent`, `D7FieldWrapperComponent`, `D7CardComponent`, `D7StackComponent`, `D7LayoutGridComponent`, `D7SeparatorComponent`, `D7ResponsiveContainerComponent`, `D7SplitterComponent`.
  - **Form Inputs & Forms:** `D7FormComponent`, `D7FormContext`, `D7TextBoxComponent`, `D7TextAreaComponent`, `D7NumericTextBoxComponent`, `D7MaskedTextBoxComponent`, `D7CheckboxComponent`, `D7CheckboxGroupComponent`, `D7RadioButtonComponent`, `D7RadioGroupComponent`, `D7SwitchComponent`, `D7SliderComponent`, `D7RatingComponent`, `D7ColorPickerComponent`, `D7OtpInputComponent`, `D7FileUploadComponent`.
  - **Dropdowns, Pickers & Menus:** `D7DropdownListComponent`, `D7DropdownPopupComponent`, `D7ComboBoxComponent`, `D7MultiSelectComponent`, `D7AutoCompleteComponent`, `D7TreeSelectComponent`, `D7CalendarComponent` (ARIA `role="grid"`), `D7DatePickerComponent`, `D7DateRangePickerComponent`, `D7TimePickerComponent`, `D7DateTimePickerComponent`, `D7MenuComponent`, `D7ContextMenuComponent`.
  - **Overlays, Navigation & Display:** `D7DialogComponent`, `D7ConfirmDialogComponent`, `D7SheetComponent`, `D7PopoverComponent`, `D7TooltipComponent`, `D7CommandPaletteComponent`, `D7AlertComponent`, `D7ToastComponent`, `D7ToastProviderComponent`, `D7ToastService`, `D7ProgressBarComponent`, `D7SpinnerComponent`, `D7TabsComponent`, `D7AccordionComponent`, `D7StepperComponent`, `D7SidebarComponent`, `D7BreadcrumbComponent`, `D7PagerComponent`, `D7ToolbarComponent`, `D7BadgeComponent`, `D7ChipComponent`, `D7ChipListComponent`, `D7AvatarComponent`, `D7AvatarGroupComponent`, `D7SkeletonComponent`, `D7EmptyStateComponent`, `D7CarouselComponent`, `D7TimelineComponent`, `D7TreeViewComponent`, `D7ListViewComponent`, `D7ListBoxComponent`, `D7CodeBlockComponent`, `D7CopyButtonComponent`.
- Verified for both standalone and `NgModule`-based Angular consumers, with Playwright + `axe-core` WCAG 2.2 AA Light/Dark checks.

### `@design7/react`
- Fixed the chart data table showing `0` for every candlestick, OHLC and box plot value in the accessible fallback table; it now lists Open/High/Low/Close and Min/Q1/Median/Q3/Max.
- Funnel charts now list **% of first stage** and **Step conversion** in their data table, matching the chart labels and tooltip.
- Added a dedicated Radar & Waterfall chart demo page and chart-type preview cards on the Charts Overview.
- Added `MarkdownViewer` (`<MarkdownViewer>`) — zero-dependency CommonMark + GFM `.md` document viewer supporting inline `content` or async `src` fetching, safe AST rendering, interactive TOC sidebar, Preview/Raw code toggle, word count, clipboard copy, and `.md` download.

### `@design7/core`
- Added pure TypeScript Markdown parser & URL sanitizer (`parseMarkdown`, `sanitizeMarkdownUrl`) plus exported shared `DatePicker`, `Calendar`, `DropdownList`, column layout, and pagination helpers (`CALENDAR_MONTH_NAMES`, `CALENDAR_WEEKDAY_SHORT`, `CALENDAR_WEEKDAY_LONG`, `formatCalendarDayLabel`, `formatDisplayDate`, `clampIsoDate`, `isIsoDateDisabled`, `buildCalendarWeeks`, `stepCalendarNavigationDate`, `flattenGroupedOptions`, `stepDropdownHighlight`, `findFirstEnabledOptionIndex`, `findLastEnabledOptionIndex`, `getVisibleColumns`, `computeColumnLayout`, `formatDisplayValue`, `buildPageNumbers`).

## `0.4.0` — 2026-12-09

### `@design7/core`
- Added `formatTsv` / `parseTsv` (spreadsheet-compatible TSV), and `createBlockCache` / `blockQueryKey` for server-side data (block LRU cache with de-duplication, debounce, abort and stale-response protection).
- Exported framework-agnostic headless logic extracted from React UI components: Gantt scheduling & calendar helpers (`scheduleTasks`, `computeCriticalPath`, `findScheduleConflicts`, `resolveCalendar`, `workingDaysBetween`, `addWorkingDays`, `toCsv`), Calendar/Scheduler date math (`parseIsoDate`, `toIsoDate`, `getTodayIso`, `generateCalendarMonthCells`, `generateSchedulerDays`, `stepSchedulerDate`, `enumerateIsoDateRange`, `expandSchedulerRecurrence`, `parseTimeToMinutes`, `minutesToTime`, `formatSchedulerHour`), Chart SVG geometry (`polarToCartesian`, `describeArcSlice`, `describeDonutSlice`, `computeChartPlotBounds`, `computeWaterfallExtent`, `computeRadarPolygonPoints`, `computeChartLinePoints`, `computeSparklineGeometry`, `computeGaugeGeometry`), Kanban reducers (`resolveOrderedKanbanColumns`, `reorderKanbanColumnKeys`, `filterKanbanCards`, `moveKanbanCard`, `computeKanbanCardReorderIndex`, `reorderKanbanCardsInColumn`, `isKanbanColumnOverWip`, `getKanbanColumnMetrics`), Spreadsheet formula engine (`spreadsheetColumnName`, `parseSpreadsheetRef`, `expandSpreadsheetRange`, `evaluateSpreadsheetCell`, `formatSpreadsheetValue`), and SVG icon descriptors (`ICON_DESCRIPTORS`, `getIconDescriptor`).

### `@design7/tokens` (new)
- New zero-dependency package with the canonical Light and Dark design tokens: `lightTokens`, `darkTokens`, `tokensToCssVariables` and `formatThemeCss`. `@design7/themes` now compiles `light.css` and `dark.css` from it; the generated CSS is unchanged.

### `@design7/react` & `@design7/themes`
- **Grid:** `Ctrl/Cmd+C` copies the focused cell, `Ctrl/Cmd+Shift+C` adds a header row, `Ctrl/Cmd+A` selects all, and `onRangePaste` reports pasted values; a column header menu (`showHeaderMenu`: sort, pin, autosize, hide); a server-side row model (`serverSide`, `totalRows`, `loading`, `useBlockRows`).
- **Keyboard navigation:** `Spreadsheet` (Home/End, Page Up/Down), `TreeGrid`, `TreeView` (roving tabindex), `TreeSelect`, `Scheduler` month view (roving tabindex, arrows, Page Up/Down), `Gantt` (Ctrl+Home/End, Page Up/Down), `Chart` (Home/End), `PdfViewer`. See each component page for the full list.
- **Calendar semantics:** `Calendar` and the date pickers render an ARIA grid (`row` / `gridcell`). **Behaviour change:** day buttons are labelled with the full date ("Thursday, December 10, 2026") instead of the ISO string; select a day in tests with `data-iso`.
- **Fixes:** `Kanban` board layout restored (columns side by side under the filter bar); `Chart` screen-reader table no longer widens the page at 360px; `Scheduler` day cells no longer nest buttons inside a button, event times and the "+N more" button meet contrast and target-size rules; rich components set their own text colour so they stay readable in the dark theme.
- **React 19** is now tested in CI alongside React 18.

### `@design7/excel-export`
- Styled workbooks by default (bold shaded header, borders, alignment, frozen header, filters, auto column widths, real Excel dates). New options: `styled`, `columnFormats`, `freezeHeader`, `autoFilter`, `autoWidth`.

## `0.3.0` — 2026-12-07

### All packages
- **Licence:** switched to the Design7 Free Use Licence. The packages are free to use for any purpose, including commercial use. Only compiled, minified code is distributed and the source stays private. Version `0.1.0` remains under the MIT licence.

### `@design7/react` & `@design7/themes`
- Added extended component suite (`CommandPalette`, `QueryBuilder`, `EmptyState`, `Timeline`, `CodeBlock`, `CopyButton`, `Scheduler`, `Kanban`, `Gantt`, `Spreadsheet`, `RichTextEditor`, `PdfViewer`, `Chart`, `Sparkline`, `Gauge`, and more).
- Rebuilt `Gantt` as a project-planning chart: a task grid beside the timeline with a two-row date axis, weekend shading, summary (parent) bars, baselines and `zoom` (`'day' | 'week' | 'month'`). New props: `showGrid`, `gridWidth`, `height`, `rollups`, `calendar` (`GanttCalendar`: `workingDays`, `holidays`; durations in working days), and the callbacks `onTaskUpdate`, `onTaskNameChange`, `onTaskEdit` (task editor dialog), `onTaskAdd`, `onTaskDelete`, `onTaskIndent`, `onTaskOutdent`, `onDependencyAdd` (drag to link, with cycle blocking), `onDependencyRemove`, `onUndo` / `onRedo` / `canUndo` / `canRedo`. Parent tasks roll up dates and progress from sub-tasks. Bars auto-scroll the timeline when dragged near an edge and snap to the working calendar; grid columns are resizable and the grid scrolls horizontally. Keyboard navigation (arrows, Enter / F2, Delete) and `timeRanges` (shaded date bands, `GanttTimeRange` type). The task list is an accessible ARIA `grid`. Dependency types (`FS`/`SS`/`FF`/`SF`) with lag via `dependencyOptions`, scheduling constraints, and the `scheduleTasks`, `computeCriticalPath` and `findScheduleConflicts` helpers; `criticalPath="auto"`; multi-select, `onTaskMove` row reordering, Fit zoom, a column chooser with End and Assignee columns and `persistKey`; a resource view with over-allocation; and CSV, PNG and print/PDF export. Added the `useUndoableState` hook and the `GanttTaskPatch` and `GanttCalendar` types. See the [Gantt guide](/components/gantt).
- Enhanced `Kanban` with pointer drag-and-drop, column `wipLimit`, `defaultCards`, and card priority/assignee/due-date metadata.
- Enhanced `RichTextEditor` with 18 formatting commands (SVG toolbar icons), `toolbarMode`, and live word/character counter; `PdfViewer` with page navigation controls; `Gantt` with phase groups, status tracks, `milestone`, and `todayMarker`; `Chart` with `'donut'` type, multi-series `series`/`categories`, gridlines, and hover readout; `Sparkline` with `'line' | 'area' | 'bar' | 'winloss'` variants; `Gauge` with `thresholds`, custom `unit`, and `formatValue`.
- Enhanced `Kanban` for real boards: `height` fixes the board and each column scrolls on its own under a fixed header; `density="compact"` tightens cards and shows move buttons on keyboard focus only; `maxCardsPerColumn` with Show all; `onAddCard` per column; the whole card opens on click or Enter; cards can show several `assignees` (avatars), `labels`, `commentCount`, `attachmentCount`, `checklist` progress, `dueState` (overdue or soon) and a `blocked` flag; a dragged card now floats above the board instead of being clipped by a scrolling column. Cards now show colour-coded priority pills, icons for checklist, due date, attachments and comments, avatars at the foot, optional `cover`, `subtitle` and `progress`, and columns take a `color` dot with a header add button and a "See more" toggle. Added `CommentIcon`, `PaperclipIcon` and `ChecklistIcon`.
- Enhanced `Tooltip` (`open`, `defaultOpen`, CSS directional arrows) and `Popover` (`placement`, `defaultOpen`, `inline`); added `inline` default-preview mode to `Dialog`, `ConfirmDialog`, and `Sheet`; exported standalone `Toast` card and 18 additional SVG icons (43 total, including `BoldIcon`, `ItalicIcon`, `UnderlineIcon`, `StrikethroughIcon`, `CodeIcon`, `CodeBlockIcon`, `ListBulletedIcon`, `ListNumberedIcon`, `QuoteIcon`, `DividerIcon`, `LinkIcon`, `AlignLeftIcon`, `AlignCenterIcon`, `AlignRightIcon`, `ClearFormatIcon`, `CopyIcon`, `DownloadIcon`, `SparklesIcon`).
- **Accessibility (WCAG 2.2 AA):** full keyboard navigation across all interactive components — `Accordion`, `Stepper`, `Sidebar`, `TreeGrid`, `Gantt`, `Scheduler`, `PdfViewer`, and `Charts`. Gantt bars and milestone markers converted to `<button>` elements with `aria-label`; Charts expose a hidden `<table>` via `aria-describedby` for screen reader enumeration. `:focus-visible` ring added to Gantt bars, TreeGrid rows, and Scheduler cells via `--d7-color-accent` (themes).

## `0.1.0` — Initial Public Release

### `@design7/core`
- Framework-agnostic `ColumnDef<T>` and `GridState` models with strict TypeScript types.
- Pure state reducers for sorting, filtering (`menu` operators and `set` values), global search, pagination, row/range selection, column resize/reorder/pin/visibility, grouping, inline editing, and master-detail expansion.
- `GridStore` external store compatible with React's `useSyncExternalStore`.
- Data pipeline (`processData`, `applySort`, `applyFilter`, `applyGlobalSearch`, `applyPagination`, `buildGroupedRows`, `computeAggregates`, `getUniqueValues`, `exportToCsv`).
- JSON state serialization (`serializeState`, `deserializeState`) and range helpers (`normalizeRange`, `isCellInRange`).

### `@design7/react`
- **Data Grid:** `Grid`, `useGrid`, `FilterMenu`, `SetFilterMenu`, `FilterRow`, `GroupPanel`, `ColumnChooser`, `CellEditor`, `GridFooter`, `ContextMenu`.
- **Grid features:** Multi-column sorting, menu & set filtering, global search, pagination, drag-to-group with aggregate footers, frozen left/right columns, column groups, row & column virtualization, cell/row inline editing with sync/async validation, cell range selection, TSV clipboard copy, fill handle (`onRangeFill`), row reordering, master-detail rows, and CSV export.
- **Foundation & Layout:** `Button`, `Alert`, `ToastProvider`, `useToast`, `ProgressBar`, `Spinner`, `Card`, `Badge`, `Separator`, `Stack`, `LayoutGrid`.
- **Inputs:** `TextBox`, `TextArea`, `NumericTextBox`, `Checkbox`, `RadioButton`, `RadioGroup`, `Switch`, `Slider`.
- **Dropdowns:** `DropdownList`, `ComboBox`, `AutoComplete`, `MultiSelect`.
- **Overlays & Pickers:** `DatePicker`, `Dialog`, `Sheet`, `Tabs`.
- **Icons:** 23 built-in SVG icon components (`IconProps`).
- WCAG 2.2 AA accessibility support with WAI-ARIA roles and keyboard navigation.

### `@design7/themes`
- Plain CSS custom-property stylesheets (`light.css`, `dark.css`, `base.css`) with zero runtime JavaScript.
- Tokenized typography, spacing, border radii, surface/row/header colors, and semantic status colors (`data-d7-theme="light"` / `data-d7-theme="dark"`).

### `@design7/excel-export`
- Zero-dependency pure TypeScript `.xlsx` OpenXML generator (`exportToXlsx`, `exportStateToXlsx`, `downloadXlsx`).
