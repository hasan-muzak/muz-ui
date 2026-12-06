import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { AvatarData } from '../avatar/avatar'
import type { ChoiceGroupSlots, ChoiceValue } from '../choice/choice'

export type ChipVariant = 'outlined' | 'tonal' | 'elevated' | 'text'
export type ChipSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type ChipGroupLayout = 'wrap' | 'scroll'

/** Named parts that accept extra classes through the `ui` prop. */
export interface ChipSlots {
  root?: string
  /** Everything but the remove button: the button, the link, or the label of the native input. */
  action?: string
  /** The invisible native input of a chip that can be selected. */
  input?: string
  /** The element around the icon, the picture and the check mark. */
  leading?: string
  icon?: string
  avatar?: string
  label?: string
  trailingIcon?: string
  remove?: string
}

/** Settings a group hands to everything in it. */
export interface ChipLookProps {
  /** Emphasis. `text` has no container until it is selected. @default 'outlined' */
  variant?: ChipVariant
  /** Accent family. Not set, a chip is grey with a `primary` icon and selection. An unselected filter shows it on the icon, and with `tonal` as a tint. */
  color?: AccentFamily
  /** `xs` 20px, `sm` 24px, `md` 28px, `lg` 36px, `xl` 44px tall. @default 'md' */
  size?: ChipSize
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Material Symbols icon that marks a selected chip, or `false` for none. It takes the place of the icon, if there is one. @default 'check' */
  checkedIcon?: string | false
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
}

export interface ChipProps extends ChipLookProps {
  /** Text. Use the default slot for markup. */
  label?: string
  /** Leading Material Symbols icon name. */
  icon?: string
  /** Address of a small round picture before the text, or an object with the props of `MAvatar`. */
  avatar?: string | AvatarData
  /** Trailing Material Symbols icon name, such as `arrow_drop_down` for a chip that opens something. */
  trailingIcon?: string
  /** What it stands for in an `MChipGroup`. A chip without a value is a button there too. */
  value?: ChoiceValue
  /** Looks selected but stays a button, for a filter that is set in a popover. */
  active?: boolean
  /** Show a button that asks to remove it. Delete and Backspace do the same. The app removes it, on `remove`. */
  removable?: boolean
  /** What the remove button does, read before the text. @default 'Remove' */
  removeLabel?: string
  /** Shows a spinner and blocks changes. */
  loading?: boolean
  disabled?: boolean
  required?: boolean
  /** Name in a submitted form, for a chip with `v-model`. */
  name?: string
  /** Makes it a link. */
  href?: string
  /** Element or component to render. Defaults to `button`, or `a` when `href` is set. */
  as?: string | object
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: ChipSlots
}

/** One entry of a group's `options`. Extra fields are passed on to the slot. */
export interface ChipOption {
  value: ChoiceValue
  label?: string
  icon?: string
  avatar?: string | AvatarData
  loading?: boolean
  disabled?: boolean
  [key: string]: unknown
}

export interface ChipGroupProps extends ChipLookProps {
  /** Names the group. Use the `label` slot for markup. Without either, set `aria-label`. */
  label?: string
  /** Text below the label. */
  description?: string
  /** The chips, when they come from data. Otherwise put them in the default slot. */
  options?: ChipOption[]
  /** Any number can be selected, and `v-model` is a list. Otherwise one, or none. */
  multiple?: boolean
  /** With `multiple`: how many can be selected. The others are disabled after that. */
  max?: number
  /** `scroll` keeps them in one row that scrolls sideways. @default 'wrap' */
  layout?: ChipGroupLayout
  /** Message below the chips. Also marks the group as invalid. */
  error?: string
  /** Marks the group as invalid without a message. */
  invalid?: boolean
  /** One has to be selected. A single selection can then not be taken back by pressing it again. */
  required?: boolean
  /** Blocks changes, with a spinner on the chip that was just changed, or on all of them if none was. */
  loading?: boolean
  disabled?: boolean
  /** Name in a submitted form. */
  name?: string
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part of the group. Set the parts of every chip through the provider's `defaults`. */
  ui?: ChoiceGroupSlots
}
