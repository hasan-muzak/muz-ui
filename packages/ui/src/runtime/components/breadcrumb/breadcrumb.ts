import type { ClassValue } from '../../utils/tv'

export type BreadcrumbSeparator = 'arrow' | 'slash' | 'dot'
export type BreadcrumbSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export interface BreadcrumbSlots {
  root?: string
  list?: string
  item?: string
  /** The link, or the text of the current page. */
  link?: string
  icon?: string
  label?: string
  separator?: string
  /** The button with the pages that are left out. */
  more?: string
}

/** One page on the way. Extra fields are passed on to the slots. */
export interface BreadcrumbItem {
  label: string
  /** Material Symbols name before the text. */
  icon?: string
  /** Only the icon is shown. The label is read by screen readers. */
  iconOnly?: boolean
  /** A link of the app's router. */
  to?: string | object
  href?: string
  [key: string]: unknown
}

export interface BreadcrumbProps {
  /** The pages from the top to the current one, which is last. */
  items?: BreadcrumbItem[]
  /** What is between them. @default 'arrow' */
  separator?: BreadcrumbSeparator
  /** Show this many, at least two: the first and the last ones. The others are in a menu behind `…`. */
  max?: number
  /** Accessible name of the button with that menu. @default 'Show more' */
  moreLabel?: string
  /** `xs` and `sm` 11px, `md` and `lg` 14px, `xl` 16px text; the gaps and icons grow at every step. @default 'md' */
  size?: BreadcrumbSize
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: BreadcrumbSlots
}
