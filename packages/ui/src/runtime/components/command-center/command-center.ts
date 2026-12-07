import type { AccentFamily } from '../../color/roles'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { AvatarData, AvatarSlots } from '../avatar/avatar'
import type { BadgeSlots } from '../badge/badge'
import type { ButtonSlots } from '../button/button'
import type { ChoiceGroupSlots } from '../choice/choice'
import type { DialogSlots } from '../dialog/dialog'
import type { EmptyStateSlots } from '../empty-state/empty-state'
import type { HighlightSlots } from '../highlight/highlight'
import type { KbdSlots } from '../kbd/kbd'
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { RippleSlots } from '../ripple/ripple'

export type CommandValue = string | number
export type CommandFilters = 'chips' | 'side'
export type CommandSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export type CommandCenterSlots = {
  /** The box, in the dialog or on the page. */
  root?: string
  /** The search line. */
  header?: string
  /** What is typed in. */
  input?: string
  /** Before the input: the way back, the search icon and the page. */
  start?: string
  /** The button back from a page. */
  back?: string
  /** The button that closes it, on a phone. */
  close?: string
  /** The search icon before the input. */
  lead?: string
  /** The search icon itself, in `lead`. */
  leadSymbol?: string
  /** The page it is on, before the input. */
  crumb?: string
  crumbLabel?: string
  /** The arrow after the page. */
  crumbIcon?: string
  /** After the input: the button that clears it. */
  trail?: string
  /** The line on the edge of the search line while `loading`. */
  progress?: string
  /** The groups to choose from, both the chips above and the list beside the results. */
  filters?: string
  /** The chips above the results. */
  chips?: string
  /** The results, and the list of groups beside them. */
  body?: string
  /** The list of groups beside the results, with `filters="side"`. */
  side?: string
  /** One group in it. */
  sideItem?: string
  sideIcon?: string
  sideLabel?: string
  /** How many results the group has. */
  sideCount?: string
  /** What scrolls. */
  results?: string
  /** The groups of results together. */
  sections?: string
  group?: string
  groupLabel?: string
  /** One result in a list. */
  item?: string
  /** What is chosen: all of the row. */
  itemAction?: string
  /** The element around its icon or picture. */
  itemLeading?: string
  itemIcon?: string
  /** Its icon in a coloured circle, for an item with `color`. */
  circle?: string
  /** The icon itself, in `circle`. */
  circleSymbol?: string
  itemText?: string
  itemTitle?: string
  /** The pages above it, before its title, when it is found on one. */
  path?: string
  itemDescription?: string
  /** Its badge, keys and the arrow to its page. */
  itemTrailing?: string
  /** The arrow of an item that opens a page. */
  arrow?: string
  /** The last row of a group with `max`, which shows the rest. */
  more?: string
  /** A group of `tiles`. */
  tiles?: string
  /** One result in a group of `tiles`. */
  tile?: string
  tileIcon?: string
  /** The icon itself, in `tileIcon`. */
  tileIconSymbol?: string
  tileLabel?: string
  tileDescription?: string
  /** Around the message when nothing is found, or while it looks. */
  empty?: string
  /** The message itself. */
  emptyState?: string
  /** The keys at the bottom. */
  footer?: string
  /** One key and what it does. */
  hint?: string
  /** The `footer` slot, at the end of the keys. */
  footerEnd?: string
  /** The dialog's header. Only screen readers read it: the title names the dialog. */
  dialogHeader?: string
  /** The dialog's body, around the box. */
  dialogBody?: string
}
/** The parts of the dialog it opens in: `dialog`, `dialogOverlay`… */
& PrefixedSlots<'dialog', DialogSlots>
/** The parts of the button back: `backIcon`… */
& PrefixedSlots<'back', ButtonSlots>
/** The parts of the button that closes it: `closeIcon`… */
& PrefixedSlots<'close', ButtonSlots>
/** The button that clears what is typed: `clear`, `clearIcon`… */
& PrefixedSlots<'clear', ButtonSlots>
/** The parts of the loading line: `progressBar`, `progressTrack`… */
& PrefixedSlots<'progress', ProgressBarSlots>
/** The filter chips: `chipGroup`, `chipGroupItems`… */
& PrefixedSlots<'chipGroup', ChoiceGroupSlots>
/** The counts on the chips: `chipBadge`, `chipBadgeLabel`… */
& PrefixedSlots<'chipBadge', BadgeSlots>
/** The parts of the picture of a result: `itemAvatarImage`… */
& PrefixedSlots<'itemAvatar', AvatarSlots>
/** The picture of a tile: `tileAvatar`, `tileAvatarImage`… */
& PrefixedSlots<'tileAvatar', AvatarSlots>
/** The badge of a result: `itemBadge`, `itemBadgeLabel`… */
& PrefixedSlots<'itemBadge', BadgeSlots>
/** The keys of a result's shortcut: `itemKbd`, `itemKbdKey`… */
& PrefixedSlots<'itemKbd', KbdSlots>
/** The keys in the footer: `hintKbd`, `hintKbdKey`… */
& PrefixedSlots<'hintKbd', KbdSlots>
/** What is found in a title or description: `itemHighlight`, `itemHighlightMark`… */
& PrefixedSlots<'itemHighlight', HighlightSlots>
/** The parts of the message: `emptyStateIcon`, `emptyStateTitle`… */
& PrefixedSlots<'emptyState', EmptyStateSlots>
/** The press feedback of a quick tile: `tileRipple`, `tileRippleWave`. */
& PrefixedSlots<'tileRipple', RippleSlots>
/** The press feedback of a row: `itemRipple`, `itemRippleWave`. */
& PrefixedSlots<'itemRipple', RippleSlots>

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
