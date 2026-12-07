import type { ComputedRef, InjectionKey } from 'vue'
import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { RippleSlots } from '../ripple/ripple'
import type { accordionMaterial } from './accordion.material'

export type AccordionVariant = 'outlined' | 'tonal' | 'elevated' | 'text'
export type AccordionSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type AccordionHeadingLevel = 2 | 3 | 4 | 5 | 6

/** Named parts of an item that accept extra classes through the `ui` prop. */
export type AccordionItemSlots = {
  /** The item: its header and its panel. `class` goes here too. */
  item?: string
  /** Inside the item, around the header and the panel. */
  inner?: string
  /** The heading around the trigger and the actions. */
  header?: string
  /** The button that opens and closes it. */
  trigger?: string
  /** The element around the leading icon. */
  icon?: string
  /** Around the title and the description. */
  text?: string
  title?: string
  description?: string
  /** What the `trailing` slot puts at the end of the trigger. */
  trailing?: string
  /** The element around the arrow. */
  indicator?: string
  /** Buttons beside the trigger, from the `actions` slot. */
  actions?: string
  /** The panel that opens. */
  content?: string
  /** Inside the panel, around the content. */
  body?: string
}
/** The press feedback of the header: `ripple`, `rippleWave`. */
& PrefixedSlots<'ripple', RippleSlots>

/** Named parts of an accordion. The parts of its items reach every item, before the item's own `ui`. */
export type AccordionSlots = {
  root?: string
  /** Inside the root, around the items. */
  items?: string
  /** Of every item: the item, its header and its panel. */
  item?: string
  /** Of every item: around its header and its panel. */
  inner?: string
  /** Of every item: the heading around the trigger and the actions. */
  header?: string
  /** Of every item: the button that opens and closes it. */
  trigger?: string
  /** Of every item: the element around the leading icon. */
  icon?: string
  /** Of every item: around the title and the description. */
  text?: string
  /** Of every item: the title. */
  title?: string
  /** Of every item: the description. */
  description?: string
  /** Of every item: the `trailing` slot. */
  trailing?: string
  /** Of every item: the element around the arrow. */
  indicator?: string
  /** Of every item: the `actions` slot. */
  actions?: string
  /** Of every item: the panel. */
  content?: string
  /** Of every item: inside the panel. */
  body?: string
}
/** The press feedback of the header: `ripple`, `rippleWave`. */
& PrefixedSlots<'ripple', RippleSlots>

/** One entry of the `items` prop. Extra fields are passed on to the slots. */
export interface AccordionItemData {
  /** Identifies the item in `v-model`. Defaults to its position: `'0'`, `'1'` … */
  value?: string
  title?: string
  description?: string
  icon?: string
  /** Text of the panel. Use the `content` slot for markup. */
  content?: string
  disabled?: boolean
  /** Extra classes for this item's parts, after the accordion's. */
  ui?: AccordionItemSlots
  [key: string]: unknown
}

export interface AccordionProps extends SurfaceProps {
  /** Builds the items from data. Leave out to write `MAccordionItem`s in the default slot. */
  items?: AccordionItemData[]
  /** Allow several open items. The model is then an array. */
  multiple?: boolean
  /** Let the open item be closed again. With `false` one item always stays open. Has no effect with `multiple`. @default true */
  collapsible?: boolean
  /** Disable every item. */
  disabled?: boolean
  /** Container style. `text` has only divider lines. @default 'outlined' */
  variant?: AccordionVariant
  /** Accent family of the open item's icons, and of the `tonal` container. @default 'primary' */
  color?: AccentFamily
  /** A one-line header is at least 36px (`xs`), 44px (`sm`, `md`), 56px (`lg`) or 64px (`xl`) tall. @default 'md' */
  size?: AccordionSize
  /** Show each item as its own container with space between. */
  separated?: boolean
  /** Material Symbols name of the open/close indicator. It turns over when open; `false` removes it. @default 'expand_more' */
  indicator?: string | false
  /** Show this icon instead of turning the indicator when open, e.g. `add` and `remove`. */
  indicatorOpen?: string
  /** Side of the header the indicator is on. @default 'end' */
  indicatorPosition?: 'start' | 'end'
  /** Level of the headings around the triggers. Match it to the page's outline. @default 3 */
  headingLevel?: AccordionHeadingLevel
  /**
   * Remove closed panels from the page. By default they stay, hidden: search engines and the
   * browser's "find in page" reach them, and form input inside is kept.
   */
  unmountOnHide?: boolean
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part, for every item. */
  ui?: AccordionSlots
}

export interface AccordionItemProps {
  /** Identifies the item in the accordion's `v-model`. Generated when not set. */
  value?: string
  /** Header text. */
  title?: string
  /** Second line of the header. */
  description?: string
  /** Leading Material Symbols icon name. */
  icon?: string
  /** Text of the panel. Use the default slot for markup. */
  content?: string
  disabled?: boolean
  /** Remove this panel from the page while closed. Inherits from the accordion. */
  unmountOnHide?: boolean
  /** Turn animations off (or back on with `false`) for this item and everything in it. Inherits from the accordion. */
  disableAnimation?: boolean
  /** Extra classes for the item. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: AccordionItemSlots
}

export interface AccordionContext {
  /** The accordion's settings, with provider defaults applied. */
  props: AccordionProps
  ui: ComputedRef<ReturnType<typeof accordionMaterial>>
  animationDisabled: ComputedRef<boolean>
  /** The item that may not be closed, because `collapsible` is off. */
  lockedValue: ComputedRef<string | undefined>
}

export const ACCORDION_CONTEXT: InjectionKey<AccordionContext> = Symbol('muz.accordion')
