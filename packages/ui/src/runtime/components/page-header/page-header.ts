import type { AccentFamily } from '../../color/roles'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { BreadcrumbItem, BreadcrumbSlots } from '../breadcrumb/breadcrumb'
import type { ButtonSlots } from '../button/button'

export type PageHeaderSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export type PageHeaderSlots = {
  root?: string
  /** Around the breadcrumb. Its own parts come under `breadcrumb…`, such as `breadcrumbLink`. */
  breadcrumb?: string
  /** The row with the title and the actions. */
  main?: string
  /** The button that goes back, the icon and the text. */
  lead?: string
  /** The button that goes back. Its own parts come under `back…`, such as `backIcon`. */
  back?: string
  /** The box of the icon. */
  icon?: string
  /** The icon in that box. */
  iconSymbol?: string
  /** The title, its meta and the description. */
  text?: string
  /** The title and its meta, on one line. */
  heading?: string
  title?: string
  /** Beside the title, from the `meta` slot. */
  meta?: string
  description?: string
  /** Around the `actions` slot. */
  actions?: string
  /** What is below: tabs, filters. */
  bottom?: string
}
& PrefixedSlots<'breadcrumb', BreadcrumbSlots>
& PrefixedSlots<'back', ButtonSlots>

export interface PageHeaderProps {
  title?: string
  /** One or two lines below the title. */
  description?: string
  /** The way to this page, above the title. */
  breadcrumb?: BreadcrumbItem[]
  /** Where the back button before the title goes: a route for the router, or an address. */
  back?: string | object
  /** Name of the back button, for a screen reader. @default 'Back' */
  backLabel?: string
  /** Material Symbols icon before the title, in a box of `color`. */
  icon?: string
  /** Accent family of the icon's box. @default 'primary' */
  color?: AccentFamily
  /** Level of the title's heading. One page has one `h1`. @default 1 */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  /** Title of 12px (`xs`), 14px, 16px, 20px or 24px (`xl`). The back button and breadcrumb follow: `xs` and `sm` take their own size, `xl` takes `lg`. @default 'md' */
  size?: PageHeaderSize
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: PageHeaderSlots
}
