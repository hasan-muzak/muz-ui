import type { AccentFamily } from '../../color/roles'
import type { SpinnerSlots } from '../../internal/spinner'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ButtonSlots } from '../button/button'
import type { ChoiceSlots } from '../choice/choice'
import type { HighlightSlots } from '../highlight/highlight'
import type { RippleSlots } from '../ripple/ripple'

export type TreeValue = string | number
export type TreeSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
/** `none`: rows are not selected. `single`: one at a time. `multiple`: any number. */
export type TreeSelection = 'none' | 'single' | 'multiple'

/** Named parts that accept extra classes through the `ui` prop. */
export type TreeSlots = {
  /** All of it, around the tree and its empty state. `class` goes here too. */
  root?: string
  /** The list of rows, `role="tree"`. It scrolls with `virtual`. */
  tree?: string
  /** One row, the `treeitem` that takes focus. */
  row?: string
  /** One line down the rows under an open item, with `guides`. */
  guide?: string
  /** Where the arrow is, and the spinner while children load. As wide as an icon, also without children. */
  toggle?: string
  /** The arrow, which turns when the item opens. */
  toggleIcon?: string
  /** The checkbox of a row, with `checkable`. Its parts are under `checkbox` too (`checkboxControl`, `checkboxMark`…). */
  checkbox?: string
  /** The icon of an item. */
  icon?: string
  /** The name of an item. With `filter`, its match is under `highlight` (`highlightMark`). */
  label?: string
  /** The count or text after the name, from `badge`. */
  badge?: string
  /** What the `trailing` slot puts at the end. */
  trailing?: string
  /** What the `actions` slot puts at the end: shown while the row is pointed at or has focus. */
  actions?: string
  /** The message of an item whose children could not be loaded. */
  error?: string
  /** Its icon. */
  errorIcon?: string
  /** Its text. */
  errorText?: string
  /** The button that loads them again. Its parts are under `retry` too (`retryLabel`…). */
  retry?: string
  /** What is shown without items, or when `filter` finds nothing. */
  empty?: string
} & PrefixedSlots<'checkbox', ChoiceSlots>
& PrefixedSlots<'retry', ButtonSlots>
& PrefixedSlots<'spinner', SpinnerSlots>
& PrefixedSlots<'ripple', RippleSlots>
& PrefixedSlots<'highlight', HighlightSlots>

/** The parts of one row, for an item's own `ui`. */
export type TreeItemSlots = Omit<TreeSlots, 'root' | 'tree' | 'empty'>

export interface TreeItem {
  /** Tells the item apart from all others in the tree. It is what `v-model`, `expanded` and `checked` hold. */
  value: TreeValue
  label: string
  /** Material Symbols name before the label. */
  icon?: string
  /** The items inside it. */
  children?: TreeItem[]
  /** It has children that `load` brings when it is first opened. */
  hasChildren?: boolean
  disabled?: boolean
  /** A count or short text after the label. */
  badge?: string | number
  /** Where it leads, through the app's router: the row is a link. */
  to?: string | object
  /** Where it leads, as a plain link. */
  href?: string
  /** It is the current page. Marks the row and opens the items around it. */
  active?: boolean
  /** Extra classes for the parts of this row. Added after the tree's own `ui`. */
  ui?: TreeItemSlots
}

export interface TreeProps {
  /** The items at the top. */
  items?: TreeItem[]
  /** How rows are selected; `v-model` is one value or a list. @default 'none' */
  selection?: TreeSelection
  /** Every row has a checkbox, and `v-model:checked` the values of the checked ones. */
  checkable?: boolean
  /** Checking an item checks the items in it, and an item is checked when all of its own are. @default true */
  propagate?: boolean
  /** Brings the children of an item with `hasChildren`, the first time it opens. A rejected promise shows `errorText` with a button to try again. */
  load?: (item: TreeItem) => Promise<TreeItem[]>
  /** A line down the rows under every open item. */
  guides?: boolean
  /** Shows only the items whose label has these words, and those around them, with what was found marked. Opens the items around them. */
  filter?: string
  /** Renders only the rows in view, for thousands of them. The tree then needs a height, through `class`. */
  virtual?: boolean
  /** `xs` 24px, `sm` 28px, `md` 44px, `lg` 44px, `xl` 56px rows, as in a list. @default 'md' */
  size?: TreeSize
  /** Accent family of selected rows and checkboxes. @default 'primary' */
  color?: AccentFamily
  disabled?: boolean
  /** Without items, or when `filter` finds nothing. @default 'Nothing found' */
  emptyText?: string
  /** What an item says when its children could not be loaded. @default 'Could not load' */
  errorText?: string
  /** The label of the button that loads them again. @default 'Retry' */
  retryLabel?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. An item's own `ui` is added to that of its row. */
  ui?: TreeSlots
}
