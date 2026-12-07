import type { SortMessages } from '../../internal/useDragSort'
import type { ClassValue } from '../../utils/tv'

export type SortableListSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** What is read out while rows move. Positions count from 1. */
export type SortableListMessages = SortMessages

/** Named parts that accept extra classes through the `ui` prop. */
export interface SortableListSlots {
  root?: string
  /** The list of rows. Data attribute: `data-empty` when it has none, so there is room to drop into. */
  items?: string
  /** The row. Data attributes: `data-placeholder` where a dragged row will land, `data-lifted` on a row moved with the keyboard, `data-locked` on one that can not move. */
  item?: string
  /** The button that drags the row, with `handle`. */
  handle?: string
  /** The glyph in it. */
  handleIcon?: string
  /** Around the row's content. */
  content?: string
  /** Where a dragged row will land: drawn over the empty space it keeps. */
  indicator?: string
  /** Rows making room move with this, while a row is dragged. */
  moving?: string
  /** Under the pointer: the copy of the dragged row, lifted. It takes the `item` part too. */
  overlay?: string
}

/** The parts of one row. An item's own `ui` takes these, after the list's. */
export type SortableListItemSlots = Pick<SortableListSlots, 'item' | 'handle' | 'handleIcon' | 'content' | 'indicator'>

export interface SortableListMove<T = unknown> {
  item: T
  /** Where it was: the `name` of the list, and the index in it. */
  from: { list?: string, index: number }
  /** Where it is now. */
  to: { list?: string, index: number }
}

export interface SortableListProps {
  /** The field that tells rows apart. Without it `id`, then `key`, then the item itself. */
  itemKey?: string
  /** The field read out for a row while it moves. Without it `label`, `title`, `name`, then the key. */
  itemLabel?: string
  /** Drag by a handle at the start of each row, not by the whole row. Then a row can hold buttons and links that work as usual, and touch scrolls the page. */
  handle?: boolean
  /** Material Symbols name of the handle. @default 'drag_indicator' */
  handleIcon?: string
  /** Name of the handle, before the row's own: "Move Write tests". @default 'Move' */
  handleLabel?: string
  /** Lists with the same group trade rows. */
  group?: string
  /** Tells the lists of a group apart in `move`. */
  name?: string
  /** Its name, read out when a row moves into it from another list of the group. */
  label?: string
  /** No row can move. A row of its own can not move when it has `disabled: true`. */
  disabled?: boolean
  /** Row height and text, as list rows have them. @default 'md' */
  size?: SortableListSize
  /** What is read out while a row moves. */
  messages?: Partial<SortableListMessages>
  /** How to move a row with the keyboard, read when a row has focus. @default 'Press Space to pick it up, the arrow keys to move it, Space to drop it and Escape to cancel.' */
  instructions?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. A row's item can have its own `ui` too, with the parts of a row. */
  ui?: SortableListSlots
}

/** What the `#item` slot is given. */
export interface SortableListItemSlotProps<T = unknown> {
  item: T
  index: number
  /** It is where a dragged row will land: the space it keeps, drawn empty. */
  placeholder: boolean
  /** It is being moved with the keyboard. */
  lifted: boolean
  /** It is the copy under the pointer. */
  overlay: boolean
}
