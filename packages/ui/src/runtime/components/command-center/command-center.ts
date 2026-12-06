import type { AccentFamily } from '../../color/roles'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { AvatarData } from '../avatar/avatar'

export type CommandValue = string | number
export type CommandFilters = 'chips' | 'side'
export type CommandSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export interface CommandCenterSlots {
  /** The box, in the dialog or on the page. */
  root?: string
  /** The search line. */
  header?: string
  input?: string
  /** The groups to choose from: chips above, or a list beside the results. */
  filters?: string
  /** What scrolls. */
  results?: string
  group?: string
  groupLabel?: string
  /** One result in a list. */
  item?: string
  /** One result in a group of `tiles`. */
  tile?: string
  empty?: string
  /** The keys at the bottom. */
  footer?: string
}

export interface CommandItem {
  /** What it is called. Searched. */
  label: string
  /** A line below it. Searched. */
  description?: string
  /** Other words it is found by, such as `invoice` for Billing. */
  keywords?: string[]
  /** Tells it apart, in `@select`. */
  value?: CommandValue
  /** Material Symbols icon name. */
  icon?: string
  /** A picture or initials in place of the icon, such as a person. */
  avatar?: string | AvatarData
  /** Puts the icon in a circle of this colour. */
  color?: LabelColor
  /** Keys that do the same elsewhere, such as `mod+shift+p`. Only shown. */
  shortcut?: string | string[]
  /** A count or a word after it, such as `New`. */
  badge?: string | number
  /** Opens a page of its own with these, with a button back. It is then not chosen itself. They are found from the start too. */
  items?: CommandItem[]
  /** As `items`, in groups. */
  groups?: CommandGroup[]
  /** Of the search on its page. */
  placeholder?: string
  /** A page of the router. Becomes a link. */
  to?: string | object
  /** An address. Becomes a link. */
  href?: string
  disabled?: boolean
  /** Leaves the command center open when it is chosen. */
  keepOpen?: boolean
  /** Called when it is chosen, besides `@select`. */
  onSelect?: () => void
  [key: string]: unknown
}

export interface CommandGroup {
  /** Its heading, and its name among the filters. */
  label?: string
  /** Tells it apart among the filters. The label when not set. */
  value?: CommandValue
  /** Of its filter. */
  icon?: string
  items: CommandItem[]
  /** `tiles` lays them side by side, as quick actions. @default 'list' */
  layout?: 'list' | 'tiles'
  /** Most that are shown; a last row opens all of them. */
  max?: number
  /** Only shown before anything is typed, such as recent ones or quick actions. */
  idle?: boolean
}

export interface CommandCenterProps {
  /** Groups of things to do or go to. */
  groups?: CommandGroup[]
  /** Things to do or go to, without groups. */
  items?: CommandItem[]
  /** The box on the page, without the dialog and the shortcut. */
  inline?: boolean
  /** Keys that open it from anywhere, `mod` being ⌘ on a Mac and Ctrl elsewhere. `false` for none. @default 'mod+k' */
  shortcut?: string | false
  /** Groups to choose from: chips above the results, or a list beside them. Leave out for neither. */
  filters?: CommandFilters
  /** Groups side by side, two by two, where there is room. */
  columns?: boolean
  /** Width, as a dialog's: `xs` 320px, `sm` 384px, `md` 480px, `lg` 640px, `xl` 896px. @default 'lg' */
  size?: CommandSize
  /** Most the results are tall, with `inline`: a number or any CSS length. @default '24rem' */
  height?: number | string
  /** Accent family of the chosen filter and the icons in circles. @default 'primary' */
  color?: AccentFamily
  /** Results are on their way. What is there stays. */
  loading?: boolean
  /** The app finds the results, such as on a server: what is typed does not hide any. */
  ignoreFilter?: boolean
  /** @default 'Search or jump to' */
  placeholder?: string
  /** Names the box for screen readers. @default 'Command center' */
  label?: string
  /** @default 'No results' */
  emptyText?: string
  /** Below `emptyText`. @default 'Try other words, or fewer of them.' */
  emptyDescription?: string
  /** Of the filter that shows every group. @default 'All' */
  allLabel?: string
  /** Of the last row of a group with `max`; `{count}` is how many there are. @default 'See all {count}' */
  moreLabel?: string
  /** @default 'Back' */
  backLabel?: string
  /** @default 'Clear' */
  clearLabel?: string
  /** What a screen reader hears while `loading`. @default 'Loading' */
  loadingLabel?: string
  /** Keys at the bottom that say how to move, choose and leave. @default true */
  hints?: boolean
  /** @default 'Navigate' */
  navigateLabel?: string
  /** @default 'Select' */
  selectLabel?: string
  /** @default 'Close' */
  closeLabel?: string
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the box. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: CommandCenterSlots
}
