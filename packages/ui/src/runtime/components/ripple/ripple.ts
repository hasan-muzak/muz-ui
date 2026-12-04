import type { RippleMode } from '../../config'

export interface RippleProps {
  /** Override the provider's ripple mode for this control. */
  mode?: RippleMode
  /** Show plain hover and press states without movement. Inherits from the provider. */
  disableAnimation?: boolean
}
