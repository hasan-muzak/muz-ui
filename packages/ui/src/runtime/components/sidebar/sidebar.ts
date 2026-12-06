import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ButtonSlots } from '../button/button'
import type { ListEntry, ListSize, ListSlots, ListValue } from '../list/list'
import type { AccountSlots, NavigationAccount, NavigationRailSlots } from '../navigation-rail/navigation-rail'

/** How it stands apart from the page: not at all, by a line, or by its own colour. */
export type SidebarVariant = 'plain' | 'bordered' | 'filled'

/** Named parts of a sidebar that accept extra classes through the `ui` prop. */
export type SidebarSlots = {
  root?: string
  /** All but the rail: header, rows and footer. */
  panel?: string
  header?: string
  /** What the `header` slot holds, beside the button that folds it. */
  headerContent?: string
  /** The button that folds it in and out. */
  toggle?: string
  /** The name of the section, above its rows, beside a rail. */
  title?: string
  /** What scrolls: the rows. */
  body?: string
  /** The list of rows. */
  list?: string
  footer?: string
  /** Who is signed in, below the footer, without a rail. */
  account?: string
}
/**
 * The rail of the sections: `rail` is its root (`border-e border-outline-variant` puts a line
 * between it and the rows), `railItem`, `railIcon`, `railLabel`, `railIndicator`, `railAccountAvatar`…
 */
& PrefixedSlots<'rail', NavigationRailSlots>
/** The rows: `list`, `listItem`, `listItemTitle`, `listItemIcon`, `listGroupLabel`… */
& PrefixedSlots<'list', ListSlots>
/** The button that folds it: `toggle`, `toggleIcon`. */
& PrefixedSlots<'toggle', ButtonSlots>
/** Who is signed in without a rail: `account` is the space around it, `accountName`, `accountAvatar`… */
& PrefixedSlots<'account', AccountSlots>

/** A part of the app with its own rows, such as Measure or Protect. */
export interface SidebarSection {
  /** In the rail, below its icon. Short: one word fits. */
  label: string
  /** Material Symbols icon name. */
  icon: string
  /** What it stands for in `v-model:section`. The label when not set. */
  value?: ListValue
  /** Its rows, groups and dividers, as in `MList`. */
  items: ListEntry[]
  /** A count on the icon, or `true` for a dot. */
  badge?: string | number | boolean
  /** At the bottom of the rail, such as settings. */
  end?: boolean
  disabled?: boolean
}

export interface SidebarProps {
  /** The rows, when there are no sections: rows, groups and dividers, as in `MList`. */
  items?: ListEntry[]
  /** Parts of the app, each with its rows. Chosen in a rail beside them. */
  sections?: SidebarSection[]
  /** `plain` is part of what it is on, `bordered` has a line at its end, `filled` its own colour. @default 'plain' */
  variant?: SidebarVariant
  /** Who is signed in, at the very bottom: an avatar in the rail, or a row with the name without one. Its `items` are a menu. */
  account?: NavigationAccount
  /** Can be folded to its icons. @default true */
  collapsible?: boolean
  /** Of the rows when it is open: a number or any CSS length. @default '16rem' */
  width?: number | string
  /** Of the rows, as a list's: `xs` 24px, `sm` 28px, `md` and `lg` 44px, `xl` 56px. @default 'md' */
  size?: ListSize
  /** Accent family of what is selected. @default 'secondary' */
  color?: AccentFamily
  /** Corners of the rows. Pills in Material, as in the spec. */
  itemRadius?: Radius
  /** Name for screen readers. @default 'Main' */
  label?: string
  /** Of the button that folds it in. @default 'Collapse sidebar' */
  collapseLabel?: string
  /** Of the button that folds it out. @default 'Expand sidebar' */
  expandLabel?: string
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: SidebarSlots
}
