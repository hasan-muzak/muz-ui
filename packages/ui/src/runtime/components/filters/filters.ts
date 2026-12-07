import type { DateRange } from '../../utils/date'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ButtonSlots } from '../button/button'
import type { ChoiceGroupSlots, ChoiceSlots } from '../choice/choice'
import type { DateFieldSlots } from '../date-field/date-field'
import type { FieldSlots } from '../field/field'
import type { NumberFieldSlots } from '../number-field/number-field'
import type { PopoverSlots } from '../popover/popover'
import type { SelectSlots } from '../select/select'
import type { TagSlots } from '../tag/tag'

export type FilterType = 'select' | 'multiselect' | 'daterange' | 'numberrange' | 'boolean' | 'text' | 'custom'
export type FilterOptionValue = string | number

/** One choice of a `select` or `multiselect`. */
export interface FilterOption {
  value: FilterOptionValue
  /** Text. The value when not set. */
  label?: string
  /** How many results it has. Shown beside it; with `0` it cannot be chosen. */
  count?: number
  disabled?: boolean
}

/** The value of a `numberrange`. A missing end is open. */
export interface NumberRange {
  min?: number | null
  max?: number | null
}

/** One thing that can be filtered by. */
export interface FilterDefinition {
  /** Its key in the values, and in the URL. */
  key: string
  label: string
  /**
   * What is chosen and how: `select` one option, `multiselect` several, `daterange` two days,
   * `numberrange` a minimum and a maximum, `boolean` on or off, `text` words, `custom` the
   * `#filter-<key>` slot.
   */
  type: FilterType
  /** The choices of `select` and `multiselect`: objects, or values that are their own text. */
  options?: (FilterOption | FilterOptionValue)[]
  /**
   * How the options of a `select` or `multiselect` are chosen: `list` all in sight (radios or
   * checkboxes), `select` a dropdown, `search` a dropdown to type in. Not set: `list` up to eight
   * options, `search` above.
   */
  control?: 'list' | 'select' | 'search'
  /** What it is when reset. Not set means no filter; a filter at its default has no tag. */
  default?: unknown
  /** Also a button of its own beside the others, which says `+ label` while it is not set. */
  pinned?: boolean
  /** A line below its title in the panel. */
  description?: string
  /** In the field of a `text`, or of a long list of options. */
  placeholder?: string
  /** Before the numbers of a `numberrange`, such as `$`. */
  prefix?: string
  /** After the numbers of a `numberrange`, such as `ms`. */
  suffix?: string
  /** Bounds and step of a `numberrange`. */
  min?: number
  max?: number
  step?: number
  /** The text of its tag. Without it each type says its value in a way of its own. */
  format?: (value: any) => string
}

/** The value of every filter that is set, by key. One that is not set is not in it. */
export type FilterValues = Record<string, unknown>

/** A filter that is set, as its tag shows it. */
export interface AppliedFilter {
  key: string
  label: string
  /** The value as text, shortened: `US, AU +4`. */
  text: string
  /** The value as text, all of it. */
  fullText: string
}

/** What a `daterange` holds. */
export type FilterDateRange = DateRange

/** Named parts that accept extra classes through the `ui` prop. */
export type FiltersSlots = {
  /** Around the trigger, the tags and Clear all. `class` goes here too. */
  root?: string
  /** The button that opens the panel. */
  trigger?: string
  /** The number of filters that are set, on the trigger. */
  count?: string
  /** The number in it. */
  countText?: string
  /** A tag of a filter that is set, or of a pinned one. */
  chip?: string
  /** The tag of a pinned filter that is not set, which adds it. */
  add?: string
  /** The Clear all button after the tags. */
  clear?: string
  /** The panel's sections, one per filter. */
  sections?: string
  /** One filter in the panel. */
  section?: string
  /** A section's title, its count and its Reset. */
  sectionHeader?: string
  /** The heading of a section. */
  sectionTitle?: string
  /** The name of the filter in a section's title. */
  sectionLabel?: string
  /** The button of a section's title, with `collapsible`. */
  toggle?: string
  /** Its arrow. */
  toggleIcon?: string
  /** How many of a list are chosen, beside the title. */
  sectionCount?: string
  /** The number in it. */
  sectionCountText?: string
  /** The description of a filter, in the panel and in the popover of its tag. */
  sectionDescription?: string
  /** A section's Reset. */
  reset?: string
  /** Around the editor of a filter. */
  editor?: string
} & PrefixedSlots<'panel', PopoverSlots>
& PrefixedSlots<'tagPopover', PopoverSlots>
& PrefixedSlots<'trigger', ButtonSlots>
& PrefixedSlots<'reset', ButtonSlots>
& PrefixedSlots<'clear', ButtonSlots>
& PrefixedSlots<'footerReset', ButtonSlots>
& PrefixedSlots<'footerApply', ButtonSlots>
& PrefixedSlots<'tagReset', ButtonSlots>
& PrefixedSlots<'tagApply', ButtonSlots>
& PrefixedSlots<'chip', TagSlots>
& PrefixedSlots<'add', TagSlots>
& PrefixedSlots<'editor', FilterEditorSlots>

/**
 * The parts of the editor of one filter, in the panel and in the popover of its tag: the field
 * or list it is, under the name of its kind.
 */
export type FilterEditorSlots = {
  /** The two fields of a `numberrange`, side by side. */
  range?: string
} & PrefixedSlots<'radio', ChoiceGroupSlots>
& PrefixedSlots<'checkbox', ChoiceGroupSlots>
& PrefixedSlots<'select', SelectSlots>
& PrefixedSlots<'search', SelectSlots>
& PrefixedSlots<'dates', DateFieldSlots>
& PrefixedSlots<'min', NumberFieldSlots>
& PrefixedSlots<'max', NumberFieldSlots>
& PrefixedSlots<'switch', ChoiceSlots>
& PrefixedSlots<'text', FieldSlots>

export interface FiltersProps {
  /** What can be filtered by, in the order of the panel. */
  filters: FilterDefinition[]
  /**
   * `apply` changes the values once Apply is pressed; closing the panel without it forgets what
   * was chosen. `instant` changes them at once. Removing a tag is at once in both.
   * @default 'apply'
   */
  mode?: 'apply' | 'instant'
  /** How many results there are now. A screen reader hears it when it changes. */
  results?: number
  /** Text of the trigger, and title of the panel. @default 'Filters' */
  label?: string
  /** @default 'Apply' */
  applyLabel?: string
  /** Of a section. @default 'Reset' */
  resetLabel?: string
  /** Of the panel. @default 'Reset all' */
  resetAllLabel?: string
  /** After the tags. @default 'Clear all' */
  clearAllLabel?: string
  /** What a tag's remove button does, read before the filter. @default 'Remove filter' */
  removeLabel?: string
  /** The value of a `boolean` that is on, in its tag. @default 'Yes' */
  yesLabel?: string
  /** The labels of the two fields of a `numberrange`. @default ['Minimum', 'Maximum'] */
  rangeLabels?: [string, string]
  /** What a screen reader hears of `results`. */
  resultsText?: (count: number) => string
  /** The panel's sections open and close, as an accordion. Those that are set start open. */
  collapsible?: boolean
  /** Leave out the tags of the filters that are set, such as to show them elsewhere. */
  hideChips?: boolean
  disabled?: boolean
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: FiltersSlots
}
