<script setup lang="ts" generic="T extends LogEntry">
import type { SpinnerSlots } from '../../internal/spinner'
import type { ButtonSlots } from '../button/button'
import type { CopyButtonSlots } from '../copy-button/copy-button'
import type { DividerSlots } from '../divider/divider'
import type { EmptyStateSlots } from '../empty-state/empty-state'
import type { FieldSlots } from '../field/field'
import type { HighlightSlots } from '../highlight/highlight'
import type { ListGroupSlots, ListItemSlots } from '../list/list'
import type { MenuSlots } from '../menu/menu'
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { LogColumn, LogDetailView, LogEntry, LogKey, LogSeverity, LogViewerProps } from './log-viewer'
import { useVirtualizer } from '@tanstack/vue-virtual'
import { useClipboard, useResizeObserver, useScrollLock } from '@vueuse/core'
import { computed, getCurrentInstance, inject, nextTick, onMounted, reactive, ref, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Spinner from '../../internal/Spinner.vue'
import { toLength } from '../../utils/length'
import { formatLogTime, jsonParts, LOG_SEVERITIES, logFields, logMillis, logSearch, logSeverity, prettyJson, SEVERITY_LOOK, SEVERITY_NAMES, zoneLabel } from '../../utils/log'
import { cellValue, rowKeyOf } from '../../utils/table'
import { forwardUi } from '../../utils/ui'
import MButton from '../button/Button.vue'
import { CARD } from '../card/context'
import MCopyButton from '../copy-button/CopyButton.vue'
import MDivider from '../divider/Divider.vue'
import MEmptyState from '../empty-state/EmptyState.vue'
import MHighlight from '../highlight/Highlight.vue'
import MIcon from '../icon/Icon.vue'
import MListGroup from '../list/ListGroup.vue'
import MListItem from '../list/ListItem.vue'
import MMenu from '../menu/Menu.vue'
import MProgressBar from '../progress-bar/ProgressBar.vue'
import MSkeleton from '../skeleton/Skeleton.vue'
import MTextField from '../text-field/TextField.vue'
import { logViewerMaterial } from './log-viewer.material'
import { logViewerNormal } from './log-viewer.normal'

const _props = withDefaults(defineProps<LogViewerProps<T>>(), {
  rowKey: 'id',
  title: 'Logs',
  severityFilter: true,
  timeZones: () => ['UTC', 'local'],
  loadDistance: 600,
  expandable: true,
  fullscreenButton: true,
  configurable: true,
  jumpButton: true,
  start: 'newest',
  height: '30rem',
  searchPlaceholder: 'Search logs',
  emptyText: 'No log entries',
  startText: 'No older entries',
  liveText: 'Waiting for new entries',
  loadingOlderText: 'Loading older entries',
  loadingNewerText: 'Loading newer entries',
  loadErrorText: 'Could not load entries',
  retryLabel: 'Try again',
  jumpLabel: 'Jump to now',
  liveLabel: 'Live',
  configureLabel: 'Configure',
  fullscreenLabel: 'Full screen',
  exitFullscreenLabel: 'Exit full screen',
  severityLabel: 'Severity',
  timeLabel: 'Timestamp',
  summaryLabel: 'Summary',
  sourceLabel: 'Source',
  columnsLabel: 'Columns',
  timeZoneLabel: 'Time zone',
  localLabel: 'Local',
  wrapLabel: 'Wrap lines',
  expandLabel: 'Expand entry',
  fieldsLabel: 'Fields',
  jsonLabel: 'JSON',
  noFieldsText: 'Nothing more in this entry.',
  copyLabel: 'Copy entry',
  copiedLabel: 'Copied',
  live: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A line was clicked, or Enter was pressed on it. Without a listener that expands it. Not for clicks on a button or a link in it, or when text was selected. */
  rowClick: [entry: T, event: MouseEvent | KeyboardEvent]
  /** Jump to now was pressed while `hasNewer`: load the newest entries. The viewer goes to the bottom and stays there. */
  jumpToNow: []
  /** The times of the oldest and the newest line in view, in milliseconds, as it scrolls. For `MHistogram`'s `viewing`. */
  viewing: [range: [number, number] | null]
  /** An entry was copied, with Ctrl+C or Cmd+C on its line or the copy button. */
  copy: [entry: T]
}>()
defineSlots<{
  /** Replaces the title. */
  'title'?: () => unknown
  /** In the header after the title, such as `MFilters` or a time range. */
  'toolbar'?: () => unknown
  /** In the header before Configure, such as an Actions menu. */
  'actions'?: () => unknown
  /** Replaces the icon of a level. */
  'severity'?: (props: { entry: T, severity: LogSeverity }) => unknown
  /** Replaces the message. `query` is what is searched for, to mark with `MHighlight`. */
  'message'?: (props: { entry: T, query: string }) => unknown
  /** Replaces the value of a column of `columns`, such as `#cell-status`. */
  [cell: `cell-${string}`]: ((props: { entry: T, value: unknown, column: LogColumn<T> }) => unknown) | undefined
  /** Replaces the pretty-printed entry below an expanded line, such as with `MCodeBlock`. */
  'detail'?: (props: { entry: T, value: unknown }) => unknown
  /** Buttons above the expanded entry, beside Copy. */
  'entry-actions'?: (props: { entry: T }) => unknown
  /** Above the first entry when there are no older ones, such as a button to look further back. Replaces `startText`. */
  'start'?: () => unknown
  /** The bar at the bottom, such as how to see more. */
  'footer'?: () => unknown
  /** Replaces the empty state. */
  'empty'?: () => unknown
  /** Buttons in the empty state. */
  'empty-actions'?: () => unknown
}>()
// Keys of the columns that are hidden.
const hiddenColumns = defineModel<string[]>('hiddenColumns', {
  default: () => [],
})
// Keys of the expanded entries.
const expanded = defineModel<LogKey[]>('expanded', {
  default: () => [],
})
// What is searched for.
const search = defineModel<string>('search', { default: '' })
// The least severe level that is shown.
const minSeverity = defineModel<LogSeverity>('minSeverity', { default: 'default' })
// Zone of the timestamps.
const timeZone = defineModel<string>('timeZone', { default: 'UTC' })
// Follows new entries.
const live = defineModel<boolean | undefined>('live', { default: undefined })
// Long messages wrap.
const wrap = defineModel<boolean>('wrap', { default: false })
// Fills the window.
const fullscreen = defineModel<boolean>('fullscreen', { default: false })
/** How expanded entries are shown: the fields one by one, or all of it as JSON. */
const detailView = defineModel<LogDetailView>('detailView', { default: 'fields' })

const props = useDefaults(_props, 'MLogViewer')
const { motionAttr, animationDisabled } = useMotionSetting(props)
const context = useMuzContext()
const card = inject(CARD, undefined)
const recipe = useThemeRecipe({ material: logViewerMaterial, normal: logViewerNormal })
const size = computed(() => props.size ?? card?.size.value ?? 'md')
const ui = computed(() => recipe.value({
  size: size.value,
  wrap: wrap.value,
  fullscreen: fullscreen.value,
}))
const part = (name: keyof NonNullable<LogViewerProps['ui']>): string | undefined => props.ui?.[name]
/** The parts of a component inside, under a prefix; without its root when this one's part of that name is its class. */
function inner<S extends object>(prefix: string, ownRoot = false): S | undefined {
  const forwarded = forwardUi<S>(props.ui, prefix)
  return ownRoot
    ? { ...forwarded, root: undefined } as S
    : forwarded
}
const searchUi = computed(() => inner<FieldSlots>('search', true))
const severityMenuUi = computed(() => inner<MenuSlots>('severityMenu'))
const severityButtonUi = computed(() => inner<ButtonSlots>('severityButton'))
const severityItemUi = computed(() => inner<ListItemSlots>('severityItem'))
const liveButtonUi = computed(() => inner<ButtonSlots>('liveButton'))
const nowButtonUi = computed(() => inner<ButtonSlots>('nowButton'))
const configMenuUi = computed(() => inner<MenuSlots>('configMenu'))
const configButtonUi = computed(() => inner<ButtonSlots>('configButton'))
const configGroupUi = computed(() => inner<ListGroupSlots>('configGroup'))
const configItemUi = computed(() => inner<ListItemSlots>('configItem'))
const configDividerUi = computed(() => inner<DividerSlots>('configDivider'))
const fullscreenButtonUi = computed(() => inner<ButtonSlots>('fullscreenButton'))
const progressUi = computed(() => inner<ProgressBarSlots>('progress', true))
const skeletonUi = computed(() => inner<SkeletonSlots>('skeleton', true))
const emptyStateUi = computed(() => inner<EmptyStateSlots>('emptyState', true))
const loadSpinnerUi = computed(() => inner<SpinnerSlots>('loadSpinner'))
const retryUi = computed(() => inner<ButtonSlots>('retry'))
const highlightUi = computed(() => inner<HighlightSlots>('highlight'))
const copyUi = computed(() => inner<CopyButtonSlots>('copy'))
const jumpUi = computed(() => inner<ButtonSlots>('jump', true))
/** More than one zone to choose from. */
const manyZones = computed(() => props.timeZones.length > 1)

const mounted = ref(false)

// ── Entries ───────────────────────────────────────────────────────────────────────────────

interface Row {
  entry: T
  key: LogKey
  severity: LogSeverity
  time: number
}
const severityName = (severity: LogSeverity): string => props.severityNames?.[severity] ?? SEVERITY_NAMES[severity]
/** Those that are shown: all of them with `server`, else those of the level and the search. */
const rows = computed<Row[]>(() => {
  const all = props.entries ?? []
  const least = LOG_SEVERITIES.indexOf(minSeverity.value)
  const matches = props.server
    ? () => true
    : logSearch(search.value)
  const result: Row[] = []
  all.forEach((entry, index) => {
    const severity = logSeverity(entry.severity)
    if (!props.server && (LOG_SEVERITIES.indexOf(severity) < least || !matches(entry)))
      return
    result.push({
      entry,
      key: rowKeyOf(entry, index, props.rowKey as string | ((row: T) => LogKey)),
      severity,
      time: logMillis(entry.time),
    })
  })
  return result
})
const count = computed(() => props.server
  ? props.total ?? rows.value.length
  : rows.value.length)
const countLabel = computed(() => props.countText
  ? props.countText(count.value)
  : `${count.value.toLocaleString(context.locale.value)} ${count.value === 1
    ? 'entry'
    : 'entries'}`)
/** For `aria-setsize`: unknown while there are more to load. */
const setSize = computed(() => props.total ?? (props.hasOlder || props.hasNewer
  ? -1
  : rows.value.length))

// ── Columns ───────────────────────────────────────────────────────────────────────────────

const isShown = (key: string): boolean => !hiddenColumns.value.includes(key)
const extraColumns = computed(() => (props.columns ?? []).filter(column => isShown(column.key)))
/** The visitor's zone, which the server does not know: UTC until the first render is done. */
const localZone = ref<string>()
const zone = computed(() => timeZone.value === 'local'
  ? localZone.value ?? 'UTC'
  : timeZone.value)
function timeText(time: number): string {
  return props.formatTime
    ? props.formatTime(time, zone.value)
    : formatLogTime(time, zone.value)
}
const firstTime = computed(() => rows.value[0]?.time ?? 0)
const zoneText = computed(() => zoneLabel(zone.value, firstTime.value))
/** As wide as text of so many characters in the monospace font, whose characters are 0.6em. */
const monoWidth = (characters: number): string => `${(characters * 0.6 + 0.25).toFixed(2)}em`
/** The date and the time of a timestamp, so that a narrow viewer can leave out the date. Only the default format. */
function timeParts(time: number): [date: string, clock: string] {
  const text = timeText(time)
  const at = props.formatTime
    ? -1
    : text.indexOf(' ')
  return at < 0
    ? ['', text]
    : [
        text.slice(0, at + 1),
        text.slice(at + 1),
      ]
}
/** The columns of every line, and those of a narrow viewer, where a timestamp has no date. */
const gridStyle = computed(() => {
  const [date, clock] = timeParts(firstTime.value)
  const columns = (time: string): string => [
    props.expandable && 'var(--mz-icon-size)',
    isShown('severity') && 'var(--mz-icon-size)',
    isShown('time') && time,
    ...extraColumns.value.map(column => toLength(column.width) ?? '6rem'),
    'minmax(0,1fr)',
  ].filter(Boolean).join(' ')
  return {
    '--mz-log-cols': columns(monoWidth(date.length + clock.length)),
    '--mz-log-cols-narrow': columns(monoWidth(clock.length)),
  }
})
function columnText(entry: T, column: LogColumn<T>): string {
  const value = cellValue(entry, column)
  if (column.format)
    return column.format(value, entry)
  return value === null || value === undefined || value === ''
    ? '-'
    : typeof value === 'object'
      ? prettyJson(value)
      : String(value)
}

// ── Header ────────────────────────────────────────────────────────────────────────────────

const severityItems = computed(() => LOG_SEVERITIES.map(severity => ({
  severity,
  title: severityName(severity),
  ...SEVERITY_LOOK[severity],
})))
const severityButton = computed(() => minSeverity.value === 'default'
  ? props.severityLabel
  : `${severityName(minSeverity.value)}+`)
/** The Columns part of Configure. */
const columnChoices = computed<{ key: string, title: string, disabled?: boolean }[]>(() => [
  { key: 'severity', title: props.severityLabel },
  { key: 'time', title: props.timeLabel },
  { key: 'source', title: props.sourceLabel },
  ...(props.columns ?? []).map(column => ({ key: column.key, title: column.label ?? column.key, disabled: column.hideable === false })),
])
const shownColumns = computed({
  get: () => columnChoices.value.filter(choice => isShown(choice.key)).map(choice => choice.key),
  set: (keys: string[]) => {
    hiddenColumns.value = columnChoices.value.filter(choice => !choice.disabled && !keys.includes(choice.key)).map(choice => choice.key)
  },
})
function zoneName(name: string): string {
  return name === 'local'
    ? props.localLabel
    : name
}
const hasHeader = computed(() => !!(props.title || props.searchable || props.severityFilter || live.value !== undefined || props.jumpButton || props.configurable || props.fullscreenButton))

// ── Expanding ─────────────────────────────────────────────────────────────────────────────

const expandedSet = computed(() => new Set(expanded.value))
/** Entries that were open once keep their part, so it can fold away. */
const opened = reactive(new Set<LogKey>())
watch(expanded, keys => keys.forEach(key => opened.add(key)), { immediate: true })
function toggle(key: LogKey, value = !expandedSet.value.has(key)): void {
  if (!props.expandable || value === expandedSet.value.has(key))
    return
  expanded.value = value
    ? [...expanded.value, key]
    : expanded.value.filter(entry => entry !== key)
}
function detailOf(entry: T): unknown {
  return props.detail
    ? props.detail(entry)
    : entry
}
const copyText = (entry: T): string => prettyJson(detailOf(entry))
/** Values in the colours of the JSON view, so the two read alike. */
const FIELD_TONE = computed(() => ({
  string: ui.value.jsonString({
    class: part('jsonString'),
  }),
  number: ui.value.jsonNumber({
    class: part('jsonNumber'),
  }),
  literal: ui.value.jsonLiteral({
    class: part('jsonLiteral'),
  }),
  empty: 'text-on-surface-variant',
}))

/** What the line already says. */
const ON_THE_LINE = [
  'time',
  'severity',
  'message',
  'source',
]
/**
 * The fields below the line: what it does not already say, and the payload's own at the top,
 * as `httpRequest.status` reads better than `payload.httpRequest.status`.
 */
function fieldsOf(entry: T) {
  if (props.detail)
    return logFields(props.detail(entry))
  const { payload, ...rest } = entry
  return [
    ...logFields(rest, ON_THE_LINE),
    ...logFields(payload, [], 'payload'),
  ]
}

// ── Scrolling ─────────────────────────────────────────────────────────────────────────────

const root = useTemplateRef<HTMLElement>('root')
const scroller = useTemplateRef<HTMLElement>('scroller')
const startEdge = useTemplateRef<HTMLElement>('startEdge')
/** Rows before the first render is measured: as many as fill a large window. */
const FIRST_ROWS = 50
/** About the height of a line before it is measured, in pixels. */
const ESTIMATE = {
  xs: 20,
  sm: 24,
  md: 32,
  lg: 32,
  xl: 40,
}
const startHeight = ref(0)
const virtualizer = useVirtualizer<HTMLElement, HTMLElement>(computed(() => ({
  count: mounted.value ? rows.value.length : 0,
  getScrollElement: () => scroller.value,
  estimateSize: () => ESTIMATE[size.value],
  getItemKey: index => rows.value[index]?.key ?? index,
  overscan: 8,
  scrollMargin: startHeight.value,
})))
const view = computed(() => {
  if (!mounted.value) {
    const first = props.start === 'newest'
      ? Math.max(0, rows.value.length - FIRST_ROWS)
      : 0
    return rows.value.slice(first, first + FIRST_ROWS).map((row, offset) => ({ row, index: first + offset, start: 0 }))
  }
  return virtualizer.value.getVirtualItems().flatMap(item => rows.value[item.index]
    ? [
        { row: rows.value[item.index]!, index: item.index, start: item.start - startHeight.value },
      ]
    : [])
})
const listHeight = computed(() => mounted.value
  ? `${virtualizer.value.getTotalSize()}px`
  : undefined)
function measure(el: unknown): void {
  if (mounted.value && el instanceof HTMLElement)
    virtualizer.value.measureElement(el)
}

/** At the bottom, where new entries are followed. */
const atEnd = ref(props.start === 'newest')
/** Entries that came in below while it was not at the bottom. */
const unseen = ref(0)
/** Scrolling is the viewer's own until the first place is set. */
let ready = false

function distanceFromEnd(el: HTMLElement): number {
  return el.scrollHeight - el.scrollTop - el.clientHeight
}
/**
 * The first line in view and how far it is from the top, so that entries that come in above
 * leave it where it is. TanStack's own `anchorTo` writes the place before Vue has made the list
 * taller, and the browser cuts it short.
 */
let anchor: { key: LogKey, offset: number } | null = null
function keepAnchor(): void {
  const el = scroller.value
  if (!el || !mounted.value)
    return
  const top = el.scrollTop
  const item = virtualizer.value.getVirtualItems().find(item => item.end > top)
  anchor = item
    ? { key: item.key as LogKey, offset: item.start - top }
    : null
}
watch(rows, (now, before) => {
  const el = scroller.value
  if (!el || !mounted.value || !anchor || !before.length || now[0]?.key === before[0]?.key)
    return
  const index = now.findIndex(row => row.key === anchor!.key)
  if (index < 0)
    return
  virtualizer.value.getVirtualItems()
  const start = virtualizer.value.measurementsCache[index]?.start
  if (start !== undefined) {
    el.scrollTop = start - anchor.offset
    keepAnchor()
  }
}, { flush: 'post' })

function onScroll(): void {
  const el = scroller.value
  keepAnchor()
  if (!el || !ready)
    return
  atEnd.value = distanceFromEnd(el) <= 4
  if (atEnd.value)
    unseen.value = 0
  checkEdges()
  sendViewing()
}

function scrollToEnd(): void {
  if (!scroller.value)
    return
  virtualizer.value.scrollToEnd()
  atEnd.value = true
  unseen.value = 0
}

// ── Loading at the ends ───────────────────────────────────────────────────────────────────

type End = 'older' | 'newer'
const busy = reactive({ older: false, newer: false })
const failed = reactive({ older: false, newer: false })
/** A listener that returned no promise: asked once until the entries at that end change. */
const held: Record<End, LogKey | null | undefined> = { older: undefined, newer: undefined }
function edgeKey(end: End): LogKey | null {
  return (end === 'older'
    ? rows.value[0]?.key
    : rows.value.at(-1)?.key) ?? null
}
function isLoading(end: End): boolean {
  return busy[end] || !!(end === 'older'
    ? props.loadingOlder
    : props.loadingNewer)
}
function hasMore(end: End): boolean {
  return !!(end === 'older'
    ? props.hasOlder
    : props.hasNewer)
}

async function request(end: End): Promise<void> {
  const handler = end === 'older'
    ? props.onLoadOlder
    : props.onLoadNewer
  if (!handler || !hasMore(end) || isLoading(end) || failed[end] || held[end] === edgeKey(end))
    return
  const result = handler()
  if (!result || typeof (result as Promise<unknown>).then !== 'function') {
    held[end] = edgeKey(end)
    return
  }
  busy[end] = true
  try {
    await result
  }
  catch {
    failed[end] = true
  }
  finally {
    busy[end] = false
  }
  await nextTick()
  checkEdges()
}
function retry(end: End): void {
  failed[end] = false
  held[end] = undefined
  request(end)
}
function checkEdges(): void {
  const el = scroller.value
  if (!el || !ready || !rows.value.length)
    return
  if (el.scrollTop < props.loadDistance)
    request('older')
  if (distanceFromEnd(el) < props.loadDistance)
    request('newer')
}
watch(() => [props.hasOlder, props.hasNewer], () => {
  held.older = undefined
  held.newer = undefined
})

/** Lines in view, for `@viewing`. */
let lastViewing = ''
function sendViewing(): void {
  const el = scroller.value
  if (!el)
    return
  const top = el.scrollTop
  const bottom = top + el.clientHeight
  const seen = virtualizer.value.getVirtualItems().filter(item => item.end > top && item.start < bottom)
  const first = seen[0] && rows.value[seen[0].index]
  const last = seen.at(-1) && rows.value[seen.at(-1)!.index]
  const range: [number, number] | null = first && last && Number.isFinite(first.time) && Number.isFinite(last.time)
    ? [
        Math.min(first.time, last.time),
        Math.max(first.time, last.time),
      ]
    : null
  const id = range?.join() ?? ''
  if (id !== lastViewing) {
    lastViewing = id
    emit('viewing', range)
  }
}

// New entries at the bottom: followed while live and at the bottom, else counted.
watch(() => rows.value.at(-1)?.key, async (last, before) => {
  if (!mounted.value || last === undefined || before === undefined || last === before)
    return
  const at = rows.value.findIndex(row => row.key === before)
  // Not an append when the old last one is gone: a new search, for one.
  if (at < 0)
    return
  if (live.value && atEnd.value) {
    await nextTick()
    scrollToEnd()
  }
  else if (live.value) {
    unseen.value += rows.value.length - at - 1
  }
}, { flush: 'post' })
// More entries can leave it short of either end: ask again.
watch(() => rows.value.length, () => nextTick(checkEdges), { flush: 'post' })

const showJump = computed(() => mounted.value && !!live.value && !atEnd.value && rows.value.length > 0)
const jumpText = computed(() => unseen.value > 0
  ? props.newEntriesText
    ? props.newEntriesText(unseen.value)
    : `${unseen.value.toLocaleString(context.locale.value)} new ${unseen.value === 1
      ? 'entry'
      : 'entries'}`
  : props.jumpLabel)

/** To the newest entry, after the app loaded it when it is not there yet. */
let followNext = false
function jumpToNow(): void {
  if (props.hasNewer) {
    followNext = true
    emit('jumpToNow')
  }
  scrollToEnd()
}
watch(rows, () => {
  if (!followNext)
    return
  nextTick(() => {
    scrollToEnd()
    if (!props.hasNewer)
      followNext = false
  })
}, { flush: 'post' })
function toggleLive(): void {
  live.value = !live.value
  if (live.value)
    jumpToNow()
}

// ── Full screen ───────────────────────────────────────────────────────────────────────────

const bodyLock = ref<HTMLElement | null>(null)
const locked = useScrollLock(bodyLock)
watch(fullscreen, (on) => {
  locked.value = on
  nextTick(() => root.value?.querySelector<HTMLElement>('[data-mz-fullscreen]')?.focus())
})
function onRootKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && fullscreen.value && !event.defaultPrevented) {
    event.preventDefault()
    fullscreen.value = false
  }
}

// ── Lines that can be used ────────────────────────────────────────────────────────────────

const instance = getCurrentInstance()
/** `@row-click` takes the click. Without it a click expands. */
const isClickable = computed(() => !!instance?.vnode.props?.onRowClick)
/** One line is in the order of Tab, the arrows move between them. */
const focusKey = ref<LogKey>()
const INTERACTIVE = 'a, button, input, select, textarea, label, summary, [role=button], [role=menuitem], [contenteditable], [data-mz-detail]'

function onEntryClick(event: MouseEvent, row: Row): void {
  const el = event.currentTarget as HTMLElement
  const inner = (event.target as Element).closest(INTERACTIVE)
  if (inner && el.contains(inner))
    return
  // Text that was selected was not a click on the line.
  if (window.getSelection()?.toString())
    return
  focusKey.value = row.key
  if (isClickable.value)
    emit('rowClick', row.entry, event)
  else
    toggle(row.key)
}

const tabKey = computed(() => view.value.some(item => item.row.key === focusKey.value)
  ? focusKey.value
  : view.value[0]?.row.key)
async function focusIndex(index: number): Promise<void> {
  const count = rows.value.length
  if (!count)
    return
  const target = Math.max(0, Math.min(count - 1, index))
  focusKey.value = rows.value[target]!.key
  virtualizer.value.scrollToIndex(target, { align: 'auto' })
  await nextTick()
  // The line may be drawn only after the scroll.
  requestAnimationFrame(() => scroller.value?.querySelector<HTMLElement>(`[data-index="${target}"]`)?.focus({ preventScroll: true }))
}

const { copy } = useClipboard({ legacy: true })
const announcement = ref('')
async function copyEntry(row: Row): Promise<void> {
  await copy(copyText(row.entry))
  emit('copy', row.entry)
  announcement.value = ''
  await nextTick()
  announcement.value = props.copiedLabel
}

function onEntryKeydown(event: KeyboardEvent, row: Row, index: number): void {
  if (event.target !== event.currentTarget)
    return
  const rtl = getComputedStyle(event.currentTarget as Element).direction === 'rtl'
  const page = Math.max(1, Math.floor((scroller.value?.clientHeight ?? 400) / ESTIMATE[size.value]) - 1)
  const moves: Record<string, number> = {
    ArrowDown: index + 1,
    ArrowUp: index - 1,
    PageDown: index + page,
    PageUp: index - page,
    Home: 0,
    End: rows.value.length - 1,
  }
  if (event.key in moves) {
    event.preventDefault()
    focusIndex(moves[event.key]!)
  }
  else if (event.key === 'Enter') {
    event.preventDefault()
    if (isClickable.value)
      emit('rowClick', row.entry, event)
    else
      toggle(row.key)
  }
  else if (event.key === ' ') {
    event.preventDefault()
    toggle(row.key)
  }
  else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault()
    toggle(row.key, (event.key === 'ArrowRight') !== rtl)
  }
  else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'c' && !window.getSelection()?.toString()) {
    event.preventDefault()
    copyEntry(row)
  }
}

// ── First render ──────────────────────────────────────────────────────────────────────────

/** Goes to where it begins: the first render, a list that appears, a new result. */
async function place(): Promise<void> {
  ready = false
  atEnd.value = props.start === 'newest'
  unseen.value = 0
  await nextTick()
  if (!scroller.value)
    return
  if (props.start === 'newest')
    scrollToEnd()
  else
    scroller.value.scrollTop = 0
  // The lines are measured in the next frame, and the place is set again after that.
  requestAnimationFrame(() => {
    if (props.start === 'newest')
      scrollToEnd()
    ready = true
    keepAnchor()
    checkEdges()
    sendViewing()
  })
}
onMounted(() => {
  localZone.value = Intl.DateTimeFormat().resolvedOptions().timeZone
  bodyLock.value = document.body
  if (fullscreen.value)
    locked.value = true
  mounted.value = true
  place()
})
// The list is there only with entries: it can come later than the first render.
watch(scroller, (el, before) => {
  if (mounted.value && el && !before)
    place()
})
// Entries that have none of those before in common are a new result, such as after a search.
watch(rows, (now, before) => {
  if (!mounted.value || !before.length || !now.length)
    return
  const keys = new Set(now.map(row => row.key))
  if (!keys.has(before[0]!.key) && !keys.has(before.at(-1)!.key))
    place()
}, { flush: 'post' })

useResizeObserver(startEdge, (list) => {
  startHeight.value = list[0]?.borderBoxSize?.[0]?.blockSize ?? startEdge.value?.offsetHeight ?? 0
})

// ── States ────────────────────────────────────────────────────────────────────────────────

const isSkeleton = computed(() => !!props.loading && !rows.value.length && !props.error)
const isEmpty = computed(() => !props.loading && !rows.value.length)
const SKELETON_WIDTHS = [
  'w-[72%]',
  'w-[46%]',
  'w-[60%]',
  'w-[38%]',
  'w-[54%]',
  'w-[66%]',
]
const query = computed(() => search.value.trim())

defineExpose({
  /** Scrolls to the newest entry. */
  scrollToEnd,
  /** Scrolls an entry into view and gives it focus. */
  scrollToEntry(key: LogKey): void {
    const index = rows.value.findIndex(row => row.key === key)
    if (index >= 0)
      focusIndex(index)
  },
  /** Scrolls to the first entry at or after a moment, such as a bar of a histogram that was clicked. */
  scrollToTime(time: number | string | Date): void {
    const at = logMillis(time)
    const index = rows.value.findIndex(row => row.time >= at)
    virtualizer.value.scrollToIndex(index < 0
      ? rows.value.length - 1
      : index, { align: 'start' })
  },
})
</script>

<template>
  <div
    ref="root"
    :class="ui.root({ class: [part('root'), props.class] })"
    :style="{ height: toLength(props.height) }"
    :data-fullscreen="fullscreen || undefined"
    :data-mz-motion="motionAttr"
    @keydown="onRootKeydown"
  >
    <div v-if="hasHeader" :class="ui.header({ class: part('header') })">
      <div :class="ui.heading({ class: part('heading') })">
        <slot name="title">
          <span v-if="props.title" :class="ui.title({ class: part('title') })">{{ props.title }}</span>
        </slot>
        <span v-if="rows.length || props.total !== undefined" :class="ui.count({ class: part('count') })">{{ countLabel }}</span>
      </div>
      <slot name="toolbar" />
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
      <div :class="ui.actions({ class: part('actions') })">
        <MMenu v-if="props.severityFilter" v-model="minSeverity" align="end" :disable-animation="props.disableAnimation" :ui="severityMenuUi">
          <template #trigger>
            <MButton variant="text" size="xs" :icon="minSeverity === 'default' ? 'filter_list' : SEVERITY_LOOK[minSeverity].icon" trailing-icon="arrow_drop_down" :disable-animation="props.disableAnimation" :ui="severityButtonUi">
              {{ severityButton }}
            </MButton>
          </template>
          <MListItem
            v-for="item in severityItems"
            :key="item.severity"
            :value="item.severity"
            :title="item.title"
            :ui="severityItemUi"
          >
            <template #leading>
              <MIcon :name="item.icon" :fill="item.fill" :class="item.tone" />
            </template>
          </MListItem>
        </MMenu>
        <MButton
          v-if="live !== undefined"
          :variant="live ? 'tonal' : 'text'"
          size="xs"
          :icon="live ? 'pause' : 'play_arrow'"
          :aria-pressed="live"
          :disable-animation="props.disableAnimation"
          :ui="liveButtonUi"
          @click="toggleLive"
        >
          {{ props.liveLabel }}
        </MButton>
        <MButton v-if="props.jumpButton" variant="text" size="xs" icon="vertical_align_bottom" :disabled="!rows.length" :disable-animation="props.disableAnimation" :ui="nowButtonUi" @click="jumpToNow">
          {{ props.jumpLabel }}
        </MButton>
        <slot name="actions" />
        <MMenu v-if="props.configurable" align="end" :close-on-select="false" :disable-animation="props.disableAnimation" :ui="configMenuUi">
          <template #trigger>
            <MButton variant="text" size="xs" icon="tune" :disable-animation="props.disableAnimation" :ui="configButtonUi">
              {{ props.configureLabel }}
            </MButton>
          </template>
          <MListGroup v-model="shownColumns" multiple :label="props.columnsLabel" :ui="configGroupUi">
            <MListItem v-for="choice in columnChoices" :key="choice.key" :value="choice.key" :title="choice.title" :disabled="choice.disabled" :ui="configItemUi" />
          </MListGroup>
          <MListGroup v-if="manyZones" v-model="timeZone" :label="props.timeZoneLabel" :ui="configGroupUi">
            <MListItem v-for="name in props.timeZones" :key="name" :value="name" :title="zoneName(name)" :ui="configItemUi" />
          </MListGroup>
          <MDivider :ui="configDividerUi" />
          <MListItem v-model="wrap" :title="props.wrapLabel" :ui="configItemUi" />
        </MMenu>
        <MButton
          v-if="props.fullscreenButton"
          variant="text"
          size="xs"
          data-mz-fullscreen
          :icon="fullscreen ? 'close_fullscreen' : 'open_in_full'"
          :aria-label="fullscreen ? props.exitFullscreenLabel : props.fullscreenLabel"
          :title="fullscreen ? props.exitFullscreenLabel : props.fullscreenLabel"
          :aria-pressed="fullscreen"
          :disable-animation="props.disableAnimation"
          :ui="fullscreenButtonUi"
          @click="fullscreen = !fullscreen"
        />
      </div>
    </div>

    <div v-if="rows.length || isSkeleton" aria-hidden="true" :class="ui.columns({ class: part('columns') })" :style="gridStyle">
      <span v-if="props.expandable" />
      <span v-if="isShown('severity')" />
      <span v-if="isShown('time')" :class="ui.column({ class: part('column') })">{{ props.timeLabel }} ({{ zoneText }})</span>
      <span v-for="column in extraColumns" :key="column.key" :class="ui.column({ class: [column.align === 'end' && 'text-end', part('column')] })">{{ column.label ?? column.key }}</span>
      <span :class="ui.column({ class: part('column') })">{{ props.summaryLabel }}</span>
    </div>

    <div :class="ui.body({ class: part('body') })">
      <MProgressBar
        v-if="props.loading && rows.length"
        size="xs"
        radius="none"
        :disable-animation="props.disableAnimation"
        :class="ui.progress({ class: part('progress') })"
        :ui="progressUi"
      />

      <div v-if="isSkeleton" :class="ui.scroller({ class: part('scroller') })" aria-busy="true" :aria-label="props.label ?? props.title">
        <div v-for="line in 8" :key="line" :class="ui.entry({ class: part('entry') })" :style="gridStyle">
          <span v-if="props.expandable" :class="ui.cell({ class: part('cell') })" />
          <span v-if="isShown('severity')" :class="ui.cell({ class: part('cell') })"><MSkeleton :disable-animation="props.disableAnimation" :class="ui.skeleton({ class: ['w-full', part('skeleton')] })" :ui="skeletonUi" /></span>
          <span v-if="isShown('time')" :class="ui.cell({ class: part('cell') })"><MSkeleton :disable-animation="props.disableAnimation" :class="ui.skeleton({ class: ['w-4/5', part('skeleton')] })" :ui="skeletonUi" /></span>
          <span v-for="column in extraColumns" :key="column.key" :class="ui.cell({ class: part('cell') })"><MSkeleton :disable-animation="props.disableAnimation" :class="ui.skeleton({ class: ['w-3/5', part('skeleton')] })" :ui="skeletonUi" /></span>
          <span :class="ui.cell({ class: part('cell') })"><MSkeleton :disable-animation="props.disableAnimation" :class="ui.skeleton({ class: [SKELETON_WIDTHS[line % SKELETON_WIDTHS.length], part('skeleton')] })" :ui="skeletonUi" /></span>
        </div>
      </div>

      <div v-else-if="isEmpty || (props.error && !rows.length)" :class="ui.empty({ class: part('empty') })">
        <slot name="empty">
          <MEmptyState
            size="sm"
            :icon="props.error ? 'error' : 'receipt_long'"
            :color="props.error ? 'error' : undefined"
            :title="props.error || props.emptyText"
            :description="props.error ? undefined : props.emptyDescription"
            :disable-animation="animationDisabled"
            :class="ui.emptyState({ class: part('emptyState') })"
            :ui="emptyStateUi"
          >
            <template v-if="$slots['empty-actions']" #actions>
              <slot name="empty-actions" />
            </template>
          </MEmptyState>
        </slot>
      </div>

      <div
        v-else
        ref="scroller"
        role="feed"
        :aria-label="props.label ?? props.title"
        :aria-busy="isLoading('older') || isLoading('newer') || props.loading || undefined"
        :class="ui.scroller({ class: [!mounted && props.start === 'newest' && 'flex flex-col-reverse', part('scroller')] })"
        @scroll.passive="onScroll"
      >
        <div>
          <div ref="startEdge" :class="ui.edge({ class: part('edge') })">
            <template v-if="failed.older">
              <MIcon name="error" :class="ui.edgeIcon({ class: part('edgeIcon') })" />
              <span>{{ props.loadErrorText }}</span>
              <MButton variant="text" size="xs" :disable-animation="props.disableAnimation" :ui="retryUi" @click="retry('older')">
                {{ props.retryLabel }}
              </MButton>
            </template>
            <template v-else-if="props.hasOlder">
              <Spinner :still="animationDisabled" :ui="loadSpinnerUi" />
              <span>{{ props.loadingOlderText }}</span>
            </template>
            <slot v-else name="start">
              <span>{{ props.startText }}</span>
            </slot>
          </div>

          <div :class="ui.list({ class: part('list') })" :style="{ height: listHeight }">
            <article
              v-for="item in view"
              :key="item.row.key"
              :ref="measure"
              :data-index="item.index"
              :aria-posinset="item.index + 1"
              :aria-setsize="setSize"
              :data-expanded="expandedSet.has(item.row.key) || undefined"
              :data-severity="item.row.severity"
              :tabindex="item.row.key === tabKey ? 0 : -1"
              :class="ui.entry({ class: [(props.expandable || isClickable) && 'cursor-pointer', part('entry')] })"
              :style="[gridStyle, mounted ? { position: 'absolute', top: 0, insetInline: 0, transform: `translateY(${item.start}px)` } : undefined]"
              @click="onEntryClick($event, item.row)"
              @keydown="onEntryKeydown($event, item.row, item.index)"
              @focus="focusKey = item.row.key"
            >
              <span v-if="props.expandable" :class="ui.cell({ class: part('cell') })">
                <span :class="ui.chevronBox({ class: part('chevronBox') })">
                  <button
                    type="button"
                    tabindex="-1"
                    :aria-label="props.expandLabel"
                    :aria-expanded="expandedSet.has(item.row.key)"
                    :class="ui.chevron({ class: part('chevron') })"
                    @click="toggle(item.row.key)"
                  >
                    <MIcon name="chevron_right" />
                  </button>
                </span>
              </span>
              <span v-if="isShown('severity')" :class="ui.cell({ class: part('cell') })">
                <span :class="ui.severity({ class: ['h-[1lh]', SEVERITY_LOOK[item.row.severity].tone, part('severity')] })">
                  <slot name="severity" :entry="item.row.entry" :severity="item.row.severity">
                    <MIcon :name="SEVERITY_LOOK[item.row.severity].icon" :fill="SEVERITY_LOOK[item.row.severity].fill" :label="severityName(item.row.severity)" />
                  </slot>
                </span>
              </span>
              <span v-if="isShown('time')" :class="ui.cell({ class: [ui.time(), part('cell'), part('time')] })">
                <time :datetime="Number.isFinite(item.row.time) ? new Date(item.row.time).toISOString() : undefined"><span :class="ui.date({ class: part('date') })">{{ timeParts(item.row.time)[0] }}</span>{{ timeParts(item.row.time)[1] }}</time>
              </span>
              <span
                v-for="column in extraColumns"
                :key="column.key"
                :class="ui.cell({ class: ['font-mono', wrap ? 'break-words' : 'truncate', column.align === 'end' && 'text-end tabular-nums', column.class, part('cell')] })"
              >
                <slot :name="`cell-${column.key}`" :entry="item.row.entry" :value="cellValue(item.row.entry, column)" :column="column">{{ columnText(item.row.entry, column) }}</slot>
              </span>
              <span :class="ui.cell({ class: [ui.summary({ class: part('summary') }), part('cell')] })">
                <span v-if="item.row.entry.source && isShown('source')" :class="ui.source({ class: part('source') })">{{ item.row.entry.source }}</span>
                <span :class="ui.message({ class: part('message') })">
                  <slot name="message" :entry="item.row.entry" :query="query">
                    <MHighlight v-if="query" :text="String(item.row.entry.message ?? '')" :query="query" :ui="highlightUi" />
                    <template v-else>{{ item.row.entry.message }}</template>
                  </slot>
                </span>
              </span>
              <div
                v-if="props.expandable && opened.has(item.row.key)"
                data-mz-detail
                :class="ui.detail({ class: part('detail') })"
              >
                <div :class="ui.detailFrame({ class: [expandedSet.has(item.row.key) ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]', part('detailFrame')] })">
                  <div :class="ui.detailInner({ class: part('detailInner') })">
                    <div :class="ui.detailBar({ class: part('detailBar') })">
                      <template v-if="!$slots.detail">
                        <button
                          v-for="option in (['fields', 'json'] as const)"
                          :key="option"
                          type="button"
                          :aria-pressed="detailView === option"
                          :class="ui.detailTab({ class: part('detailTab') })"
                          @click="detailView = option"
                        >
                          {{ option === 'fields' ? props.fieldsLabel : props.jsonLabel }}
                        </button>
                      </template>
                      <span :class="ui.detailActions({ class: part('detailActions') })">
                        <slot name="entry-actions" :entry="item.row.entry" />
                        <MCopyButton
                          :ui="copyUi"
                          :value="() => copyText(item.row.entry)"
                          :label="props.copyLabel"
                          :copied-label="props.copiedLabel"
                          :disable-animation="props.disableAnimation"
                          @click="emit('copy', item.row.entry)"
                        />
                      </span>
                    </div>
                    <slot name="detail" :entry="item.row.entry" :value="detailOf(item.row.entry)">
                      <dl v-if="detailView === 'fields' && fieldsOf(item.row.entry).length" :class="ui.fields({ class: part('fields') })">
                        <div v-for="field in fieldsOf(item.row.entry)" :key="field.path" :class="ui.field({ class: part('field') })">
                          <dt :class="ui.fieldKey({ class: part('fieldKey') })" :title="field.path">
                            {{ field.path }}
                          </dt>
                          <dd :class="ui.fieldValue({ class: [FIELD_TONE[field.kind], part('fieldValue')] })">
                            {{ field.text }}
                          </dd>
                        </div>
                      </dl>
                      <p v-else-if="detailView === 'fields'" :class="ui.fieldKey({ class: ['py-1', part('noFields')] })">
                        {{ props.noFieldsText }}
                      </p>
                      <pre v-else :class="ui.json({ class: part('json') })"><template v-for="(token, index) in jsonParts(detailOf(item.row.entry))" :key="index"><span v-if="token.kind === 'key'" :class="ui.jsonKey({ class: part('jsonKey') })">{{ token.text }}</span><span v-else-if="token.kind === 'string'" :class="ui.jsonString({ class: part('jsonString') })">{{ token.text }}</span><span v-else-if="token.kind === 'number'" :class="ui.jsonNumber({ class: part('jsonNumber') })">{{ token.text }}</span><span v-else-if="token.kind === 'literal'" :class="ui.jsonLiteral({ class: part('jsonLiteral') })">{{ token.text }}</span><template v-else>{{ token.text }}</template></template></pre>
                    </slot>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div v-if="failed.newer || props.hasNewer || live" :class="ui.edge({ class: part('edge') })">
            <template v-if="failed.newer">
              <MIcon name="error" :class="ui.edgeIcon({ class: part('edgeIcon') })" />
              <span>{{ props.loadErrorText }}</span>
              <MButton variant="text" size="xs" :disable-animation="props.disableAnimation" :ui="retryUi" @click="retry('newer')">
                {{ props.retryLabel }}
              </MButton>
            </template>
            <template v-else-if="props.hasNewer">
              <Spinner :still="animationDisabled" :ui="loadSpinnerUi" />
              <span>{{ props.loadingNewerText }}</span>
            </template>
            <template v-else>
              <span :class="ui.liveDot({ class: [!animationDisabled && 'animate-pulse', part('liveDot')] })" />
              <span>{{ props.liveText }}</span>
            </template>
          </div>
        </div>
      </div>

      <MButton
        v-if="showJump"
        size="xs"
        icon="arrow_downward"
        :disable-animation="props.disableAnimation"
        :class="ui.jump({ class: [!animationDisabled && 'animate-pop-in', part('jump')] })"
        :ui="jumpUi"
        @click="jumpToNow"
      >
        {{ jumpText }}
      </MButton>
    </div>

    <div v-if="$slots.footer" :class="ui.footer({ class: part('footer') })">
      <slot name="footer" />
    </div>
    <span class="sr-only" aria-live="polite">{{ announcement }}</span>
  </div>
</template>
