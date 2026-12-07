<script setup lang="ts" generic="T extends TableRow">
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
import type { TableAlign, TableColumn, TableFixed, TableKey, TableProps, TableRow, TableSort } from './table'
import { useVirtualizer } from '@tanstack/vue-virtual'
import { useResizeObserver } from '@vueuse/core'
import { computed, getCurrentInstance, inject, nextTick, onMounted, ref, useSlots, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { toLength } from '../../utils/length'
import { pageCount } from '../../utils/pagination'
import { cellValue, moveColumn, nextSort, orderColumns, rowKeyOf, sortRows } from '../../utils/table'
import { forwardUi } from '../../utils/ui'
import MButton from '../button/Button.vue'
import { CARD } from '../card/context'
import MCheckbox from '../checkbox/Checkbox.vue'
import MEmptyState from '../empty-state/EmptyState.vue'
import MIcon from '../icon/Icon.vue'
import MMenu from '../menu/Menu.vue'
import MPagination from '../pagination/Pagination.vue'
import MProgressBar from '../progress-bar/ProgressBar.vue'
import MRipple from '../ripple/Ripple.vue'
import MSkeleton from '../skeleton/Skeleton.vue'
import MTextField from '../text-field/TextField.vue'
import MTooltip from '../tooltip/Tooltip.vue'
import { tableMaterial } from './table.material'
import { tableNormal } from './table.normal'

const _props = withDefaults(defineProps<TableProps<T>>(), {
  rowKey: 'id',
  lockWhileLoading: true,
  stack: 'lg',
  emptyText: 'No data',
  selectLabel: 'Select row',
  selectAllLabel: 'Select all',
  expandLabel: 'Expand row',
  sortLabel: 'Sort by',
  moveLabel: 'Move',
  resizeLabel: 'Resize',
  infoLabel: 'About this',
  searchPlaceholder: 'Search',
  columnsLabel: 'Columns',
  clearSelectionLabel: 'Clear selection',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A row was clicked, or Enter was pressed on it. Not for clicks on a button, a link or a field in it. */
  rowClick: [row: T, event: MouseEvent | KeyboardEvent]
}>()
defineSlots<{
  /** Replaces the value of a column, such as `#cell-status`. */
  [cell: `cell-${string}`]: ((props: { row: T, value: any, column: TableColumn<T>, index: number, selected: boolean, expanded: boolean }) => unknown) | undefined
  /** Replaces the label of a column, such as `#header-status`. */
  [header: `header-${string}`]: ((props: { column: TableColumn<T>, sort?: TableSort }) => unknown) | undefined
  /** Below a row that is expanded. A button to expand is in each row once this is given. */
  'expanded'?: (props: { row: T, index: number }) => unknown
  /** Replaces the empty state, such as with an `MEmptyState` of your own. */
  'empty'?: () => unknown
  /** Buttons in the empty state, below `emptyDescription`: what can be done about it. */
  'empty-actions'?: () => unknown
  /** At the start of the footer, such as what to do with the selected rows. */
  'footer'?: (props: { selected: TableKey[], total: number, page: number, pages: number }) => unknown
  /** The start of the toolbar above the table, such as `MFilters`. Without it the toolbar says how many rows there are. */
  'toolbar'?: (props: { total: number }) => unknown
  /** The end of the toolbar, such as Export or New. */
  'toolbar-actions'?: () => unknown
  /**
   * What to do with the selected rows. Once rows are selected the toolbar is these, how many,
   * and Clear selection. `all` is `allSelected`: every row that matches, also those not loaded.
   */
  'bulk-actions'?: (props: { selected: TableKey[], all: boolean, count: number, clear: () => void }) => unknown
}>()
const slots = useSlots()
// Columns it is sorted by, the first one first.
const sort = defineModel<TableSort[]>('sort', {
  default: () => [],
})
// The page that is shown, from 1.
const page = defineModel<number>('page', { default: 1 })
// Rows on a page.
const pageSize = defineModel<number | undefined>('pageSize')
// Keys of the selected rows.
const selected = defineModel<TableKey[]>('selected', {
  default: () => [],
})
// Keys of the expanded rows.
const expanded = defineModel<TableKey[]>('expanded', {
  default: () => [],
})
// Keys of the columns in the order someone dragged them to.
const order = defineModel<string[] | undefined>('order')
// Every row that matches is selected, also those of other pages.
const allSelected = defineModel<boolean>('allSelected', { default: false })
// What the search of the toolbar looks for.
const search = defineModel<string>('search', { default: '' })
// Keys of the columns that are hidden.
const hiddenColumns = defineModel<string[] | undefined>('hiddenColumns')
// Widths in pixels that someone gave columns, by key.
const widths = defineModel<Record<string, number>>('widths', {
  default: () => ({}),
})

const props = useDefaults(_props, 'MTable')
const { motionAttr, animationDisabled } = useMotionSetting(props)
const context = useMuzContext()
const card = inject(CARD, undefined)
const recipe = useThemeRecipe({ material: tableMaterial, normal: tableNormal })
const size = computed(() => props.size ?? card?.size.value ?? 'md')
const ui = computed(() => recipe.value({ size: size.value, stack: !!props.stack }))
const part = (name: keyof NonNullable<TableProps['ui']>): string | undefined => props.ui?.[name]
/** The parts of a component inside, under a prefix; without its root when this one's part of that name is its class. */
function inner<S extends object>(prefix: string, ownRoot = false): S | undefined {
  const forwarded = forwardUi<S>(props.ui, prefix)
  return ownRoot
    ? { ...forwarded, root: undefined } as S
    : forwarded
}
const selectEveryUi = computed(() => inner<ButtonSlots>('selectEvery'))
const bulkClearUi = computed(() => inner<ButtonSlots>('bulkClear', true))
const searchUi = computed(() => inner<FieldSlots>('search', true))
const columnsMenuUi = computed(() => inner<MenuSlots>('columnsMenu'))
const columnsButtonUi = computed(() => inner<ButtonSlots>('columnsButton'))
const headerCheckboxUi = computed(() => inner<ChoiceSlots>('headerCheckbox'))
const rowCheckboxUi = computed(() => inner<ChoiceSlots>('rowCheckbox'))
const tooltipUi = computed(() => inner<TooltipSlots>('tooltip'))
const skeletonUi = computed(() => inner<SkeletonSlots>('skeleton', true))
const expandRippleUi = computed(() => inner<RippleSlots>('expandRipple'))
const emptyStateUi = computed(() => inner<EmptyStateSlots>('emptyState', true))
const progressUi = computed(() => inner<ProgressBarSlots>('progress', true))
const paginationUi = computed(() => inner<PaginationSlots>('pagination', true))

// ── Rows ──────────────────────────────────────────────────────────────────────────────────

function isHidden(column: TableColumn<T>): boolean {
  return hiddenColumns.value
    ? hiddenColumns.value.includes(column.key)
    : !!column.hidden
}
const columns = computed(() => (props.columns ?? []).filter(column => !isHidden(column)))
/** The text of a cell, as it is shown, for the search. */
function cellText(row: T, column: TableColumn<T>): string {
  const value = cellValue(row, column)
  return column.format
    ? column.format(value, row)
    : value === null || value === undefined
      ? ''
      : String(value)
}
/** Rows the search finds, in the columns that are shown. The server finds its own. */
const all = computed<T[]>(() => {
  const rows = props.rows ?? []
  const query = search.value.trim().toLocaleLowerCase(context.locale.value)
  if (props.server || !query)
    return rows
  const searched = columns.value.filter(column => column.searchable !== false)
  return rows.filter(row => searched.some(column => cellText(row, column).toLocaleLowerCase(context.locale.value).includes(query)))
})
function isSortable(column: TableColumn<T>): boolean {
  return column.sortable === undefined
    ? !!props.sortable
    : column.sortable !== false
}
const sorted = computed(() => props.server
  ? all.value
  : sortRows(all.value, sort.value, columns.value, context.locale.value))
const total = computed(() => props.server
  ? props.total ?? all.value.length
  : all.value.length)
const pages = computed(() => pageSize.value
  ? pageCount(total.value, pageSize.value)
  : 1)
const paged = computed(() => {
  if (props.server || !pageSize.value)
    return sorted.value
  const start = (Math.min(page.value, pages.value) - 1) * pageSize.value
  return sorted.value.slice(start, start + pageSize.value)
})
const keyOf = (row: T, index: number): TableKey => rowKeyOf(row, index, props.rowKey)
const entries = computed(() => paged.value.map((row, index) => ({
  row,
  index,
  key: keyOf(row, index),
})))

// What is found starts on the first page.
watch(search, () => {
  if (pageSize.value)
    page.value = 1
})

// A page that is gone after the rows changed is the last one that is there.
watch(pages, (count) => {
  if (pageSize.value && page.value > count && (!props.server || props.total !== undefined))
    page.value = count
})

// ── Columns ───────────────────────────────────────────────────────────────────────────────

/** See `freeze`. */
const isFrozen = ref(false)
const frozenWidths = ref<Record<string, number>>({})

interface Cell {
  /** A column's key, or `$select`, `$expand` and `$filler`. */
  id: string
  kind: 'select' | 'expand' | 'data' | 'filler'
  column?: TableColumn<T>
  fixed?: TableFixed
  /** The last of those at the start, or the first of those at the end, which casts a shadow. */
  edge?: boolean
}

const hasSelect = computed(() => !!props.selectable)
const isMultiple = computed(() => props.selectable === true || props.selectable === 'multiple')
const hasExpand = computed(() => !!slots.expanded)
const ordered = computed(() => orderColumns(columns.value, order.value))

/** Fixed columns first and last, with the space that is left over before those at the end. */
const cells = computed<Cell[]>(() => {
  const start = ordered.value.filter(column => column.fixed === 'start')
  const end = ordered.value.filter(column => column.fixed === 'end')
  const middle = ordered.value.filter(column => !column.fixed)
  // The checkbox and the arrow stay with the columns at the start.
  const controlFixed = start.length ? 'start' as const : undefined
  const list: Cell[] = [
    ...hasSelect.value
      ? [
          { id: '$select', kind: 'select' as const, fixed: controlFixed },
        ]
      : [],
    ...hasExpand.value
      ? [
          { id: '$expand', kind: 'expand' as const, fixed: controlFixed },
        ]
      : [],
    ...start.map(column => ({
      id: column.key,
      kind: 'data' as const,
      column,
      fixed: 'start' as const,
    })),
    ...middle.map(column => ({ id: column.key, kind: 'data' as const, column })),
    ...isFrozen.value
      ? [
          { id: '$filler', kind: 'filler' as const },
        ]
      : [],
    ...end.map(column => ({
      id: column.key,
      kind: 'data' as const,
      column,
      fixed: 'end' as const,
    })),
  ]
  const lastStart = list.findLastIndex(cell => cell.fixed === 'start')
  const firstEnd = list.findIndex(cell => cell.fixed === 'end')
  return list.map((cell, index) => index === lastStart || index === firstEnd
    ? { ...cell, edge: true }
    : cell)
})
const dataCells = computed(() => cells.value.filter(cell => cell.kind === 'data'))
const span = computed(() => cells.value.length)

/** Numbers are at the end, so their places are below each other. */
const alignOf = computed(() => {
  const result: Record<string, TableAlign> = {}
  for (const column of columns.value) {
    if (column.align) {
      result[column.key] = column.align
      continue
    }
    const first = all.value.map(row => cellValue(row, column)).find(value => value !== null && value !== undefined && value !== '')
    result[column.key] = typeof first === 'number'
      ? 'end'
      : 'start'
  }
  return result
})
const ALIGN_CLASS: Record<TableAlign, string> = { start: 'text-start', center: 'text-center', end: 'text-end' }
/** Where a skeleton's bar goes in its cell, as the text would. */
const SKELETON_SHIFT: Record<TableAlign, string> = { start: '', center: 'mx-auto', end: 'ms-auto' }

const numbers = computed(() => new Intl.NumberFormat(context.locale.value))
const dates = computed(() => new Intl.DateTimeFormat(context.locale.value, { dateStyle: 'medium' }))
function textOf(row: T, column: TableColumn<T>): string {
  const value = cellValue(row, column)
  if (column.format)
    return column.format(value, row)
  if (value === null || value === undefined || value === '')
    return '-'
  if (typeof value === 'number') {
    return Number.isFinite(value)
      ? numbers.value.format(value)
      : '-'
  }
  if (value instanceof Date) {
    return Number.isNaN(value.getTime())
      ? '-'
      : dates.value.format(value)
  }
  return String(value)
}

// ── Widths ────────────────────────────────────────────────────────────────────────────────

const root = useTemplateRef<HTMLElement>('root')
const bulk = useTemplateRef<HTMLElement>('bulk')
const scroller = useTemplateRef<HTMLElement>('scroller')
const tableEl = useTemplateRef<HTMLElement>('table')
const headers = new Map<string, HTMLElement>()
function headerRef(id: string, el: unknown): void {
  if (el instanceof HTMLElement)
    headers.set(id, el)
  else
    headers.delete(id)
}
/** Widths of the headers as the browser made them, for the offsets of fixed columns. */
const measured = ref<Record<string, number>>({})
function measure(): void {
  const next: Record<string, number> = {}
  for (const [id, el] of headers)
    next[id] = el.getBoundingClientRect().width
  measured.value = next
}
useResizeObserver(tableEl, measure)

/**
 * Dragged edges and virtual rows need columns that keep their width: the content of rows that
 * come and go would change it. They begin as the browser lays out the first rows, and the space
 * that is left over is an empty column, so a narrower column does not make the others wider.
 */
const wantsFrozen = computed(() => !!(props.resizable || props.virtual))
/** A card has no columns to measure. */
const isStacked = (): boolean => !!tableEl.value && getComputedStyle(tableEl.value).display === 'block'
async function freeze(): Promise<void> {
  if (!wantsFrozen.value) {
    isFrozen.value = false
    return
  }
  isFrozen.value = false
  await nextTick()
  if (!tableEl.value || isStacked())
    return
  measure()
  frozenWidths.value = { ...measured.value }
  isFrozen.value = true
}
watch([
  wantsFrozen,
  () => columns.value.map(column => column.key).join(' '),
], freeze)
// One that was a card when it was first laid out is measured once it is a table.
useResizeObserver(root, () => {
  if (wantsFrozen.value && !isFrozen.value && !isStacked())
    freeze()
})

const CONTROL = 'var(--mz-table-control)'
function declaredWidth(cell: Cell, index: number): string | undefined {
  if (cell.kind === 'select' || cell.kind === 'expand') {
    return index === 0
      ? `calc(${CONTROL} + var(--mz-table-inset))`
      : CONTROL
  }
  if (cell.kind !== 'data')
    return undefined
  const given = widths.value[cell.id]
  return given === undefined
    ? toLength(cell.column!.width)
    : `${given}px`
}
function widthOf(cell: Cell, index: number): string | undefined {
  if (cell.kind === 'filler')
    return undefined
  if (isFrozen.value && cell.kind === 'data')
    return `${widths.value[cell.id] ?? frozenWidths.value[cell.id] ?? 120}px`
  return declaredWidth(cell, index)
}
const tableStyle = computed(() => {
  if (!isFrozen.value)
    return undefined
  const sum = cells.value.reduce((total, cell) => total + (cell.kind === 'data'
    ? widths.value[cell.id] ?? frozenWidths.value[cell.id] ?? 120
    : frozenWidths.value[cell.id] ?? 0), 0)
  return { tableLayout: 'fixed' as const, width: `max(100%, ${sum}px)` }
})

/** How far a fixed column is from its side: the widths of those before it. Declared widths until they are measured, so the server has them. */
const offsets = computed(() => {
  const result: Record<string, string> = {}
  const list = cells.value
  for (const side of ['start', 'end'] as const) {
    const before: string[] = []
    const indices = list.map((_, index) => index)
    for (const index of side === 'start'
      ? indices
      : indices.reverse()) {
      const cell = list[index]!
      if (cell.fixed !== side)
        continue
      result[cell.id] = before.length
        ? `calc(${before.join(' + ')})`
        : '0px'
      const width = measured.value[cell.id]
      before.push(width === undefined
        ? declaredWidth(cell, index) ?? '0px'
        : `${width}px`)
    }
  }
  return result
})
function cellStyle(cell: Cell): Record<string, string> | undefined {
  if (!cell.fixed)
    return undefined
  return cell.fixed === 'start'
    ? { insetInlineStart: offsets.value[cell.id]! }
    : { insetInlineEnd: offsets.value[cell.id]! }
}
function pinClass(cell: Cell, head: boolean): (string | false | undefined)[] {
  if (!cell.fixed)
    return []
  return [
    head ? 'z-3' : 'sticky z-1',
    // A shadow on the side where rows scroll under it, once they do.
    cell.edge && 'after:pointer-events-none after:absolute after:inset-y-0 after:w-3 after:from-scrim/8 after:to-transparent after:opacity-0 after:transition-opacity after:motion-150 stacked:after:hidden',
    cell.edge && cell.fixed === 'start' && 'after:-end-3 after:bg-linear-to-r rtl:after:bg-linear-to-l group-data-scrolled-start/table:after:opacity-100',
    cell.edge && cell.fixed === 'end' && 'after:-start-3 after:bg-linear-to-l rtl:after:bg-linear-to-r group-data-scrolled-end/table:after:opacity-100',
  ]
}

const scrolled = ref({ start: false, end: false })
function onScroll(): void {
  const el = scroller.value
  if (!el)
    return
  // Negative to the left in a page from right to left.
  const from = Math.abs(el.scrollLeft)
  scrolled.value = { start: from > 0.5, end: from + el.clientWidth < el.scrollWidth - 0.5 }
}
useResizeObserver(scroller, onScroll)

/** The click that ends a drag does not sort. */
let justDragged = false

// ── Sorting ───────────────────────────────────────────────────────────────────────────────

function sortOf(key: string): { entry: TableSort, place: number } | undefined {
  const place = sort.value.findIndex(entry => entry.key === key)
  return place < 0
    ? undefined
    : { entry: sort.value[place]!, place }
}
/** A server is still answering the last change. Controls keep focus, and changes wait. */
const isLocked = computed(() => !!props.server && !!props.loading && props.lockWhileLoading)
function setPage(value: number): void {
  if (!isLocked.value)
    page.value = value
}
function setPageSize(value: number): void {
  if (!isLocked.value)
    pageSize.value = value
}
function toggleSort(column: TableColumn<T>, event?: MouseEvent): void {
  if (justDragged || isLocked.value)
    return
  sort.value = nextSort(sort.value, column.key, { multi: props.multiSort && !!event?.shiftKey, must: props.mustSort })
  // Another order begins at the beginning.
  if (page.value !== 1)
    page.value = 1
}
function ariaSort(column: TableColumn<T>): 'ascending' | 'descending' | undefined {
  const found = sortOf(column.key)
  if (!found || found.place > 0)
    return undefined
  return found.entry.direction === 'asc'
    ? 'ascending'
    : 'descending'
}
const hasSortable = computed(() => columns.value.some(isSortable))

// ── Selection and expansion ───────────────────────────────────────────────────────────────

const selectedSet = computed(() => new Set(selected.value))
const canSelect = (row: T): boolean => props.rowSelectable?.(row) ?? true
const canExpand = (row: T): boolean => props.rowExpandable?.(row) ?? true
function toggleSelect(row: T, key: TableKey, value = !selectedSet.value.has(key)): void {
  if (!canSelect(row))
    return
  if (!isMultiple.value) {
    selected.value = value
      ? [key]
      : []
  }
  else {
    selected.value = value
      ? [...selected.value, key]
      : selected.value.filter(entry => entry !== key)
  }
}
const pageSelectable = computed(() => entries.value.filter(entry => canSelect(entry.row)).map(entry => entry.key))
const allState = computed(() => {
  const count = pageSelectable.value.filter(key => selectedSet.value.has(key)).length
  return count === 0
    ? false
    : count === pageSelectable.value.length
      ? true
      : 'some' as const
})
/** Selected rows, as the toolbar counts them: all that match with `allSelected`. */
const selectedCount = computed(() => allSelected.value
  ? total.value
  : selected.value.length)
/** Every row that can be selected, of every page. Known without `server` only. */
const allSelectable = computed(() => sorted.value
  .map((row, index) => ({
    row,
    key: keyOf(row, index),
  }))
  .filter(entry => canSelect(entry.row))
  .map(entry => entry.key))
/** Once the page is selected, the rest can be: those of other pages, or with `server` every one that matches. */
const canSelectEvery = computed(() => isMultiple.value && !allSelected.value && allState.value === true && (props.server
  ? total.value > selected.value.length
  : allSelectable.value.some(key => !selectedSet.value.has(key))))
const everyCount = computed(() => props.server
  ? total.value
  : allSelectable.value.length)
function selectEvery(): void {
  if (props.server) {
    allSelected.value = true
    return
  }
  selected.value = [
    ...new Set([
      ...selected.value,
      ...allSelectable.value,
    ]),
  ]
}
function clearSelection(): void {
  const hadFocus = !!bulk.value?.contains(document.activeElement)
  allSelected.value = false
  selected.value = []
  // The bar that had focus is gone: the checkbox of all rows takes it.
  if (hadFocus)
    nextTick(() => root.value?.querySelector<HTMLElement>('thead input[type="checkbox"]')?.focus())
}
// A row that is no longer selected means not all of them are.
watch(() => selected.value.length, (count, before) => {
  if (allSelected.value && (count < before || count === 0))
    allSelected.value = false
})

/** All of the page, or none of it. Those on other pages stay as they are. */
function toggleAll(): void {
  const keys = new Set(pageSelectable.value)
  selected.value = allState.value === true
    ? selected.value.filter(key => !keys.has(key))
    : [
        ...selected.value,
        ...pageSelectable.value.filter(key => !selectedSet.value.has(key)),
      ]
}

const expandedSet = computed(() => new Set(expanded.value))
/** Rows that were open once keep their content, so it can fold away. */
const opened = ref(new Set<TableKey>())
watch(expanded, keys => keys.forEach(key => opened.value.add(key)), { immediate: true })
function toggleExpand(row: T, key: TableKey, value = !expandedSet.value.has(key)): void {
  if (!canExpand(row))
    return
  expanded.value = value
    ? [...expanded.value, key]
    : expanded.value.filter(entry => entry !== key)
}

// ── Virtual rows ──────────────────────────────────────────────────────────────────────────

const mounted = ref(false)
onMounted(() => {
  mounted.value = true
  onScroll()
  freeze()
})
/** The server and the first render have the first rows, as they know no height. */
const isVirtual = computed(() => !!props.virtual && mounted.value)
const ESTIMATE = {
  xs: 33,
  sm: 33,
  md: 45,
  lg: 53,
  xl: 61,
}
const headerHeight = ref(0)
const virtualizer = useVirtualizer<HTMLElement, HTMLElement>(computed(() => ({
  count: isVirtual.value ? entries.value.length : 0,
  getScrollElement: () => scroller.value,
  estimateSize: () => ESTIMATE[size.value],
  getItemKey: index => entries.value[index]?.key ?? index,
  overscan: 6,
  scrollMargin: headerHeight.value,
})))
const view = computed(() => {
  if (!props.virtual)
    return { entries: entries.value, before: 0, after: 0 }
  if (!isVirtual.value) {
    return {
      entries: entries.value.slice(0, 30),
      before: 0,
      after: 0,
    }
  }
  const items = virtualizer.value.getVirtualItems()
  const totalSize = virtualizer.value.getTotalSize()
  const first = items[0]
  const last = items.at(-1)
  return {
    // Rows can be gone since they were measured.
    entries: items.flatMap(item => entries.value[item.index] ?? []),
    before: first
      ? first.start - headerHeight.value
      : 0,
    after: last
      ? Math.max(0, totalSize - (last.end - headerHeight.value))
      : 0,
  }
})
function measureRow(el: unknown): void {
  if (isVirtual.value && el instanceof HTMLElement)
    virtualizer.value.measureElement(el)
}
const thead = useTemplateRef<HTMLElement>('thead')
useResizeObserver(thead, (list) => {
  headerHeight.value = list[0]?.borderBoxSize?.[0]?.blockSize ?? thead.value?.offsetHeight ?? 0
})

// ── Rows that can be used ─────────────────────────────────────────────────────────────────

const instance = getCurrentInstance()
/** `@row-click` makes rows buttons. Without it a click selects, when that can be done. */
const isClickable = computed(() => !!instance?.vnode.props?.onRowClick)
const isInteractive = computed(() => isClickable.value || hasSelect.value || hasExpand.value)
const INTERACTIVE = 'a, button, input, select, textarea, label, summary, [role=button], [role=checkbox], [role=link], [role=menuitem], [contenteditable]'

function onRowClick(event: MouseEvent, row: T, key: TableKey): void {
  const row$ = event.currentTarget as HTMLElement
  const inner = (event.target as Element).closest(INTERACTIVE)
  if (inner && row$.contains(inner))
    return
  // Text that was selected was not a click on the row.
  if (window.getSelection()?.toString())
    return
  if (isClickable.value)
    emit('rowClick', row, event)
  else if (hasSelect.value)
    toggleSelect(row, key)
  else if (hasExpand.value)
    toggleExpand(row, key)
}

/** One row is in the order of Tab, the arrows move between them. */
const focusKey = ref<TableKey>()
const tabKey = computed(() => entries.value.some(entry => entry.key === focusKey.value)
  ? focusKey.value
  : entries.value[0]?.key)
async function focusRow(index: number): Promise<void> {
  const count = entries.value.length
  if (!count)
    return
  const target = Math.max(0, Math.min(count - 1, index))
  focusKey.value = entries.value[target]!.key
  if (isVirtual.value)
    virtualizer.value.scrollToIndex(target, { align: 'auto' })
  await nextTick()
  tableEl.value?.querySelector<HTMLElement>(`tr[data-mz-row="${target}"]`)?.focus()
}
function onRowKeydown(event: KeyboardEvent, row: T, key: TableKey, index: number): void {
  if (event.target !== event.currentTarget)
    return
  const rtl = getComputedStyle(event.currentTarget as Element).direction === 'rtl'
  const page$ = Math.max(1, Math.floor((scroller.value?.clientHeight ?? 400) / 44))
  const moves: Record<string, number> = {
    ArrowDown: index + 1,
    ArrowUp: index - 1,
    PageDown: index + page$,
    PageUp: index - page$,
    Home: 0,
    End: entries.value.length - 1,
  }
  if (event.key in moves) {
    event.preventDefault()
    focusRow(moves[event.key]!)
  }
  else if (event.key === 'Enter' && isClickable.value) {
    event.preventDefault()
    emit('rowClick', row, event)
  }
  else if (event.key === ' ' && hasSelect.value) {
    event.preventDefault()
    toggleSelect(row, key)
  }
  else if (hasExpand.value && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
    event.preventDefault()
    toggleExpand(row, key, (event.key === 'ArrowRight') !== rtl)
  }
}

// ── Moving columns ────────────────────────────────────────────────────────────────────────

/** Keys of all columns, hidden ones too, in the order they are in now. */
const allKeys = computed(() => orderColumns(props.columns ?? [], order.value).map(column => column.key))
const canMove = (column: TableColumn<T>): boolean => !!props.reorderable && column.reorderable !== false
/** Columns that a column can be moved among: those on the same side. */
const groupOf = (column: TableColumn<T>): TableColumn<T>[] => dataCells.value.map(cell => cell.column!).filter(other => other.fixed === column.fixed)

const announcement = ref('')
function place(column: TableColumn<T>, to: number): void {
  const group = groupOf(column).filter(other => other.key !== column.key)
  const at = Math.max(0, Math.min(to, group.length))
  const keys = allKeys.value.filter(key => key !== column.key)
  // Before the column that is at that place now, or after the last of the group.
  const index = at < group.length
    ? keys.indexOf(group[at]!.key)
    : keys.indexOf(group.at(-1)?.key ?? '') + 1
  const next = moveColumn(allKeys.value, column.key, index)
  if (next.join(' ') !== allKeys.value.join(' '))
    order.value = next
  announcement.value = `${column.label ?? column.key}: ${at + 1} / ${group.length + 1}`
}
function onMoveKeydown(event: KeyboardEvent, column: TableColumn<T>): void {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')
    return
  event.preventDefault()
  const rtl = getComputedStyle(event.currentTarget as Element).direction === 'rtl'
  const step = (event.key === 'ArrowRight') !== rtl
    ? 1
    : -1
  const index = groupOf(column).findIndex(other => other.key === column.key)
  place(column, index + step)
  nextTick(() => headers.get(column.key)?.querySelector<HTMLElement>('[data-mz-move]')?.focus())
}

interface Drag { column: TableColumn<T>, x: number, y: number, startX: number, active: boolean, to: number, line?: number }
const drag = ref<Drag>()
function onHeaderPointerdown(event: PointerEvent, column: TableColumn<T>): void {
  if (!canMove(column) || event.button !== 0 || (event.target as Element).closest('[data-mz-resizer]'))
    return
  drag.value = {
    column,
    x: event.clientX,
    y: event.clientY,
    startX: event.clientX,
    active: false,
    to: -1,
  }
  window.addEventListener('pointermove', onDragMove)
  window.addEventListener('pointerup', onDragEnd, { once: true })
  window.addEventListener('pointercancel', onDragEnd, { once: true })
}
function onDragMove(event: PointerEvent): void {
  const state = drag.value
  if (!state)
    return
  state.x = event.clientX
  state.y = event.clientY
  if (!state.active && Math.abs(event.clientX - state.startX) < 6)
    return
  state.active = true
  const rtl = !!root.value && getComputedStyle(root.value).direction === 'rtl'
  const group = groupOf(state.column)
  const rects = group.map(column => headers.get(column.key)!.getBoundingClientRect())
  // How many of the others are before the pointer.
  const others = group.map((column, index) => ({ column, rect: rects[index]! })).filter(({ column }) => column.key !== state.column.key)
  const to = others.filter(({ rect }) => rtl
    ? event.clientX < rect.left + rect.width / 2
    : event.clientX > rect.left + rect.width / 2).length
  state.to = to
  const base = root.value!.getBoundingClientRect()
  const scrollerRect = scroller.value!.getBoundingClientRect()
  const edge = to === 0
    ? (rtl ? others[0]?.rect.right : others[0]?.rect.left)
    : (rtl
        ? others[to - 1]!.rect.left
        : others[to - 1]!.rect.right)
  state.line = edge === undefined
    ? undefined
    : Math.min(Math.max(edge, scrollerRect.left), scrollerRect.right) - base.left
}
function onDragEnd(): void {
  window.removeEventListener('pointermove', onDragMove)
  const state = drag.value
  drag.value = undefined
  if (!state?.active)
    return
  // The click that ends a drag does not sort.
  justDragged = true
  setTimeout(() => (justDragged = false))
  if (state.to >= 0)
    place(state.column, state.to)
}
const dropLineStyle = computed(() => drag.value?.active && drag.value.line !== undefined
  ? { left: `${drag.value.line}px`, height: `${headerHeight.value || 40}px` }
  : undefined)

// ── Resizing columns ──────────────────────────────────────────────────────────────────────

const canResize = (column: TableColumn<T>): boolean => !!props.resizable && column.resizable !== false
const resizing = ref<string>()
const clampWidth = (column: TableColumn<T>, width: number): number => Math.round(Math.min(column.maxWidth ?? Infinity, Math.max(column.minWidth ?? 48, width)))
const currentWidth = (column: TableColumn<T>): number => widths.value[column.key] ?? measured.value[column.key] ?? 120
function setWidth(column: TableColumn<T>, width: number): void {
  widths.value = {
    ...widths.value,
    [column.key]: clampWidth(column, width),
  }
}
function onResizeDown(event: PointerEvent, column: TableColumn<T>): void {
  if (event.button !== 0)
    return
  event.preventDefault()
  const el = event.currentTarget as HTMLElement
  el.setPointerCapture?.(event.pointerId)
  const rtl = getComputedStyle(el).direction === 'rtl'
  const start = currentWidth(column)
  const from = event.clientX
  resizing.value = column.key
  const move = (next: PointerEvent): void => setWidth(column, start + (next.clientX - from) * (rtl
    ? -1
    : 1))
  const up = (): void => {
    resizing.value = undefined
    el.removeEventListener('pointermove', move)
  }
  el.addEventListener('pointermove', move)
  el.addEventListener('pointerup', up, { once: true })
  el.addEventListener('pointercancel', up, { once: true })
}
function onResizeKeydown(event: KeyboardEvent, column: TableColumn<T>): void {
  const rtl = getComputedStyle(event.currentTarget as Element).direction === 'rtl'
  const step = event.shiftKey ? 64 : 16
  const by: Record<string, number> = {
    ArrowRight: rtl
      ? -step
      : step,
    ArrowLeft: rtl
      ? step
      : -step,
  }
  if (event.key in by) {
    event.preventDefault()
    setWidth(column, currentWidth(column) + by[event.key]!)
  }
}
/** Back to the width of the content. */
function resetWidth(column: TableColumn<T>): void {
  const { [column.key]: _, ...rest } = widths.value
  widths.value = rest
  freeze()
}

// ── Loading ───────────────────────────────────────────────────────────────────────────────

const isSkeleton = computed(() => !!props.loading && !entries.value.length)
const skeletonRows = computed(() => Math.min(pageSize.value ?? 5, 10))
/** A width for each cell of a skeleton, so they do not look like a grid of bricks. */
const SKELETON_WIDTHS = [
  'w-[70%]',
  'w-[45%]',
  'w-[60%]',
  'w-[35%]',
  'w-[55%]',
]
const isEmpty = computed(() => !props.loading && !entries.value.length)
/** Pagination buttons stay small beside the rows: 28px up to `md`. */
const PAGINATION_SIZE = {
  xs: 'xs',
  sm: 'xs',
  md: 'xs',
  lg: 'sm',
  xl: 'md',
} as const
const paginationSize = computed(() => PAGINATION_SIZE[size.value])
const hasFooter = computed(() => !!pageSize.value || !!slots.footer)

// ── Toolbar ───────────────────────────────────────────────────────────────────────────────

const hasToolbar = computed(() => !!(slots.toolbar || slots['toolbar-actions'] || slots['bulk-actions'] || props.searchable || props.columnPicker))
/** Rows are selected and there is something to do with them: the toolbar is that now. */
const isBulk = computed(() => !!slots['bulk-actions'] && selectedCount.value > 0)
const formatCount = (count: number): string => count.toLocaleString(context.locale.value)
const resultsLabel = computed(() => props.resultsText
  ? props.resultsText(total.value)
  : `${formatCount(total.value)} ${total.value === 1
    ? 'result'
    : 'results'}`)
/** Every row that matches is selected: by `allSelected`, or one by one without `server`. */
const isEvery = computed(() => allSelected.value || (!props.server && allSelectable.value.length > 1 && allSelectable.value.every(key => selectedSet.value.has(key))))
const selectedLabel = computed(() => props.selectedText
  ? props.selectedText(selectedCount.value, isEvery.value)
  : isEvery.value
    ? `All ${formatCount(selectedCount.value)} selected`
    : `${formatCount(selectedCount.value)} selected`)
const selectEveryLabel = computed(() => props.selectAllText
  ? props.selectAllText(everyCount.value)
  : `Select all ${formatCount(everyCount.value)}`)
/** Said once rows are selected, and again when their number changes. */
const selectionAnnouncement = computed(() => isBulk.value
  ? selectedLabel.value
  : '')

/** The Columns menu: every column, checked while it is shown. */
const columnItems = computed(() => (props.columns ?? []).map(column => ({
  value: column.key,
  title: column.label ?? column.key,
  disabled: column.hideable === false,
})))
const shownColumns = computed({
  get: () => columns.value.map(column => column.key),
  set: (keys: string[]) => {
    hiddenColumns.value = (props.columns ?? [])
      .filter(column => column.hideable !== false && !keys.includes(column.key))
      .map(column => column.key)
  },
})

defineExpose({
  /** Scrolls a row into view, also one that is not in the page because it is virtual. */
  scrollToRow(key: TableKey): void {
    const index = entries.value.findIndex(entry => entry.key === key)
    if (index < 0)
      return
    if (isVirtual.value)
      virtualizer.value.scrollToIndex(index, { align: 'center' })
    else
      tableEl.value?.querySelector(`tr[data-mz-row="${index}"]`)?.scrollIntoView({ block: 'nearest' })
  },
})
</script>

<template>
  <div
    ref="root"
    :class="ui.root({ class: [part('root'), props.class] })"
    :data-mz-stack="props.stack || undefined"
    :data-scrolled-start="scrolled.start || undefined"
    :data-scrolled-end="scrolled.end || undefined"
    :data-mz-motion="motionAttr"
  >
    <div v-if="hasToolbar" :class="ui.toolbar({ class: part('toolbar') })">
      <div
        v-if="isBulk"
        ref="bulk"
        :class="ui.bulk({ class: [!animationDisabled && 'animate-fade-in', part('bulk')] })"
      >
        <span :class="ui.bulkCount({ class: part('bulkCount') })">{{ selectedLabel }}</span>
        <MButton v-if="canSelectEvery" variant="text" size="xs" :disable-animation="props.disableAnimation" :ui="selectEveryUi" @click="selectEvery">
          {{ selectEveryLabel }}
        </MButton>
        <div :class="ui.bulkActions({ class: part('bulkActions') })">
          <slot name="bulk-actions" :selected="selected" :all="allSelected" :count="selectedCount" :clear="clearSelection" />
        </div>
        <MButton variant="text" size="xs" :disable-animation="props.disableAnimation" :class="ui.bulkClear({ class: part('bulkClear') })" :ui="bulkClearUi" @click="clearSelection">
          {{ props.clearSelectionLabel }}
        </MButton>
      </div>
      <div v-else :class="ui.tools({ class: part('tools') })">
        <MTextField
          v-if="props.searchable"
          v-model="search"
          type="search"
          icon="search"
          size="xs"
          clearable
          :placeholder="props.searchPlaceholder"
          :aria-label="props.searchPlaceholder"
          :disable-animation="props.disableAnimation"
          :class="ui.search({ class: part('search') })"
          :ui="searchUi"
        />
        <slot name="toolbar" :total="total">
          <span :class="ui.results({ class: part('results') })">{{ resultsLabel }}</span>
        </slot>
        <div :class="ui.toolbarEnd({ class: part('toolbarEnd') })">
          <MMenu
            v-if="props.columnPicker"
            v-model="shownColumns"
            :items="columnItems"
            multiple
            :close-on-select="false"
            align="end"
            :disable-animation="props.disableAnimation"
            :ui="columnsMenuUi"
          >
            <template #trigger>
              <MButton variant="text" size="xs" icon="view_column" :disable-animation="props.disableAnimation" :ui="columnsButtonUi">
                {{ props.columnsLabel }}
              </MButton>
            </template>
          </MMenu>
          <slot name="toolbar-actions" />
        </div>
      </div>
    </div>
    <span v-if="slots['bulk-actions']" class="sr-only" aria-live="polite">{{ selectionAnnouncement }}</span>

    <div ref="scroller" :class="ui.scroller({ class: part('scroller') })" :style="{ maxHeight: toLength(props.maxHeight) }" @scroll.passive="onScroll">
      <table ref="table" :aria-label="props.label" :aria-busy="props.loading || undefined" :class="ui.table({ class: part('table') })" :style="tableStyle">
        <thead ref="thead" :class="ui.thead({ class: [!hasSortable && !isMultiple && 'stacked:hidden', part('thead')] })">
          <tr :data-mz-sort-label="hasSortable ? props.sortLabel : undefined">
            <template v-for="(cell, index) in cells" :key="cell.id">
              <th
                v-if="cell.kind === 'select'"
                :ref="el => headerRef(cell.id, el)"
                :class="ui.th({ class: [ui.control({ class: part('control') }), pinClass(cell, true), isMultiple ? 'stacked:order-first' : 'stacked:hidden', part('th')] })"
                :style="{ width: widthOf(cell, index), ...cellStyle(cell) }"
              >
                <MCheckbox
                  v-if="isMultiple"
                  :model-value="allState === true"
                  :indeterminate="allState === 'some'"
                  :disabled="!pageSelectable.length"
                  size="sm"
                  :aria-label="props.selectAllLabel"
                  :disable-animation="props.disableAnimation"
                  :class="ui.checkbox({ class: part('checkbox') })"
                  :ui="headerCheckboxUi"
                  @update:model-value="toggleAll"
                />
                <span v-else class="sr-only">{{ props.selectLabel }}</span>
              </th>
              <th
                v-else-if="cell.kind === 'expand'"
                :ref="el => headerRef(cell.id, el)"
                :class="ui.th({ class: [ui.control({ class: part('control') }), pinClass(cell, true), 'stacked:hidden', part('th')] })"
                :style="{ width: widthOf(cell, index), ...cellStyle(cell) }"
              >
                <span class="sr-only">{{ props.expandLabel }}</span>
              </th>
              <th v-else-if="cell.kind === 'filler'" aria-hidden="true" :class="ui.th({ class: ['p-0 stacked:hidden', part('th')] })" />
              <th
                v-else
                :ref="el => headerRef(cell.id, el)"
                scope="col"
                :aria-sort="ariaSort(cell.column!)"
                :class="ui.th({
                  class: [
                    'group/th',
                    ALIGN_CLASS[alignOf[cell.id] ?? 'start'],
                    pinClass(cell, true),
                    (!isSortable(cell.column!) || cell.column!.hideInCard) && 'stacked:hidden',
                    canMove(cell.column!) && 'cursor-grab touch-pan-y select-none',
                    drag?.active && drag.column.key === cell.id && 'opacity-40',
                    cell.column!.headerClass,
                    part('th'),
                  ],
                })"
                :style="{ width: widthOf(cell, index), ...cellStyle(cell) }"
                @pointerdown="onHeaderPointerdown($event, cell.column!)"
              >
                <span :class="ui.thContent({ class: [alignOf[cell.id] === 'end' && 'flex-row-reverse', part('thContent')] })">
                  <button
                    v-if="isSortable(cell.column!)"
                    type="button"
                    :data-sorted="sortOf(cell.id) ? sortOf(cell.id)!.entry.direction : undefined"
                    :aria-disabled="isLocked || undefined"
                    :class="ui.sort({ class: [alignOf[cell.id] === 'end' && 'flex-row-reverse', part('sort')] })"
                    @click="toggleSort(cell.column!, $event)"
                  >
                    <span :class="ui.thLabel({ class: [isFrozen && 'min-w-0 truncate', part('thLabel')] })"><slot :name="`header-${cell.id}`" :column="cell.column!" :sort="sortOf(cell.id)?.entry">{{ cell.column!.label }}</slot></span>
                    <MIcon
                      :name="sortOf(cell.id)?.entry.direction === 'desc' ? 'arrow_downward' : 'arrow_upward'"
                      :class="ui.sortIcon({ class: [!sortOf(cell.id) && 'opacity-0 group-hover/sort:opacity-60 group-focus-visible/sort:opacity-60 stacked:hidden', part('sortIcon')] })"
                    />
                    <span v-if="sort.length > 1 && sortOf(cell.id)" :class="ui.sortPlace({ class: part('sortPlace') })">{{ sortOf(cell.id)!.place + 1 }}</span>
                  </button>
                  <span v-else :class="ui.thLabel({ class: [isFrozen && 'min-w-0 truncate', part('thLabel')] })"><slot :name="`header-${cell.id}`" :column="cell.column!">{{ cell.column!.label }}</slot></span>
                  <MTooltip v-if="cell.column!.description" :text="cell.column!.description" :ui="tooltipUi">
                    <button type="button" :class="ui.info({ class: part('info') })" :aria-label="`${props.infoLabel}: ${cell.column!.label ?? cell.id}`">
                      <MIcon name="info" />
                    </button>
                  </MTooltip>
                </span>
                <button
                  v-if="canMove(cell.column!)"
                  type="button"
                  data-mz-move
                  :class="ui.move({ class: part('move') })"
                  :aria-label="`${props.moveLabel} ${cell.column!.label ?? cell.id}`"
                  @keydown="onMoveKeydown($event, cell.column!)"
                >
                  <MIcon name="drag_indicator" />
                </button>
                <div
                  v-if="canResize(cell.column!)"
                  data-mz-resizer
                  role="separator"
                  aria-orientation="vertical"
                  tabindex="0"
                  :aria-label="`${props.resizeLabel} ${cell.column!.label ?? cell.id}`"
                  :aria-valuenow="Math.round(currentWidth(cell.column!))"
                  :aria-valuemin="cell.column!.minWidth ?? 48"
                  :aria-valuemax="cell.column!.maxWidth"
                  :data-active="resizing === cell.id || undefined"
                  :class="ui.resizer({ class: part('resizer') })"
                  @pointerdown="onResizeDown($event, cell.column!)"
                  @keydown="onResizeKeydown($event, cell.column!)"
                  @dblclick="resetWidth(cell.column!)"
                />
              </th>
            </template>
          </tr>
        </thead>

        <tbody v-if="view.before" aria-hidden="true">
          <tr><td :colspan="span" :class="ui.spacer({ class: part('spacer') })" :style="{ height: `${view.before}px` }" /></tr>
        </tbody>

        <tbody
          v-for="entry in view.entries"
          :key="entry.key"
          :ref="measureRow"
          :data-index="entry.index"
          :class="ui.body({ class: part('body') })"
        >
          <tr
            :data-mz-row="entry.index"
            :data-selected="selectedSet.has(entry.key) || undefined"
            :data-odd="props.striped && entry.index % 2 === 1 || undefined"
            :tabindex="isInteractive ? (entry.key === tabKey ? 0 : -1) : undefined"
            :class="ui.tr({
              class: [
                (isClickable || hasSelect || hasExpand) && 'cursor-pointer',
                part('tr'),
              ],
            })"
            @click="onRowClick($event, entry.row, entry.key)"
            @keydown="onRowKeydown($event, entry.row, entry.key, entry.index)"
            @focus="focusKey = entry.key"
          >
            <template v-for="cell in cells" :key="cell.id">
              <td v-if="cell.kind === 'select'" :class="ui.td({ class: [ui.control({ class: part('control') }), 'stacked:col-start-1 stacked:pe-3', pinClass(cell, false), part('td')] })" :style="cellStyle(cell)">
                <MCheckbox
                  :model-value="selectedSet.has(entry.key)"
                  :disabled="!canSelect(entry.row)"
                  size="sm"
                  :aria-label="props.selectLabel"
                  :disable-animation="props.disableAnimation"
                  :class="ui.checkbox({ class: part('checkbox') })"
                  :ui="rowCheckboxUi"
                  @update:model-value="toggleSelect(entry.row, entry.key, !!$event)"
                />
              </td>
              <td v-else-if="cell.kind === 'expand'" :class="ui.td({ class: [ui.control({ class: part('control') }), 'stacked:col-start-3 stacked:ps-3', pinClass(cell, false), part('td')] })" :style="cellStyle(cell)">
                <button
                  v-if="canExpand(entry.row)"
                  type="button"
                  :class="ui.expand({ class: part('expand') })"
                  :aria-label="props.expandLabel"
                  :aria-expanded="expandedSet.has(entry.key)"
                  @click="toggleExpand(entry.row, entry.key)"
                >
                  <MRipple :ui="expandRippleUi" />
                  <MIcon name="chevron_right" :class="ui.expandIcon({ class: [expandedSet.has(entry.key) && 'rotate-90 rtl:-rotate-90', part('expandIcon')] })" />
                </button>
              </td>
              <td v-else-if="cell.kind === 'filler'" aria-hidden="true" :class="ui.td({ class: ['p-0 stacked:hidden', part('td')] })" />
              <td
                v-else
                :class="ui.td({
                  class: [
                    ALIGN_CLASS[alignOf[cell.id] ?? 'start'],
                    !cell.column!.wrap && 'whitespace-nowrap',
                    alignOf[cell.id] === 'end' && 'tabular-nums',
                    cell.column!.hideInCard && 'stacked:hidden',
                    pinClass(cell, false),
                    drag?.active && drag.column.key === cell.id && 'opacity-40',
                    cell.column!.class,
                    part('td'),
                  ],
                })"
                :style="cellStyle(cell)"
              >
                <span aria-hidden="true" :class="ui.cardLabel({ class: part('cardLabel') })">{{ cell.column!.label }}</span>
                <div :class="ui.cell({ class: [isFrozen && !cell.column!.wrap && 'truncate', part('cell')] })">
                  <slot
                    :name="`cell-${cell.id}`"
                    :row="entry.row"
                    :value="cellValue(entry.row, cell.column!)"
                    :column="cell.column!"
                    :index="entry.index"
                    :selected="selectedSet.has(entry.key)"
                    :expanded="expandedSet.has(entry.key)"
                  >
                    <span :class="ui.value({ class: [textOf(entry.row, cell.column!) === '-' && !cell.column!.format && 'text-on-surface-variant', part('value')] })">{{ textOf(entry.row, cell.column!) }}</span>
                  </slot>
                </div>
              </td>
            </template>
          </tr>
          <tr v-if="hasExpand && opened.has(entry.key)" :class="ui.expandedRow({ class: part('expandedRow') })">
            <td :colspan="span" :data-open="expandedSet.has(entry.key) || undefined" :class="ui.expanded({ class: part('expanded') })">
              <div :class="ui.expandedFrame({ class: [expandedSet.has(entry.key) ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]', part('expandedFrame')] })">
                <div :class="ui.expandedInner({ class: part('expandedInner') })">
                  <div :class="ui.expandedContent({ class: part('expandedContent') })">
                    <slot name="expanded" :row="entry.row" :index="entry.index" />
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>

        <template v-if="isSkeleton">
          <tbody v-for="line in skeletonRows" :key="line" :class="ui.body({ class: part('body') })">
            <tr :class="ui.tr({ class: part('tr') })">
              <template v-for="(cell, column) in cells" :key="cell.id">
                <td v-if="cell.kind === 'data'" :class="ui.td({ class: [ALIGN_CLASS[alignOf[cell.id] ?? 'start'], cell.column!.hideInCard && 'stacked:hidden', pinClass(cell, false), part('td')] })" :style="cellStyle(cell)">
                  <span aria-hidden="true" :class="ui.cardLabel({ class: part('cardLabel') })">{{ cell.column!.label }}</span>
                  <!-- A bar is a block, which the cell's text alignment does not move. -->
                  <MSkeleton :disable-animation="props.disableAnimation" :class="ui.skeleton({ class: ['stacked:justify-self-end', SKELETON_SHIFT[alignOf[cell.id] ?? 'start'], SKELETON_WIDTHS[(line + column) % SKELETON_WIDTHS.length], 'max-w-32', part('skeleton')] })" :ui="skeletonUi" />
                </td>
                <td v-else :class="ui.td({ class: [cell.kind !== 'filler' && ui.control({ class: part('control') }), cell.kind === 'filler' ? 'p-0 stacked:hidden' : 'stacked:hidden', pinClass(cell, false), part('td')] })" :style="cellStyle(cell)" />
              </template>
            </tr>
          </tbody>
        </template>

        <tbody v-if="isEmpty" :class="ui.emptyBody({ class: part('emptyBody') })">
          <tr :class="ui.emptyRow({ class: part('emptyRow') })">
            <td :colspan="span" :class="ui.empty({ class: part('empty') })">
              <slot name="empty">
                <MEmptyState
                  size="sm"
                  :title="props.emptyText"
                  :description="props.emptyDescription"
                  :disable-animation="animationDisabled"
                  :class="ui.emptyState({ class: part('emptyState') })"
                  :ui="emptyStateUi"
                >
                  <template v-if="$slots['empty-actions']" #actions>
                    <slot name="empty-actions" />
                  </template>
                </MEmptyState>
              </slot>
            </td>
          </tr>
        </tbody>

        <tbody v-if="view.after" aria-hidden="true">
          <tr><td :colspan="span" :class="ui.spacer({ class: part('spacer') })" :style="{ height: `${view.after}px` }" /></tr>
        </tbody>
      </table>
    </div>

    <!-- Below the header, also when that is not shown. -->
    <MProgressBar
      v-if="props.loading"
      size="xs"
      radius="none"
      :disable-animation="props.disableAnimation"
      :class="ui.progress({ class: part('progress') })"
      :ui="progressUi"
      :style="{ top: `${headerHeight}px` }"
    />

    <div v-if="hasFooter" :class="ui.footer({ class: part('footer') })">
      <MPagination
        v-if="pageSize"
        :page="page"
        :page-size="pageSize"
        :total="total"
        :page-sizes="props.pageSizes"
        :info="!isSkeleton"
        :size="paginationSize"
        :disable-animation="props.disableAnimation"
        :aria-disabled="isLocked || undefined"
        :class="ui.pagination({ class: [isLocked && 'cursor-progress opacity-60', part('pagination')] })"
        :ui="paginationUi"
        @update:page="setPage"
        @update:page-size="setPageSize"
      >
        <slot name="footer" :selected="selected" :total="total" :page="page" :pages="pages" />
      </MPagination>
      <slot v-else name="footer" :selected="selected" :total="total" :page="page" :pages="pages" />
    </div>

    <div v-if="dropLineStyle" aria-hidden="true" :class="ui.dropLine({ class: part('dropLine') })" :style="dropLineStyle" />
    <div
      v-if="drag?.active"
      aria-hidden="true"
      :class="ui.dragLabel({ class: [!animationDisabled && 'animate-pop-in', part('dragLabel')] })"
      :style="{ left: `${drag.x + 12}px`, top: `${drag.y + 12}px` }"
    >
      {{ drag.column.label ?? drag.column.key }}
    </div>
    <span class="sr-only" aria-live="polite">{{ announcement }}</span>
  </div>
</template>
