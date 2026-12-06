import type { AccentFamily } from '../../color/roles'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { AvatarContentProps, AvatarSlots } from '../avatar/avatar'
import type { BadgeSlots } from '../badge/badge'
import type { IconSlots } from '../icon/icon'
import type { ListEntry, ListValue } from '../list/list'
import type { MenuSlots } from '../menu/menu'

/** Named parts of a navigation rail that accept extra classes through the `ui` prop. */
/** Named parts of a rail that accept extra classes through the `ui` prop. */
export type NavigationRailSlots = {
  root?: string
  /** Above the destinations, such as a menu button or a logo. */
  header?: string
  /** The destinations together. */
  items?: string
  /** Around one destination in the list. */
  place?: string
  /** One destination: its button or link. */
  item?: string
  /** The pill behind the icon, which marks the current one. `[--mz-icon-size:2rem]` makes icon and pill larger. */
  indicator?: string
  /** The name below the icon, such as `text-sm`. */
  label?: string
  /** Below the destinations, at the bottom. */
  footer?: string
  /** The places at the bottom. */
  end?: string
}
/** The icon of every destination: `icon` is the glyph. */
& PrefixedSlots<'icon', IconSlots>
/** The count or dot of a destination: `badge`, `badgeLabel`. */
& PrefixedSlots<'badge', BadgeSlots>
/** The menu of a destination with rows: `menu` is its panel. */
& PrefixedSlots<'menu', MenuSlots>
/** Who is signed in: `account` is its box, `accountAvatar`, `accountName`, `accountMenu`… */
& PrefixedSlots<'account', AccountSlots>

/** Named parts of the account box at the bottom of a rail or a sidebar. */
export type AccountSlots = {
  /** The box: the avatar, or the row with the name. */
  root?: string
  /** The name and the description, in a row. */
  text?: string
  name?: string
  description?: string
  /** The arrows at the end of a row. */
  icon?: string
  /** Name and description at the top of the menu. */
  heading?: string
}
/** The avatar: `avatar` is its root, `avatarBox` its shape. */
& PrefixedSlots<'avatar', AvatarSlots>
/** The menu it opens: `menu` is its panel. */
& PrefixedSlots<'menu', MenuSlots>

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
