import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'

export type FabVariant = 'tonal' | 'filled' | 'surface'
export type FabSize = 'sm' | 'md' | 'lg'

/** Named parts of the FAB that accept extra classes through the `ui` prop. */
export interface FabSlots {
  root?: string
  icon?: string
  /** What holds the label and folds it away. */
  label?: string
}

export interface FabProps {
  /** Material Symbols icon name. A FAB without a label needs an `aria-label`. */
  icon?: string
  /** Text beside the icon, which makes it an extended FAB. Also the default slot. */
  label?: string
  /**
   * Shows the label. `false` folds it away, so that the FAB is its icon, as while a page
   * scrolls down; the label stays its accessible name. @default true
   */
  extended?: boolean
  /** `tonal` is the tone's container colour, `filled` the tone itself, `surface` a raised surface with the tone's icon. @default 'tonal' */
  variant?: FabVariant
  /** Accent family. @default 'primary' */
  color?: AccentFamily
  /** `sm` 40px, `md` 56px, `lg` 96px tall. @default 'md' */
  size?: FabSize
  /** Less shadow, for a FAB on a surface that is raised already, such as a sheet. */
  lowered?: boolean
  disabled?: boolean
  /** Makes it a link of the app: `NuxtLink` in Nuxt, `RouterLink` in a Vue app, an anchor without a router. */
  to?: string | object
  /** Renders an anchor instead of a button. */
  href?: string
  /** Native button type. @default 'button' */
  type?: 'button' | 'submit' | 'reset'
  /** Element or component to render. Defaults to `button`, or the link that `to` or `href` makes. */
  as?: string | object
  /** Corner size, from the theme's shape scale. The size decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: FabSlots
}
