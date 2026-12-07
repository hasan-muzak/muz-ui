import type { AccentFamily } from '../../color/roles'
import type { SpinnerSlots } from '../../internal/spinner'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { BadgeSlots } from '../badge/badge'
import type { RippleSlots } from '../ripple/ripple'

export type TabValue = string | number
export type TabsVariant = 'primary' | 'secondary' | 'tonal' | 'segmented'
export type TabsSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type TabsAlign = 'start' | 'center' | 'end'
export type TabsOrientation = 'horizontal' | 'vertical'
export type TabsMount = 'active' | 'visited' | 'all'

/** Named parts of a tab that accept extra classes through the `ui` prop. */
export type TabSlots = {
  /** The tab: its button or link. `class` goes here too. */
  tab?: string
  /** The element around the icon, the label and the badge. */
  content?: string
  /** The element around the icon or the spinner. */
  icon?: string
  /** The icon itself. */
  iconSymbol?: string
  /** What turns in place of the icon while it is `loading`. */
  spinner?: string
  label?: string
  /** The element around the badge. Its own parts come under `badge…`, such as `badgeLabel`. */
  badge?: string
  /** What marks the selected tab. */
  indicator?: string
} & PrefixedSlots<'badge', BadgeSlots> & PrefixedSlots<'spinner', SpinnerSlots> & PrefixedSlots<'ripple', RippleSlots>

/** Named parts that accept extra classes through the `ui` prop. Those of a tab apply to every tab, before its own. */
export type TabsSlots = {
  root?: string
  /** The bar with the tabs and the actions. */
  header?: string
  /** The element around the tabs and the scroll buttons. */
  bar?: string
  /** The element with the tabs in it, which scrolls. */
  list?: string
  /** The two buttons that scroll. */
  scroll?: string
  /** The arrows of those buttons. */
  scrollIcon?: string
  /** Around the `actions` slot. */
  actions?: string
  /** Of every tab: its button or link. */
  tab?: string
  /** Of every tab: around the icon, the label and the badge. */
  content?: string
  /** Of every tab: around the icon or the spinner. */
  icon?: string
  /** Of every tab: the icon itself. */
  iconSymbol?: string
  /** Of every tab: the spinner while it is `loading`. */
  spinner?: string
  /** Of every tab: the label. */
  label?: string
  /** Of every tab: around the badge. Its own parts come under `badge…`. */
  badge?: string
  /** Of every tab: what marks the selected one. */
  indicator?: string
  /** Of every panel. */
  panel?: string
} & PrefixedSlots<'badge', BadgeSlots> & PrefixedSlots<'spinner', SpinnerSlots> & PrefixedSlots<'ripple', RippleSlots>

export interface TabProps {
  /** Identifies the tab in `v-model`, and connects it to the panel with the same value. Not needed for a link. */
  value?: TabValue
  /** Text. Use the default slot for markup. */
  label?: string
  /** Material Symbols icon name. With an icon alone, set `aria-label`. */
  icon?: string
  /** A count or a word after the text. */
  badge?: string | number
  /** Shows a spinner in place of the icon. The tab can still be selected. */
  loading?: boolean
  disabled?: boolean
  /** With `nav`: it leads to the page that is shown now. A `to` link finds out by itself. */
  active?: boolean
  /** With `nav`: a link of the app's router, through `RouterLink`. */
  to?: string | object
  /** With `nav`: a plain link. */
  href?: string
  /** With `nav`: the link component to render, such as `NuxtLink`. */
  as?: string | object
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the tabs. */
  disableAnimation?: boolean
  /** Extra classes for the tab. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: TabSlots
}

export interface TabPanelProps {
  /** Shown while the tab with this value is selected. */
  value: TabValue
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the tabs. */
  disableAnimation?: boolean
  /** Extra classes for the panel. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
}

/** A tab as data: the props of `MTab`. Extra fields are passed on to the tab and the slots. */
export interface TabData extends TabProps {
  /** Text of its panel. Use the `panel` slot for markup. */
  content?: string
  [key: string]: unknown
}

export interface TabsProps {
  /** The tabs, when they come from data. Otherwise put `MTab`s in the default slot. */
  items?: TabData[]
  /** `primary` for the main parts of a page, `secondary` for parts within one. `tonal` and `segmented` need no line below them. @default 'primary' */
  variant?: TabsVariant
  /** Accent family of the selected tab. @default 'primary' */
  color?: AccentFamily
  /** `xs` to `xl` are 28, 36, 36, 48 and 56px tall, and 20, 24, 28, 36 and 44px in `tonal` and `segmented`. @default 'md' */
  size?: TabsSize
  /** `vertical` puts the tabs beside the panels. @default 'horizontal' */
  orientation?: TabsOrientation
  /** Where the tabs are when there is room to spare. @default 'start' */
  align?: TabsAlign
  /** No background under the pointer or when pressed. The text still changes colour and the line still moves. `tonal` and `segmented` never have one. */
  plain?: boolean
  /** Share the whole width equally. */
  stretch?: boolean
  /** Put icons above the text. */
  stacked?: boolean
  /** The tabs are links to pages, with `to` or `href`. They are then navigation for screen readers. With `items` it follows from the data. */
  nav?: boolean
  /** Arrow keys only move between tabs, and Enter or Space selects. For panels that are slow to load. */
  manual?: boolean
  /** Which panels are in the page: those that have been opened, only the open one, or all, so that the server sends them too. @default 'visited' */
  mount?: TabsMount
  /** Corner size of the tabs, from the theme's shape scale. `primary` and `secondary` are square unless it is set, and then only round away from their line. The theme decides for the others. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: TabsSlots
}
