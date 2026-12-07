import type { SpinnerSlots } from '../../internal/spinner'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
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

/** Levels of Cloud Logging, from the least to the most severe. Others (`warn`, `fatal`, `trace`) are read as these. */
/** How an expanded entry is shown: its fields one by one, or all of it as JSON. */
export type LogDetailView = 'fields' | 'json'

export type LogSeverity = 'default' | 'debug' | 'info' | 'notice' | 'warning' | 'error' | 'critical' | 'alert' | 'emergency'
/** A moment: a timestamp in milliseconds, a `Date`, or ISO text. Text without a zone is UTC. */
export type LogTime = string | number | Date
/** What tells entries apart: their `id`, or what `rowKey` gives. */
export type LogKey = string | number
export type LogViewerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
/** Where it begins: at the newest entry, at the bottom, as a terminal; or at the oldest. */
export type LogViewerStart = 'newest' | 'oldest'

/** One entry of a log. Any other fields are shown when it is expanded, and searched. */
export interface LogEntry {
  /** Tells it apart, also when older entries come in above it. */
  id?: LogKey
  time?: LogTime
  /** One of `LogSeverity`, or the name another logger uses for it. */
  severity?: LogSeverity | string
  /** The line that is shown. */
  message?: string
  /** Where it comes from, such as the service `api`: a small chip before the message. */
  source?: string
  /** The structured part, such as a JSON payload. */
  payload?: unknown
  [key: string]: unknown
}

/** Another column, between the time and the summary. */
export interface LogColumn<T extends LogEntry = LogEntry> {
  /** Names it in `hiddenColumns` and the slot `cell-<key>`. */
  key: string
  /** Text of its header. */
  label?: string
  /** Where the value is: a field, with dots for one inside another (`http.status`), or a function. @default key */
  field?: string | ((entry: T) => unknown)
  /** Writes the value. */
  format?: (value: any, entry: T) => string
  /** A number or any CSS length. @default '6rem' */
  width?: number | string
  /** Of its cells. @default 'start' */
  align?: 'start' | 'end'
  /** `false`: it cannot be hidden in Configure. @default true */
  hideable?: boolean
  /** Extra classes for its cells. */
  class?: string
}

/** Named parts that accept extra classes through the `ui` prop. */
export type LogViewerSlots = {
  /** Around everything. `class` goes here too. */
  root?: string
  /** The bar at the top: title, search and buttons. */
  header?: string
  /** The title and the count. */
  heading?: string
  /** The `title`. */
  title?: string
  /** How many entries, beside the title. */
  count?: string
  /** The buttons at the end of the header. */
  actions?: string
  /** The search field. */
  search?: string
  /** The line with the names of the columns. */
  columns?: string
  /** A name in it. */
  column?: string
  /** Below the header: the entries, the bar while loading and the jump button. */
  body?: string
  /** What scrolls. */
  scroller?: string
  /** Holds the entries, as high as all of them. */
  list?: string
  /** One entry, with its expanded part. */
  entry?: string
  /** The line of an entry. */
  row?: string
  /** A cell of the line. */
  cell?: string
  /** Holds the expand button on the first line of an entry. */
  chevronBox?: string
  /** The button that expands an entry. */
  chevron?: string
  /** The icon of the severity. */
  severity?: string
  /** The cell with the time. */
  time?: string
  /** The date in a time, before the hour. */
  date?: string
  /** The cell with the source and the message. */
  summary?: string
  /** The chip with the source. */
  source?: string
  /** The text of an entry. */
  message?: string
  /** Below an expanded entry. */
  detail?: string
  /** What opens and closes. */
  detailFrame?: string
  /** Clips what is inside while it opens. */
  detailInner?: string
  /** The buttons above it: Fields, JSON and Copy. */
  detailBar?: string
  /** Fields and JSON. */
  detailTab?: string
  /** At the end of the bar: `entry-actions` and Copy. */
  detailActions?: string
  /** The list of fields in it. */
  fields?: string
  /** A field: its name and its value. */
  field?: string
  /** The name of a field. */
  fieldKey?: string
  /** The value of a field. */
  fieldValue?: string
  /** What shows when an entry has no fields. */
  noFields?: string
  /** The pretty-printed entry in it. */
  json?: string
  /** The colours of JSON, also of the values of fields. */
  jsonKey?: string
  /** Strings, in the JSON and among the fields. */
  jsonString?: string
  /** Numbers, in the JSON and among the fields. */
  jsonNumber?: string
  /** `true`, `false` and `null`, in the JSON and among the fields. */
  jsonLiteral?: string
  /** The lines above the first and below the last entry: loading, the end, an error. */
  edge?: string
  /** The icon of a failed load in it. */
  edgeIcon?: string
  /** The dot beside Live. */
  liveDot?: string
  /** The button to the newest entries that shows while new ones arrive out of view. */
  jump?: string
  /** The bar at the bottom. */
  footer?: string
  /** The bar at the top while it is loading. */
  progress?: string
  /** The placeholders while the first entries load. */
  skeleton?: string
  /** Around the empty state, or the `empty` slot. */
  empty?: string
  /** The empty state in it. */
  emptyState?: string
} & PrefixedSlots<'search', FieldSlots>
& PrefixedSlots<'severityMenu', MenuSlots>
& PrefixedSlots<'severityButton', ButtonSlots>
& PrefixedSlots<'severityItem', ListItemSlots>
& PrefixedSlots<'liveButton', ButtonSlots>
& PrefixedSlots<'nowButton', ButtonSlots>
& PrefixedSlots<'configMenu', MenuSlots>
& PrefixedSlots<'configButton', ButtonSlots>
& PrefixedSlots<'configGroup', ListGroupSlots>
& PrefixedSlots<'configItem', ListItemSlots>
& PrefixedSlots<'configDivider', DividerSlots>
& PrefixedSlots<'fullscreenButton', ButtonSlots>
& PrefixedSlots<'progress', ProgressBarSlots>
& PrefixedSlots<'skeleton', SkeletonSlots>
& PrefixedSlots<'emptyState', EmptyStateSlots>
& PrefixedSlots<'retry', ButtonSlots>
& PrefixedSlots<'highlight', HighlightSlots>
& PrefixedSlots<'copy', CopyButtonSlots>
& PrefixedSlots<'jump', ButtonSlots>
/** The spinner while older or newer lines load: `loadSpinner`, `loadSpinnerTrack`, `loadSpinnerArc`. */
& PrefixedSlots<'loadSpinner', SpinnerSlots>

export interface LogViewerProps<T extends LogEntry = LogEntry> {
  /** The entries, the oldest first. With `server` only those that are loaded. */
  entries?: T[] | null
  /** What tells entries apart: a field or a function. Needed, so that the place stays when older entries come in. @default 'id' */
  rowKey?: string | ((entry: T) => LogKey)
  /** Heading of the header. Empty for none. @default 'Logs' */
  title?: string
  /** Name of the list for screen readers. @default title */
  label?: string
  /** More columns, between the time and the summary. */
  columns?: LogColumn<T>[]
  /** Keys of the columns that are hidden: `severity`, `time`, `source` or one of `columns`. Use `v-model:hidden-columns`. @default [] */
  hiddenColumns?: string[]
  /** Keys of the entries that are expanded. Use `v-model:expanded`. @default [] */
  expanded?: LogKey[]
  /** What the search looks for, also marked in the messages. Use `v-model:search`. Without `server` it finds the entries itself. @default '' */
  search?: string
  /** A search field in the header. */
  searchable?: boolean
  /** @default 'Search logs' */
  searchPlaceholder?: string
  /** The least severe level that is shown. Use `v-model:min-severity`. Without `server` it leaves out the others itself. @default 'default' (all) */
  minSeverity?: LogSeverity
  /** A menu in the header to choose `minSeverity`. @default true */
  severityFilter?: boolean
  /** The entries come from a server, which searches and filters them. The viewer only says what: see `search`, `minSeverity`, `@load-older` and `@load-newer`. */
  server?: boolean
  /** How many there are in all, with `server`. Beside the title, and for screen readers. */
  total?: number
  /** Zone of the timestamps: `UTC`, `local` (the visitor's, known after the first render) or a name such as `Europe/Berlin`. Use `v-model:time-zone`. @default 'UTC' */
  timeZone?: string
  /** Zones to choose from in Configure. @default ['UTC', 'local'] */
  timeZones?: string[]
  /** Writes a timestamp, in milliseconds, in a zone. @default `2026-12-05 14:03:21.123` */
  formatTime?: (time: number, timeZone: string) => string
  /** Follows new entries at the bottom while it is there, and shows a button to them while it is not. A switch in the header when set. Use `v-model:live`. */
  live?: boolean
  /** There are older entries than the first: they are asked for with `@load-older` near the top. */
  hasOlder?: boolean
  /** There are newer entries than the last that are not loaded: they are asked for with `@load-newer` near the bottom. */
  hasNewer?: boolean
  /**
   * Asked for older entries, near the top. It is an event: `@load-older`. When it returns a
   * promise, the viewer waits for it, shows that it loads, and offers to try again when it fails.
   */
  onLoadOlder?: () => unknown
  /** Asked for newer entries, near the bottom: `@load-newer`. As `onLoadOlder`. */
  onLoadNewer?: () => unknown
  /** Older entries are on their way, when the app says so and not a promise. */
  loadingOlder?: boolean
  /** Newer entries are on their way, when the app says so and not a promise. */
  loadingNewer?: boolean
  /** How near an end, in pixels, it asks for more. @default 600 */
  loadDistance?: number
  /** Everything is on its way, such as after a new search. A bar shows it, and without entries there are skeletons. */
  loading?: boolean
  /** The entries could not be loaded: says this in place of them. */
  error?: string
  /** What is shown of an entry when it is expanded. @default the whole entry */
  detail?: (entry: T) => unknown
  /** Entries can be expanded. @default true */
  expandable?: boolean
  /** Long messages wrap in place of being cut. A choice in Configure. Use `v-model:wrap`. @default false */
  wrap?: boolean
  /** Fills the window. Use `v-model:fullscreen`; Escape leaves it. @default false */
  fullscreen?: boolean
  /** A button in the header for `fullscreen`. @default true */
  fullscreenButton?: boolean
  /** A Configure menu in the header: columns, time zone, wrapping. @default true */
  configurable?: boolean
  /** A Jump to now button in the header. @default true */
  jumpButton?: boolean
  /** Where it begins. @default 'newest' */
  start?: LogViewerStart
  /** Of the whole viewer: a number or any CSS length. @default '30rem' */
  height?: number | string
  /** Height of the lines, and their text: `xs` 20px lines with 11px text, `sm` 24px, `md` and `lg` 32px with 14px, `xl` 40px with 16px. @default 'md' */
  size?: LogViewerSize
  /** Names of the levels, for icons and the severity menu. */
  severityNames?: Partial<Record<LogSeverity, string>>
  /** Shown without entries. @default 'No log entries' */
  emptyText?: string
  /** Below `emptyText`, smaller: why there are none, or what brings them. */
  emptyDescription?: string
  /** Above the first entry, when there are no older ones. The `start` slot replaces it. @default 'No older entries' */
  startText?: string
  /** Below the last entry while `live` and nothing newer is waiting. @default 'Waiting for new entries' */
  liveText?: string
  /** @default 'Loading older entries' */
  loadingOlderText?: string
  /** @default 'Loading newer entries' */
  loadingNewerText?: string
  /** When loading more failed. @default 'Could not load entries' */
  loadErrorText?: string
  /** @default 'Try again' */
  retryLabel?: string
  /** How many entries there are, beside the title. @default `${count} entries` */
  countText?: (count: number) => string
  /** The button to new entries that arrived out of view. @default `${count} new entries` */
  newEntriesText?: (count: number) => string
  /** @default 'Jump to now' */
  jumpLabel?: string
  /** @default 'Live' */
  liveLabel?: string
  /** @default 'Configure' */
  configureLabel?: string
  /** @default 'Full screen' */
  fullscreenLabel?: string
  /** @default 'Exit full screen' */
  exitFullscreenLabel?: string
  /** @default 'Severity' */
  severityLabel?: string
  /** @default 'Timestamp' */
  timeLabel?: string
  /** @default 'Summary' */
  summaryLabel?: string
  /** Name of the source column in Configure. @default 'Source' */
  sourceLabel?: string
  /** @default 'Columns' */
  columnsLabel?: string
  /** @default 'Time zone' */
  timeZoneLabel?: string
  /** @default 'Local' */
  localLabel?: string
  /** @default 'Wrap lines' */
  wrapLabel?: string
  /** Name of the button that expands an entry. @default 'Expand entry' */
  expandLabel?: string
  /** The view of the list of fields of an expanded entry. @default 'Fields' */
  fieldsLabel?: string
  /** The view of all of an expanded entry, pretty-printed. @default 'JSON' */
  jsonLabel?: string
  /** In the list of fields of an entry that has no more than its line. @default 'Nothing more in this entry.' */
  noFieldsText?: string
  /** @default 'Copy entry' */
  copyLabel?: string
  /** @default 'Copied' */
  copiedLabel?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: LogViewerSlots
}
