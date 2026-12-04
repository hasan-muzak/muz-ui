import type { ChoiceGroupProps, ChoiceProps, ChoiceValue } from '../choice/choice'

export interface CheckboxProps extends ChoiceProps {
  /** What it adds to the model when that is a list, and to a submitted form. */
  value?: ChoiceValue
}

export interface CheckboxGroupProps extends ChoiceGroupProps {
  /** The most that can be checked. The others are disabled at that point. */
  max?: number
  /** Label of a checkbox that checks all `options`. Not shown together with `max`. */
  selectAll?: string
}
