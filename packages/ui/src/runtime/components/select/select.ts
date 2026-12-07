import type { AccentFamily } from '../../color/roles'
import type { PrefixedSlots } from '../../utils/ui'
import type { AvatarData, AvatarSlots } from '../avatar/avatar'
import type { FieldProps, FieldSlots } from '../field/field'
import type { HighlightSlots } from '../highlight/highlight'
import type { RippleSlots } from '../ripple/ripple'
import type { TagSlots } from '../tag/tag'

export type SelectValue = string | number | boolean

/** One entry of `options`. Extra fields are passed on to the slots. */
export interface SelectOption {
  value: SelectValue
  /** Text. The value when not set. */
  label?: string
  /** Smaller text below it. */
  description?: string
  /** Material Symbols icon before the text. */
  icon?: string
  /** Address of a round picture before the text, or an object with the props of `MAvatar`. */
  avatar?: string | AvatarData
  /** Text at the end of the row. */
  trailing?: string | number
  /** Accent family of the row. */
  color?: AccentFamily
  /** More text to find it by, such as a code or another name. */
  keywords?: string
  disabled?: boolean
  [key: string]: unknown
}
/** Options with a heading. */
export interface SelectGroup {
  label: string
  options: (SelectOption | string | number)[]
}
export interface SelectDivider {
  type: 'divider'
}
export type SelectEntry = SelectOption | SelectGroup | SelectDivider | string | number

/**
 * Named parts that accept extra classes through the `ui` prop: the field's, the panel's and
 * its rows', and those of the tags, avatars and marks of what was found under their names.
 */
export type SelectSlots = FieldSlots & {
  /** The native control for the form and the browser's checks, which nobody sees. */
  native?: string
  /** The picture of the selected option, before it. */
  avatar?: string
  /** The icon of `trailingIcon`. */
  trailingIcon?: string
  /** The arrow at the end, which turns while it is open. */
  arrow?: string
  /** One selected option, with `multiple`. */
  tag?: string
  /** The panel with the options. It is as wide as the field, unless a class such as `w-80` says otherwise. */
  menu?: string
  /** Above the options, with the `header` slot. */
  header?: string
  /** The part of it that scrolls. */
  list?: string
  /** The rows, together, inside what scrolls. */
  listbox?: string
  /** The name of a group. */
  group?: string
  /** Around a divider. */
  dividerRow?: string
  /** A line between options. */
  divider?: string
  /** The row of one option. */
  option?: string
  /** What is pressed in it: all of the row. */
  optionAction?: string
  /** Around the check box, icon or picture before the text. */
  optionLeading?: string
  /** The check box of an option, with `multiple`. */
  box?: string
  /** The icon of an option, or of the row that adds one. */
  optionIcon?: string
  /** The picture of an option. */
  optionAvatar?: string
  /** Its title and description. */
  optionText?: string
  optionTitle?: string
  optionDescription?: string
  /** The `trailing` text of an option. */
  optionTrailing?: string
  /** Where the check mark of the selected option is. */
  optionCheck?: string
  /** The check mark itself. */
  optionCheckIcon?: string
  /** The text when there are no options. */
  empty?: string
  /** Below the options, with the `footer` slot. */
  footer?: string
} & PrefixedSlots<'avatar', AvatarSlots>
& PrefixedSlots<'tag', TagSlots>
& PrefixedSlots<'optionAvatar', AvatarSlots>
& PrefixedSlots<'highlight', HighlightSlots>
/** The press feedback of an option: `optionRipple`, `optionRippleWave`. */
& PrefixedSlots<'optionRipple', RippleSlots>

/** What a select has in common with an autocomplete and a combobox. */
export interface PickerProps extends Omit<FieldProps, 'ui'> {
  /** Strings, numbers, objects with a `value` and more, groups (`{ label, options }`) and `{ type: 'divider' }`. Only what can be seen is in the page, so there can be thousands. */
  options?: SelectEntry[]
  /** Any number can be selected, and `v-model` is a list. */
  multiple?: boolean
  /** Shown when nothing is selected. With a floating label only while it has focus. */
  placeholder?: string
  /** Text before the value. */
  prefix?: string
  /** Shows a button that takes the selection away. */
  clearable?: boolean
  /** Accessible name of that button. @default 'Clear' */
  clearLabel?: string
  /** With `multiple`: show this many tags, and how many more there are. */
  maxTags?: number
  /** What the button on a tag does, read before its text. @default 'Remove' */
  removeLabel?: string
  /** With `multiple`: adds a row with this text that selects everything, or everything that was found. */
  selectAllLabel?: string
  /** Whether choosing closes the list. By default it does, unless `multiple`. */
  closeOnSelect?: boolean
  /** Shown when there are no options. @default 'No results' */
  emptyText?: string
  /** Shown when there are no options yet and `loading` is on. @default 'Loading…' */
  loadingText?: string
  /** Extra classes per part. */
  ui?: SelectSlots
}

export interface SelectProps extends PickerProps {
  /** With `multiple`: a tag for each, with a button to remove it, instead of text with commas. */
  tags?: boolean
}

/** What an autocomplete and a combobox have in common. */
export interface SearchableProps extends PickerProps {
  /** Which options fit what was typed. By default every word has to be in the label, description or `keywords`, and the best come first. `false` shows them all, for options that come from a server. */
  filter?: false | ((option: SelectOption, search: string) => boolean)
  /** Accessible name of the arrow button. @default 'Show options' */
  toggleLabel?: string
}

export interface AutocompleteProps extends SearchableProps {}

export interface ComboboxProps extends SearchableProps {
  /** With `multiple`: characters that finish a value, such as `[',', ';']`. Enter always does. */
  separators?: string[]
  /** With `multiple`: the row that adds what was typed. `{text}` is replaced. @default 'Add “{text}”' */
  addLabel?: string
}
