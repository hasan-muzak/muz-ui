import type { ChoiceProps, ChoiceValue } from '../choice/choice'

export interface SwitchProps extends ChoiceProps {
  /** Material Symbols icon on the thumb when on. */
  checkedIcon?: string
  /** Material Symbols icon on the thumb when off. */
  uncheckedIcon?: string
  /** One short word inside the switch when on. Screen readers read the state instead. */
  checkedText?: string
  /** One short word inside the switch when off. */
  uncheckedText?: string
  /** What a submitted form contains when it is on. The browser sends `on` when not set. */
  value?: ChoiceValue
}
