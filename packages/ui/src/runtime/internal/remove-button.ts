import type { RippleSlots } from '../components/ripple/ripple'
import type { PrefixedSlots } from '../utils/ui'
import type { SpinnerSlots } from './spinner'

/** Named parts of the button that takes a tag or chip away, reached through its `remove` prefix. */
export type RemoveButtonSlots = {
  /** The button. */
  root?: string
  /** The cross, and the spinner while it is busy. */
  icon?: string
} & PrefixedSlots<'ripple', RippleSlots> & PrefixedSlots<'spinner', SpinnerSlots>
