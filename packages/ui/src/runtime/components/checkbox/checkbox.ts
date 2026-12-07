import type { PrefixedSlots } from '../../utils/ui'
import type { ChoiceGroupProps, ChoiceGroupSlots, ChoiceProps, ChoiceSlots, ChoiceValue } from '../choice/choice'

export interface CheckboxProps extends ChoiceProps {
  /** What it adds to the model when that is a list, and to a submitted form. */
  value?: ChoiceValue
}

/** The group's parts, and those of the checkbox of `selectAll` under `all`. */
export type CheckboxGroupSlots = ChoiceGroupSlots & PrefixedSlots<'all', ChoiceSlots>

export interface CheckboxGroupProps extends ChoiceGroupProps {
  /** Extra classes per part of the group, of each option and of the checkbox that selects all. */
  ui?: CheckboxGroupSlots
  /** The most that can be checked. The others are disabled at that point. */
  max?: number
  /** Label of a checkbox that checks all `options`. Not shown together with `max`. */
  selectAll?: string
}
