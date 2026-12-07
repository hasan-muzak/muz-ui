import type { AccentFamily } from '../../color/roles'
import type { SpinnerSlots } from '../../internal/spinner'
import type { Radius } from '../../utils/radius'
import type { Elevation } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { RippleSlots } from '../ripple/ripple'

export type FabVariant = 'tonal' | 'filled' | 'surface'
export type FabSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
/** What a FAB does while the page scrolls down. */
export type FabScroll = 'fold' | 'hide'
export type FabPosition = 'bottom-end' | 'bottom-start' | 'bottom' | 'top-end' | 'top-start' | 'top'

/** Named parts of the FAB that accept extra classes through the `ui` prop. */
export type FabSlots = {
  /** The button or link. `class` goes here too. */
  root?: string
  /** The icon, and the spinner while it is busy. */
  icon?: string
  /** What holds the label and folds it away. */
  label?: string
  /** Inside the label: clips the text while it folds. */
  labelClip?: string
  /** The text itself. */
  labelText?: string
} & PrefixedSlots<'ripple', RippleSlots> & PrefixedSlots<'spinner', SpinnerSlots>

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
  /** `xs` 32px, `sm` 40px, `md` 56px, `lg` 80px, `xl` 96px tall. @default 'md' */
  size?: FabSize
  /** Shadow depth, from the theme's scale; hover raises it one level. `0` removes it. @default 3 */
  elevation?: Elevation
  /** Elevation 1, Material's name for a FAB on a surface that is raised already, such as a sheet. */
  lowered?: boolean
  /**
   * Floats it in a corner of the window, or at the middle of an edge, clear of a phone's
   * notch and home bar. Without it the page places the FAB.
   */
  position?: FabPosition
  /** With `position`: in the nearest positioned ancestor instead of the window. */
  absolute?: boolean
  /** `false` shrinks it away, as while a page scrolls down; it cannot be reached then. @default true */
  visible?: boolean
  /**
   * What it does on its own while the page scrolls down: `fold` folds the label away, `hide`
   * shrinks it away. Both come back when the page scrolls up or reaches the top.
   */
  scroll?: FabScroll
  /** What scrolls, with `scroll`: an element or a selector. The nearest scrolling box around the FAB, or the window, when not set. */
  scrollTarget?: string | HTMLElement
  /** Shows a spinner instead of the icon (a still hourglass when animations are off) and blocks interaction. */
  loading?: boolean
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

/** One action of a FAB menu. */
export interface FabMenuItem {
  /** Its text; also its name for a screen reader. */
  label: string
  /** Material Symbols icon name. */
  icon?: string
  /** Makes it a link of the app, as on `MButton`. */
  to?: string | object
  /** Makes it an anchor. */
  href?: string
  disabled?: boolean
  /** Called when it is chosen, before `select`. */
  onSelect?: (event: Event) => void
  /** Anything else is the app's own, and comes back with `select`. */
  [key: string]: unknown
}

/**
 * Why a FAB menu was asked to close:
 * - `select`: an action was chosen.
 * - `escape`: the Escape key.
 * - `outside`: a press, or focus moving, outside it.
 * - `trigger`: the FAB, which is its close button while it is open.
 */
export type FabMenuCloseReason = 'select' | 'escape' | 'outside' | 'trigger'

/** Named parts of the FAB menu that accept extra classes through the `ui` prop. */
export type FabMenuSlots = {
  /** What holds the actions. `class` goes here too. */
  list?: string
  /** One action. */
  item?: string
  itemIcon?: string
  itemLabel?: string
  /** The FAB that opens it. Its own parts follow: `triggerLabel`, `triggerRipple`… */
  trigger?: string
  /** The two icons of the FAB, one over the other. */
  icons?: string
  /** The FAB's icon while it is closed. */
  openIcon?: string
  /** The FAB's icon while it is open. */
  closeIcon?: string
} & PrefixedSlots<'trigger', FabSlots> & PrefixedSlots<'itemRipple', RippleSlots>

export interface FabMenuProps {
  /** The actions, up to six by Material's guidance. */
  items?: FabMenuItem[]
  /** Icon of the FAB while it is closed. @default 'add' */
  icon?: string
  /** Icon of the FAB while it is open, when it is the menu's close button. @default 'close' */
  closeIcon?: string
  /** Text beside the icon while it is closed. It folds away when the menu opens. Without it, give the FAB an `aria-label`. */
  label?: string
  /** Of the FAB and the actions. @default 'tonal' */
  variant?: FabVariant
  /** Accent family of the FAB and the actions. @default 'primary' */
  color?: AccentFamily
  /** Of the FAB; the actions follow it. @default 'md' */
  size?: FabSize
  /** Of the FAB. @default 3 */
  elevation?: Elevation
  /** Floats the FAB, as on `MFab`. The actions open away from the edge it is at. */
  position?: FabPosition
  /** With `position`: in the nearest positioned ancestor instead of the window. */
  absolute?: boolean
  /** `false` shrinks the FAB away, and closes the menu. @default true */
  visible?: boolean
  /** As on `MFab`. The menu closes when the FAB folds or hides. */
  scroll?: FabScroll
  /** As on `MFab`. */
  scrollTarget?: string | HTMLElement
  disabled?: boolean
  /** Where the actions go: above (`top`) or below (`bottom`) the FAB. Follows `position` when not set. @default 'top' */
  side?: 'top' | 'bottom'
  /** How the actions line up with the FAB. Follows `position` when not set. @default 'end' */
  align?: 'start' | 'center' | 'end'
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the list of actions. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: FabMenuSlots
}
