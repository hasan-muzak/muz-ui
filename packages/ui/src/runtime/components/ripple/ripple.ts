import type { RippleMode } from '../../config'
import type { ClassValue } from '../../utils/tv'

/** Named parts of a ripple that accept extra classes through the `ui` prop. */
export interface RippleSlots {
  /** The state layer over the control: its hover and pressed tint. `class` goes here too. */
  root?: string
  /** The wave that spreads from the pointer, in `wave` mode. */
  wave?: string
}

export interface RippleProps {
  /** Override the provider's ripple mode for this control. */
  mode?: RippleMode
  /** Show plain hover and press states without movement. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the state layer. Merged over its own, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: RippleSlots
}
