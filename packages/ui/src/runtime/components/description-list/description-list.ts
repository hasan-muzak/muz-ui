import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { CopyButtonSlots } from '../copy-button/copy-button'
import type { SkeletonSlots } from '../skeleton/skeleton'

export type DescriptionListOrientation = 'horizontal' | 'vertical'
export type DescriptionListSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** One label and its value. Extra fields are passed on to the slots. */
export interface DescriptionItem {
  /** Names its slots, such as `#value-plan`. The label when not set. */
  key?: string
  label: string
  /** Empty (`null`, `undefined`, `''`) shows `emptyText`. */
  value?: string | number | null
  /** Columns it takes in a grid of `columns`. `full` takes the whole row. */
  span?: 2 | 3 | 'full'
  /** A copy button after the value: `true` copies the value, a string copies that instead. */
  copy?: boolean | string
  /** In the monospace font, for IDs, keys and hashes. */
  mono?: boolean
  [key: string]: unknown
}

/** Named parts that accept extra classes through the `ui` prop. */
export type DescriptionListSlots = {
  /** Around the list. `class` goes here too. */
  root?: string
  /** The `dl`, a grid of the items. */
  list?: string
  /** A label and its value. */
  item?: string
  /** The name of an item, a `<dt>`. */
  label?: string
  /** The value of an item, a `<dd>`. */
  value?: string
  /** The text of a value. */
  text?: string
  /** `emptyText`, in place of a value. */
  empty?: string
  /** The copy button of an item with `copy`. */
  copy?: string
  /** The bar in place of a value while `loading`. */
  skeleton?: string
} & PrefixedSlots<'copy', CopyButtonSlots> & PrefixedSlots<'skeleton', SkeletonSlots>

export interface DescriptionListProps {
  items?: DescriptionItem[]
  /** `horizontal` puts the label beside its value, and below it when there is no room. @default 'horizontal' */
  orientation?: DescriptionListOrientation
  /** Items side by side when there is room, one below the other when not. @default 1 */
  columns?: 1 | 2 | 3 | 4
  /** Width of the labels beside their values: a number (`160` is `10rem`) or any CSS length. @default 160 */
  labelWidth?: number | string
  /** A line between the items. */
  divided?: boolean
  /** Space between rows, from `xs` (12px text, for a tooltip or a popover) to `xl` (16px text). @default 'md' */
  size?: DescriptionListSize
  /** In place of an empty value. @default 'Not set' */
  emptyText?: string
  /** Name of a copy button, before the item's label. @default 'Copy' */
  copyLabel?: string
  /** The values are skeletons, the labels are there. */
  loading?: boolean
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: DescriptionListSlots
}
