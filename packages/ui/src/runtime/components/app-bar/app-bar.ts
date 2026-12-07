import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ButtonSlots } from '../button/button'

/** Named parts that accept extra classes through the `ui` prop. */
export type AppBarSlots = {
  root?: string
  /** The button that opens the navigation on a narrow layout. */
  menu?: string
  /** Around the title, or the default slot. */
  title?: string
  /** Around the `actions` slot. */
  actions?: string
} & PrefixedSlots<'menu', ButtonSlots>

export interface AppBarProps {
  /** What the page is. Replaced by the default slot, such as for a breadcrumb. */
  title?: string
  /** Of the button that opens the navigation. The layout's `menuLabel` when not set. */
  menuLabel?: string
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  /** Turn animations off (or back on with `false`). Inherits from the provider. */
  disableAnimation?: boolean
  class?: ClassValue
  /** Extra classes per part. */
  ui?: AppBarSlots
}
