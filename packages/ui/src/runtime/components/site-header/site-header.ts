import type { AccentFamily } from '../../color/roles'
import type { ResolvedScheme } from '../../config'
import type { LandingLook } from '../../utils/landing'
import type { ClassValue } from '../../utils/tv'
import type { DrawerProps } from '../drawer/drawer'

/**
 * Where the parts of the bar are:
 * - `center`: the brand at the start, the items in the middle, the actions at the end.
 * - `start`: the brand and the items together at the start, the actions at the end.
 * - `split`: the brand in the middle, half of the items on either side of it.
 * - `pill`: everything in a pill as wide as its content, floating in the middle.
 */
export type SiteHeaderLayout = 'center' | 'start' | 'split' | 'pill'
/** `sm` 48px, `md` 56px, `lg` 64px tall. */
export type SiteHeaderSize = 'sm' | 'md' | 'lg'
/** Below this width of the header the items go into a drawer behind a menu button: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px. */
export type SiteHeaderCollapse = 'sm' | 'md' | 'lg' | 'xl'
/**
 * How the links of a mega menu are laid out:
 * - `columns`: a column per group with its heading, the featured card at the end.
 * - `featured`: the featured card at the start, the links beside it in two columns.
 * - `grid`: every link as a tile with a larger icon, as wide as the page.
 */
export type SiteNavPanelLayout = 'columns' | 'featured' | 'grid'

/** A link in a menu, a mega menu or the footer row of one. */
export interface SiteNavLink {
  label: string
  /** A line under the label. */
  description?: string
  /** Material Symbols name. */
  icon?: string
  /** A link of the app (`NuxtLink`, `RouterLink`, an anchor without a router). */
  to?: string | object
  /** A plain anchor. */
  href?: string
  /** A short word beside the label, such as `New`. */
  badge?: string
  /** It is the current page. A `to` link is marked by the router without this. */
  active?: boolean
  /** Opens in a new tab, with an arrow beside the label. */
  external?: boolean
}

/** A column of a mega menu. */
export interface SiteNavGroup {
  /** The column's heading. */
  label?: string
  links: SiteNavLink[]
}

/** The card of a mega menu that points at one thing. */
export interface SiteNavFeatured {
  title: string
  description?: string
  /** The words of its link at the bottom, such as `Read the story`. */
  label?: string
  /** Material Symbols name, in a box above the title. */
  icon?: string
  /** A picture above the title, in place of the icon. */
  image?: string
  to?: string | object
  href?: string
}

/** The row at the bottom of a mega menu. */
export interface SiteNavFooter {
  /** Quiet text before the links, such as `Build with`. */
  label?: string
  links?: SiteNavLink[]
}

/** An entry of the header: a link, a small menu (`links`) or a mega menu (`groups`). */
export interface SiteNavItem {
  label: string
  /** Names the item for v-model and its panel slot, `panel-<value>`. Its position when not set. */
  value?: string
  /** Material Symbols name, shown in the drawer. */
  icon?: string
  /** Without a menu: where the item goes. */
  to?: string | object
  href?: string
  /** Without a menu: it is the current page. A `to` link is marked by the router without this. */
  active?: boolean
  /** A short word beside the label, such as `New`. */
  badge?: string
  /** A small menu: a list of links under the item. */
  links?: SiteNavLink[]
  /** A mega menu: columns of links. */
  groups?: SiteNavGroup[]
  /** A card in the mega menu. */
  featured?: SiteNavFeatured
  /** A row at the bottom of the mega menu. */
  footer?: SiteNavFooter
  /** How the mega menu is laid out. @default 'columns' */
  layout?: SiteNavPanelLayout
}

/** What the announcement bar above the header says. */
export interface SiteHeaderAnnouncement {
  label: string
  /** A short word before the text, such as `New`. */
  badge?: string
  /** Material Symbols name before the text. */
  icon?: string
  /** The whole text becomes a link. */
  to?: string | object
  href?: string
  /** The words of the link after the text, such as `Read more`. */
  linkLabel?: string
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface SiteHeaderSlots {
  root?: string
  /** The announcement bar above the header. */
  announcement?: string
  /** The bar: its background, line and corners. */
  bar?: string
  /** The box as wide as the page, inside the bar. */
  container?: string
  brand?: string
  /** The list of items. */
  list?: string
  /** An item that opens a menu. */
  trigger?: string
  /** An item that is a link. */
  link?: string
  indicator?: string
  /** The box under the bar that menus open in, and that changes its size between them. */
  viewport?: string
  /** The inside of a menu. */
  panel?: string
  /** A link in a menu. */
  panelLink?: string
  featured?: string
  /** The row at the bottom of a mega menu. */
  footer?: string
  actions?: string
  /** The button that opens the drawer. */
  menu?: string
}

export interface SiteHeaderProps {
  /** The entries of the header, and of its drawer on a narrow screen. */
  items?: SiteNavItem[]
  /** The name of the site, beside the logo. Replaced by the `brand` slot. */
  brand?: string
  /** Material Symbols name of the logo. */
  logo?: string
  /** Where the brand goes. @default '/' */
  brandTo?: string | object
  /** How it looks. The landing frame around it decides when not set, else `lined`. */
  look?: LandingLook
  /** Where the brand, the items and the actions are. @default 'center' */
  layout?: SiteHeaderLayout
  /** @default 'md' */
  size?: SiteHeaderSize
  /** Accent family of the `soft` look's tint and of badges. The frame's or section's around it, else the look's: `tertiary` in `soft`, `primary` in the others. */
  color?: AccentFamily
  /** The scheme of the bar and its menus, such as a dark bar on a light page. `contrast` is `dark` when not set. */
  scheme?: ResolvedScheme
  /** Stays at the top of the page while it scrolls. @default true */
  sticky?: boolean
  /** No background while the page is at the top; a surface (and a line) once it scrolls. @default true */
  transparent?: boolean
  /** Blurs what scrolls under the bar. @default true */
  blur?: boolean
  /** Slides away while the page goes down, and comes back when it goes up. */
  hideOnScroll?: boolean
  /** What scrolls, as an element or a selector. The nearest box that scrolls, else the window. */
  scrollTarget?: string | HTMLElement
  /** Below this width of the header, the items move into a drawer. @default 'lg' */
  collapse?: SiteHeaderCollapse
  /**
   * Where a menu opens. `center` is the middle of the bar, the same place for every item, so
   * going from one item to the next changes what the menu holds and not where it is. `trigger`
   * is under the item that opened it.
   * @default 'center'
   */
  menuAlign?: 'center' | 'trigger'
  /** Opens a menu when the pointer rests on its item, after `openDelay` ms. With `false` only a press opens it. @default true */
  hover?: boolean
  /** Milliseconds the pointer rests on an item before its menu opens. @default 150 */
  openDelay?: number
  /** Milliseconds after leaving one item in which the next opens at once. @default 300 */
  skipDelay?: number
  /** The bar above the header. Replaced by the `announcement` slot. */
  announcement?: string | SiteHeaderAnnouncement
  /** The announcement has a close button. @default true */
  announcementDismissible?: boolean
  /** Accessible name of the announcement's close button. @default 'Dismiss' */
  announcementCloseLabel?: string
  /** Accessible name of the navigation. @default 'Main' */
  label?: string
  /** Accessible name of the button that opens the drawer. @default 'Open menu' */
  menuLabel?: string
  /** Props of the drawer on a narrow screen, such as `side` or `size`. */
  drawerProps?: Partial<Omit<DrawerProps, 'title'>>
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: SiteHeaderSlots
}

/** The parts of a menu, from the header's recipe. */
export const PANEL_LAYOUTS = ['list', 'columns', 'featured', 'grid'] as const
export type PanelKind = typeof PANEL_LAYOUTS[number]

/** The item's value: its own, or its position. */
export function itemValue(item: SiteNavItem, index: number): string {
  return item.value ?? `item-${index}`
}

/** It opens a menu, from data or a slot. */
export function panelKind(item: SiteNavItem): PanelKind | undefined {
  if (item.groups?.length || item.featured)
    return item.layout ?? 'columns'
  if (item.links?.length)
    return 'list'
  return undefined
}
