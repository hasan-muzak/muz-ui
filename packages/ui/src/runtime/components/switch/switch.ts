import type { ChoiceProps, ChoiceValue } from '../choice/choice'

/** `inset`: the thumb is in the track. `thin`: the track is a line behind a larger thumb. */
export type SwitchTrack = 'inset' | 'thin'

export interface SwitchProps extends ChoiceProps {
  /** `inset` has the thumb in the track, `thin` a larger thumb on a thin track. */
  track?: SwitchTrack
  /** Material Symbols icon on the thumb when on. */
  checkedIcon?: string
  /** Material Symbols icon on the thumb when off. */
  uncheckedIcon?: string
  /** One short word inside the switch when on. A `thin` track has no room for it. Screen readers read the state instead. */
  checkedText?: string
  /** One short word inside the switch when off. A `thin` track has no room for it. */
  uncheckedText?: string
  /** What a submitted form contains when it is on. The browser sends `on` when not set. */
  value?: ChoiceValue
}
