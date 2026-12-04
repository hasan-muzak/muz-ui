import type { ChoiceGroupProps, ChoiceProps, ChoiceValue } from '../choice/choice'

export interface RadioProps extends ChoiceProps {
  /** What the model becomes when it is selected. */
  value?: ChoiceValue
}

export interface RadioGroupProps extends ChoiceGroupProps {}
