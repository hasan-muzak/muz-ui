import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ButtonSlots } from '../button/button'
import type { ChoiceSlots } from '../choice/choice'
import type { EmptyStateSlots } from '../empty-state/empty-state'
import type { FieldSlots } from '../field/field'
import type { MenuSlots } from '../menu/menu'
import type { PaginationSlots } from '../pagination/pagination'
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { RippleSlots } from '../ripple/ripple'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { TooltipSlots } from '../tooltip/tooltip'

/** A row of data. Any object. */
export type TableRow = Record<string, any>
/** What tells rows apart: their `id`, or what `rowKey` gives. */
export type TableKey = string | number
export type TableAlign = 'start' | 'center' | 'end'
/** The side a column stays at while the others scroll. */
export type TableFixed = 'start' | 'end'
export type TableSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
/** Width of the table below which every row is a card. Container widths of Tailwind: `sm` 24rem, `md` 28rem, `lg` 32rem, `xl` 36rem, `2xl` 42rem, `3xl` 48rem. */
export type TableStack = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
/** Rows that can be selected: one, or many with a checkbox for all. */
export type TableSelectable = 'single' | 'multiple'

/** How a column is sorted. */
export interface TableSort {
  key: string
  direction: 'asc' | 'desc'
}

export interface TableColumn<T extends TableRow = TableRow> {
  /** Names the column in `sort`, `order`, `widths` and the slots `cell-<key>` and `header-<key>`. */
  key: string
  /** Text of the header. Use the `header-<key>` slot for markup. */
  label?: string
  /** Where the value is: a field of the row, with dots for one inside another (`owner.name`), or a function. @default key */
  field?: string | ((row: T) => unknown)
  /** Writes the value. Numbers are written in the language of the app without it. */
  format?: (value: any, row: T) => string
  /** Clicking the header sorts by it. A function compares two rows, for an order of its own. */
  sortable?: boolean | ((a: T, b: T) => number)
  /** Of the header and the cells. @default 'end' for numbers, 'start' for the rest */
  align?: TableAlign
  /** A number or any CSS length. */
  width?: number | string
  /** Narrowest it can be made by dragging its edge, in pixels. @default 48 */
  minWidth?: number
  /** Widest it can be made by dragging its edge, in pixels. */
  maxWidth?: number
  /** Stays at a side while the others scroll. Comes first or last there. */
  fixed?: TableFixed
  /** Not shown, also not as a card. */
  hidden?: boolean
  /** Long text wraps in place of staying on one line. */
  wrap?: boolean
  /** Text of a tooltip on an icon beside the header, to say what it means. */
  description?: string
  /** Not in a card, which has less room. */
  hideInCard?: boolean
  /** Cannot be dragged to another place. */
  reorderable?: boolean
  /** Its edge cannot be dragged. */
  resizable?: boolean
  /** The search of the toolbar looks in it. `false` for a column of numbers or of icons. @default true */
  searchable?: boolean
  /** `false`: it cannot be hidden in the Columns menu. @default true */
  hideable?: boolean
  /** Extra classes for its cells. */
  class?: string
  /** Extra classes for its header. */
  headerClass?: string
}

/** Named parts that accept extra classes through the `ui` prop. */
export type TableSlots = {
  /** Around the toolbar, the table and the footer. `class` goes here too. */
  root?: string
  /** What scrolls, with `maxHeight` also up and down. */
  scroller?: string
  /** The `<table>`. */
  table?: string
  /** The row of headers. */
  thead?: string
  /** A header. */
  th?: string
  /** What is in a header: its name or sort button, and the info button. */
  thContent?: string
  /** The name of a column, in its header or its sort button. */
  thLabel?: string
  /** The sort button in a header. */
  sort?: string
  /** The arrow of `sort`. */
  sortIcon?: string
  /** The place of a column in a sort by more than one. */
  sortPlace?: string
  /** The button with a column's description. */
  info?: string
  /** The handle that moves a column. */
  move?: string
  /** A row with its expanded part. Every row has one, which is a card below `stack`. */
  body?: string
  /** A row of values. */
  tr?: string
  /** A cell of values. */
  td?: string
  /** Around the value of a cell. */
  cell?: string
  /** The text of a value without a slot. */
  value?: string
  /** The name of a value in a card. */
  cardLabel?: string
  /** The checkbox or the button to expand. */
  control?: string
  /** The checkboxes, of the header and of the rows. */
  checkbox?: string
  /** The button that expands a row. */
  expand?: string
  /** The arrow of `expand`. */
  expandIcon?: string
  /** The row below one that is expanded. */
  expanded?: string
  /** Its row. */
  expandedRow?: string
  /** What opens and closes. */
  expandedFrame?: string
  /** Clips what is inside while it opens. */
  expandedInner?: string
  /** Around the `expanded` slot. */
  expandedContent?: string
  /** The row with `emptyText`. */
  empty?: string
  /** The `<tbody>` of `empty`. */
  emptyBody?: string
  /** The row of `empty`. */
  emptyRow?: string
  /** The empty state in it. */
  emptyState?: string
  /** The empty cells above and below the rows in view, as high as those not drawn. */
  spacer?: string
  /** Stands in for a value while it is loading. */
  skeleton?: string
  /** The bar at the top while it is loading. */
  progress?: string
  /** Below the table, with the pagination. */
  footer?: string
  /** The pagination in the footer. */
  pagination?: string
  /** The line that shows where a dragged column goes. */
  dropLine?: string
  /** The name of a column being dragged, beside the pointer. */
  dragLabel?: string
  /** The edge of a header that changes its width. */
  resizer?: string
  /** The bar above the table: search, filters and actions, or what to do with the selected rows. */
  toolbar?: string
  /** The toolbar while no rows are selected. */
  tools?: string
  /** The search field of the toolbar. */
  search?: string
  /** How many results, in the toolbar. */
  results?: string
  /** The end of the toolbar: the columns menu and `toolbar-actions`. */
  toolbarEnd?: string
  /** The toolbar while rows are selected. */
  bulk?: string
  /** How many are selected, in it. */
  bulkCount?: string
  /** Around the `bulk-actions` slot. */
  bulkActions?: string
  /** The button that clears the selection. */
  bulkClear?: string
} & PrefixedSlots<'selectEvery', ButtonSlots>
& PrefixedSlots<'bulkClear', ButtonSlots>
& PrefixedSlots<'search', FieldSlots>
& PrefixedSlots<'columnsMenu', MenuSlots>
& PrefixedSlots<'columnsButton', ButtonSlots>
& PrefixedSlots<'headerCheckbox', ChoiceSlots>
& PrefixedSlots<'rowCheckbox', ChoiceSlots>
& PrefixedSlots<'tooltip', TooltipSlots>
& PrefixedSlots<'skeleton', SkeletonSlots>
& PrefixedSlots<'emptyState', EmptyStateSlots>
& PrefixedSlots<'progress', ProgressBarSlots>
& PrefixedSlots<'pagination', PaginationSlots>
/** The press feedback of the button that opens a row: `expandRipple`, `expandRippleWave`. */
& PrefixedSlots<'expandRipple', RippleSlots>

export interface TableProps<T extends TableRow = TableRow> {
  /** The rows. With `server` only those of the page that is shown. */
  rows?: T[] | null
  /** What is shown of the rows, in order. */
  columns?: TableColumn<T>[]
  /** Columns it is sorted by, the first one first. Use `v-model:sort`. @default [] */
  sort?: TableSort[]
  /** The page that is shown, from 1, with `pageSize`. Use `v-model:page`. @default 1 */
  page?: number
  /** Keys of the rows that are selected. Use `v-model:selected`. @default [] */
  selected?: TableKey[]
  /** Keys of the rows that are expanded. Use `v-model:expanded`. @default [] */
  expanded?: TableKey[]
  /** Keys of the columns in the order someone dragged them to. Use `v-model:order`. */
  order?: string[]
  /** Widths in pixels that someone dragged columns to, by key. Use `v-model:widths`. */
  widths?: Record<string, number>
  /** What tells rows apart, for selection, expansion and Vue: a field or a function. @default 'id' */
  rowKey?: string | ((row: T) => TableKey)
  /** Name of the table for screen readers. */
  label?: string
  /** Every column can be sorted, unless it says otherwise. @default false */
  sortable?: boolean
  /** Shift and a click sort by more than one column. @default false */
  multiSort?: boolean
  /** A sorted column goes back and forth between up and down, and is never unsorted. @default false */
  mustSort?: boolean
  /** Rows on a page. Without it there are no pages. Use `v-model:page-size`. */
  pageSize?: number
  /** Choices for `pageSize`, in a select below. */
  pageSizes?: number[]
  /** The rows come from a server, sorted and of the page that is shown. The table only says which: see `sort`, `page` and `pageSize`. */
  server?: boolean
  /** How many rows there are on all pages together, with `server`. */
  total?: number
  /** With `server`, sorting and other pages wait while `loading`, so clicks do not send one request after another. @default true */
  lockWhileLoading?: boolean
  /** A checkbox in each row. Use `v-model:selected`. */
  selectable?: boolean | TableSelectable
  /**
   * Every row that matches is selected, also those of other pages, which with `server` the table
   * has no keys of. Offered once the whole page is selected. Use `v-model:all-selected`.
   * @default false
   */
  allSelected?: boolean
  /** What the search of the toolbar looks for. Use `v-model:search`. Without `server` the table finds the rows itself. @default '' */
  search?: string
  /** A search field in the toolbar. It looks in the text of every column that is shown, unless the column says `searchable: false`. */
  searchable?: boolean
  /** @default 'Search' */
  searchPlaceholder?: string
  /** A Columns menu in the toolbar, to hide and show columns. Use `v-model:hidden-columns`. */
  columnPicker?: boolean
  /** Keys of the columns that are hidden. Not set, those that say `hidden` are. Use `v-model:hidden-columns`. */
  hiddenColumns?: string[]
  /** Name of the Columns menu. @default 'Columns' */
  columnsLabel?: string
  /** What the toolbar says of the rows while nothing else is in it. @default `${count} results` */
  resultsText?: (count: number) => string
  /** How many rows are selected, in the toolbar. `all` with `allSelected`. @default `${count} selected`, `All ${count} selected` */
  selectedText?: (count: number, all: boolean) => string
  /** The button that selects every row that matches. @default `Select all ${count}` */
  selectAllText?: (count: number) => string
  /** @default 'Clear selection' */
  clearSelectionLabel?: string
  /** Which rows can be selected. @default all */
  rowSelectable?: (row: T) => boolean
  /** Which rows have something to expand, with the `expanded` slot. @default all */
  rowExpandable?: (row: T) => boolean
  /** Columns can be dragged to another place. Use `v-model:order` to keep it. */
  reorderable?: boolean
  /** The edges of the headers can be dragged. Use `v-model:widths` to keep them. */
  resizable?: boolean
  /** Only the rows in view are in the page, for many thousands. Needs `maxHeight`, and then all columns are as wide as on the first rows. */
  virtual?: boolean
  /** Scrolls up and down from this height, with the header staying at the top. A number or any CSS length. */
  maxHeight?: number | string
  /** Below this width every row is a card, its values below each other. `false` never. @default 'lg' */
  stack?: TableStack | false
  /** Space in the rows, and their text: `xs` 32px rows with 12px text, up to `xl` 60px rows with 16px text. @default 'md' */
  size?: TableSize
  /** Every other row has a tint. */
  striped?: boolean
  /** New rows are on their way. A bar shows it, and without rows the cells are skeletons. */
  loading?: boolean
  /** Title of the empty state in the table when there are no rows. The `empty` slot replaces it all. @default 'No data' */
  emptyText?: string
  /** Below `emptyText`, smaller: why there are no rows, or what brings them. */
  emptyDescription?: string
  /** Name of the checkbox of a row. @default 'Select row' */
  selectLabel?: string
  /** Name of the checkbox of all rows. @default 'Select all' */
  selectAllLabel?: string
  /** Name of the button that expands a row. @default 'Expand row' */
  expandLabel?: string
  /** Text before the sort buttons in a card, and name of the button that moves a column. @default 'Sort by' */
  sortLabel?: string
  /** Name of the button that moves a column, with its label after it. @default 'Move' */
  moveLabel?: string
  /** Name of the edge of a header, with its label after it. @default 'Resize' */
  resizeLabel?: string
  /** Name of the `description` button. @default 'About this' */
  infoLabel?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: TableSlots
}
