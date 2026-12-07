/** Named parts of the busy mark of a control, reached through its `spinner` prefix. */
export interface SpinnerSlots {
  /** The turning circle, or the hourglass when animations are off. */
  root?: string
  /** The faint full circle behind it, where it has one. */
  track?: string
  /** The arc that turns. */
  arc?: string
}
