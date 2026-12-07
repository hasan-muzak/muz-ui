import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { MenuSlots } from '../menu/menu'
import type { RippleSlots } from '../ripple/ripple'

export type BreadcrumbSeparator = 'arrow' | 'slash' | 'dot'
export type BreadcrumbSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export type BreadcrumbSlots = {
  root?: string
  /** The list of the pages. */
  list?: string
  /** One page, with the separator before it. */
  item?: string
  /** The link, or the text of the current page. */
  link?: string
  /** The icon before a page's name. */
  icon?: string
  /** The name of a page. */
  label?: string
  /** What stands between two pages. */
  separator?: string
  /** The arrow of the `arrow` separator. */
  separatorIcon?: string
  /** The button with the pages that are left out. */
  more?: string
  /** The icon of that button. */
  moreIcon?: string
} & PrefixedSlots<'menu', MenuSlots>
/** The press feedback of the button of hidden items: `moreRipple`, `moreRippleWave`. */
& PrefixedSlots<'moreRipple', RippleSlots>

/** One page on the way. Extra fields are passed on to the slots. */
export interface BreadcrumbItem {
  label: string
  /** Material Symbols name before the text. */
  icon?: string
  /** Only the icon is shown. The label is read by screen readers. */
  iconOnly?: boolean
  /** A link of the app's router. */
  to?: string | object
  href?: string
  [key: string]: unknown
}

export interface BreadcrumbProps {
  /** The pages from the top to the current one, which is last. */
  items?: BreadcrumbItem[]
  /** What is between them. @default 'arrow' */
  separator?: BreadcrumbSeparator
  /** Show this many, at least two: the first and the last ones. The others are in a menu behind `…`. */
  max?: number
  /** Accessible name of the button with that menu. @default 'Show more' */
  moreLabel?: string
  /** `xs` and `sm` 11px, `md` and `lg` 14px, `xl` 16px text; the gaps and icons grow at every step. @default 'md' */
  size?: BreadcrumbSize
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: BreadcrumbSlots
}
