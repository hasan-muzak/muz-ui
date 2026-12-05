import type { AccentFamily } from '../../color/roles'
import type { ClassValue } from '../../utils/tv'
import type { AvatarContentProps } from '../avatar/avatar'
import type { ListEntry, ListValue } from '../list/list'

/** Named parts of a navigation rail that accept extra classes through the `ui` prop. */
export interface NavigationRailSlots {
  root?: string
  /** Above the destinations, such as a menu button or a logo. */
  header?: string
  /** The destinations together. */
  items?: string
  /** One destination: its button or link. */
  item?: string
  /** The pill behind the icon, which marks the current one. */
  indicator?: string
  icon?: string
  label?: string
  badge?: string
  /** Below the destinations, at the bottom. */
  footer?: string
  /** The places at the bottom. */
  end?: string
  /** The avatar of who is signed in. */
  account?: string
}

/** A destination of a rail. */
export interface NavigationRailItem {
  /** Below the icon. Short: one word fits. */
  label: string
  /** Material Symbols icon name. It is filled while it is the current one. */
  icon: string
  /** What it stands for with `v-model`. */
  value?: ListValue
  /** It is the current one. A `to` link finds out by itself. */
  active?: boolean
  /** A count on the icon, or `true` for a dot. */
  badge?: string | number | boolean
  /** Rows of a menu next to it, in place of choosing it. */
  items?: ListEntry[]
  /** At the bottom of the rail, such as settings. */
  end?: boolean
  disabled?: boolean
  href?: string
  to?: string | object
  [key: string]: unknown
}

/** Who is signed in: an avatar at the very bottom, with a menu of what they can do. */
export interface NavigationAccount extends AvatarContentProps {
  /** Their name. The initials and the colour of the avatar come from it. */
  name: string
  /** Below the name, such as the email. */
  description?: string
  /** Rows of its menu, such as the profile and signing out. Without them it is only the avatar. */
  items?: ListEntry[]
  /** Of the button, for screen readers. @default 'Account: ' and the name */
  label?: string
}

export interface NavigationRailProps {
  /** The destinations, from top to bottom. Three to seven read well. */
  items?: NavigationRailItem[]
  /** Accent family of the indicator. @default 'secondary' */
  color?: AccentFamily
  /** Of the labels: a number (`13` is `0.8125rem`) or any CSS length. @default 12 */
  fontSize?: number | string
  /** Of the icons: a number or any CSS length. The pill grows with it. @default 24 */
  iconSize?: number | string
  /** Who is signed in, at the very bottom: an avatar that opens a menu. */
  account?: NavigationAccount
  /** Where the destinations are: at the top, below the header, or in the middle. @default 'start' */
  align?: 'start' | 'center'
  /** Name for screen readers, such as `Main`. */
  label?: string
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: NavigationRailSlots
}
