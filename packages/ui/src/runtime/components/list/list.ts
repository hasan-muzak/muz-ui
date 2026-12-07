import type { AccentFamily } from '../../color/roles'
import type { SpinnerSlots } from '../../internal/spinner'
import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { AvatarData, AvatarSlots } from '../avatar/avatar'
import type { RippleSlots } from '../ripple/ripple'

export type ListValue = string | number | boolean
export type ListSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type ListVariant = 'inset' | 'flush'

/** Named parts of a list that accept extra classes through the `ui` prop. */
export type ListSlots = {
  root?: string
}
/** Every row in it: `item` is the row, `itemTitle` its title, `itemAvatarBox` its avatar's shape. */
& PrefixedSlots<'item', ListItemSlots>
/** Every group in it: `group`, `groupLabel`, `groupItems`. */
& PrefixedSlots<'group', ListGroupSlots>

/** Named parts of a group that accept extra classes through the `ui` prop. */
export interface ListGroupSlots {
  root?: string
  label?: string
  /** The arrow of a `collapsible` heading. */
  arrow?: string
  /** The list of its items. */
  items?: string
  /** What folds away under a `collapsible` heading. */
  panel?: string
}

/** Named parts of an item that accept extra classes through the `ui` prop. */
export type ListItemSlots = {
  /** The list item around the row and the items inside it. Not there in a menu. */
  item?: string
  /** What you see as one row. `class` goes here too. */
  row?: string
  /** The button or link: all of the row but its `actions`. */
  action?: string
  /** The element around the icon, the picture or the `leading` slot. */
  leading?: string
  icon?: string
  avatar?: string
  text?: string
  title?: string
  description?: string
  trailing?: string
  /** The check mark. */
  check?: string
  /** The arrow of an item with items inside. */
  arrow?: string
  actions?: string
  /** The button that shows what is inside, beside a row that is a link. */
  toggle?: string
  /** What folds away: the list inside it. */
  panel?: string
  /** The list inside it. */
  items?: string
}
/** The avatar of the row: `avatar` is its root, `avatarBox` its shape, `avatarInitials` the letters. */
& PrefixedSlots<'avatar', AvatarSlots>
/** The press feedback of the row: `ripple`, `rippleWave`. */
& PrefixedSlots<'ripple', RippleSlots>
/** The press feedback of the button that opens its items: `toggleRipple`, `toggleRippleWave`. */
& PrefixedSlots<'toggleRipple', RippleSlots>
/** The spinner of a `loading` row, in `leading`: `spinner`, `spinnerTrack`, `spinnerArc`. */
& PrefixedSlots<'spinner', SpinnerSlots>

/** Settings a list or menu hands to every row in it. */
export interface ListLookProps {
  /** `inset` rows have corners and space around them, `flush` ones go from edge to edge. */
  variant?: ListVariant
  /** Accent family of what is selected. @default 'primary' */
  color?: AccentFamily
  /** `xs` rows are 24px tall with 12px text, `sm` 28px with 12px, `md` 44px with 14px, `lg` 44px with 14px and larger avatars, `xl` 56px with 16px. @default 'md' */
  size?: ListSize
  /** Corner size of the rows, from the theme's shape scale. `full` makes them pills. Always square in `sharp` mode. */
  itemRadius?: Radius
}

export interface ListItemProps {
  /** Text. Use the default slot for markup. */
  title?: string
  /** Smaller text below the title. */
  description?: string
  /** Leading Material Symbols icon name. */
  icon?: string
  /** Address of a round picture before the text, or an object with the props of `MAvatar`. */
  avatar?: string | AvatarData
  /** Keep room for an icon, to line up with rows that have one. */
  inset?: boolean
  /** Text at the end, such as a count or a keyboard shortcut. */
  trailing?: string | number
  /** Accent family of the whole row, such as `error` for deleting. Not set, a row is grey until it is selected. */
  color?: AccentFamily
  /** What it stands for in a list, group or menu with `v-model`, and in `v-model:opened`. */
  value?: ListValue
  /** It is the one that is shown now: the current page, the open message. A `to` link finds out by itself. */
  active?: boolean
  /** Items inside it. They fold out in a list, and are a submenu in a menu and in a `rail`. Use the `items` slot for markup. */
  items?: ListEntry[]
  /** In a menu: whether choosing it closes the menu. By default it does, unless it is a checkbox. */
  closeOnSelect?: boolean
  /** Shows a spinner in place of the icon and blocks it. */
  loading?: boolean
  disabled?: boolean
  /** Makes it a link. */
  href?: string
  /** Makes it a link of the app's router, through `RouterLink`. It is `active` on its own page. */
  to?: string | object
  /** Element or component to render, such as `NuxtLink`, or `label` for a row around a switch. Defaults to a link or `button`. */
  as?: string | object
  /** Corner size, from the theme's shape scale. The list decides when not set. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the list. */
  disableAnimation?: boolean
  /** Extra classes for the row. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: ListItemSlots
}

/** A row as data: the props of `MListItem`. Anything else, such as `onClick`, is passed on to it and to the slots. */
export interface ListItemData extends ListItemProps {
  type?: 'item'
  /** Whether its items are shown at first. */
  open?: boolean
  [key: string]: unknown
}
/** A group as data: the props of `MListGroup`. */
export interface ListGroupData extends Omit<ListGroupProps, 'items'> {
  type: 'group'
  items: ListEntry[]
  /** With `collapsible`: whether its rows are shown at first. @default true */
  open?: boolean
}
export interface ListDividerData {
  type: 'divider'
  label?: string
}
export type ListEntry = ListItemData | ListGroupData | ListDividerData

export interface ListGroupProps {
  /** Heading. Use the `label` slot for markup. */
  label?: string
  /** The heading folds its rows in and out, with `v-model:open`. Not in a menu or a rail. */
  collapsible?: boolean
  /** The rows, when they come from data. Otherwise put them in the default slot. */
  items?: ListEntry[]
  /** Any number can be selected, and `v-model` is a list. */
  multiple?: boolean
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the list. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: ListGroupSlots
}

export interface ListProps extends ListLookProps, SurfaceProps {
  /** The rows, when they come from data. Otherwise put them in the default slot. */
  items?: ListEntry[]
  /** Any number can be selected, and `v-model` is a list. */
  multiple?: boolean
  /** Only icons, for a narrow sidebar. Text becomes a tooltip, and items inside an item a menu. */
  rail?: boolean
  /** Lines between the rows. */
  divided?: boolean
  /** A line down the side of the items inside an item. */
  guides?: boolean
  /** Rows of a navigation drawer, as Material's: their text quiet until pointed at, the current one in its indicator with the strongest text. */
  navigation?: boolean
  /** Corner size of the list, from the theme's shape scale. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. Set the parts of every row through the provider's `defaults`. */
  ui?: ListSlots
}
