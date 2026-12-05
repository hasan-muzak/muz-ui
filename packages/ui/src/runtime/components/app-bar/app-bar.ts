import type { ClassValue } from '../../utils/tv'

/** Named parts that accept extra classes through the `ui` prop. */
export interface AppBarSlots {
  root?: string
  /** The button that opens the navigation on a narrow layout. */
  menu?: string
  title?: string
  actions?: string
}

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
