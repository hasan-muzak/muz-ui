import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ButtonSlots } from '../button/button'
import type { SelectSlots } from '../select/select'

export type { PageItem } from '../../utils/pagination'
export type PaginationSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export type PaginationSlots = {
  root?: string
  /** `Rows per page` with its select. */
  sizes?: string
  /** The select of the page size. Its own parts come under `select…`, such as `selectLabel`. */
  select?: string
  /** The information and the buttons, together at the end. */
  end?: string
  /** `1-10 of 248`. */
  info?: string
  /** The buttons. */
  list?: string
  /** The list item around one button or gap. */
  item?: string
  /** A button with a number. Its own parts come under `page…`, such as `pageLabel`. */
  page?: string
  /** The buttons with arrows. Their own parts come under `arrow…`, such as `arrowIcon`. */
  arrow?: string
  /** `…` in place of pages that are left out. */
  gap?: string
}
& PrefixedSlots<'select', SelectSlots>
& PrefixedSlots<'page', ButtonSlots>
& PrefixedSlots<'arrow', ButtonSlots>

export interface PaginationProps {
  /** The page that is shown, from 1. Use `v-model:page`. @default 1 */
  page?: number
  /** How many things there are on all pages together. */
  total?: number
  /** How many things are on a page. Use `v-model:page-size` with `pageSizes`. @default 10 */
  pageSize?: number
  /** Choices for `pageSize`. Shows a select for them. */
  pageSizes?: number[]
  /** Pages with a button on each side of the current one. @default 1 */
  siblings?: number
  /** Buttons with the numbers of pages. Without them it is the arrows only. @default true */
  numbers?: boolean
  /** Buttons to the first and the last page. @default false */
  edges?: boolean
  /** Shows which things are on the page, as `1-10 of 248`. @default true */
  info?: boolean
  /** Writes `info`. Numbers come written in the language of the app. */
  infoText?: (range: { from: string, to: string, total: string }) => string
  /** Accessible name of the navigation. @default 'Pagination' */
  label?: string
  /** Text before the select of `pageSizes`. @default 'Rows per page' */
  pageSizeLabel?: string
  /** Read by screen readers before the number of a page. @default 'Page' */
  pageLabel?: string
  /** @default 'Previous page' */
  previousLabel?: string
  /** @default 'Next page' */
  nextLabel?: string
  /** @default 'First page' */
  firstLabel?: string
  /** @default 'Last page' */
  lastLabel?: string
  /** Accent family of the current page. @default 'primary' */
  color?: AccentFamily
  /** Of the buttons and the text, as `MButton`'s: 28px (`xs`), 36, 42, 48 and 56px (`xl`). @default 'md' */
  size?: PaginationSize
  /** Corner size of the buttons. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  disabled?: boolean
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: PaginationSlots
}
