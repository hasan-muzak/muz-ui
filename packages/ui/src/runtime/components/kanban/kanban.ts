import type { SortMessages } from '../../internal/useDragSort'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { AvatarData, AvatarSlots } from '../avatar/avatar'
import type { TagSlots } from '../tag/tag'

export type KanbanSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** What is read out while cards move. Positions count from 1, `place` is the column's title. */
export type KanbanMessages = SortMessages

/** Named parts that accept extra classes through the `ui` prop. */
export type KanbanSlots = {
  /** The row of columns. It scrolls sideways when they do not fit. */
  root?: string
  /** A column. Data attribute: `data-over` when it holds more cards than its `limit`. */
  column?: string
  /** The top of a column: its swatch, title and count. */
  header?: string
  /** The dot in the column's `color`. */
  swatch?: string
  title?: string
  /** How many cards, and of how many with a `limit`. Data attribute: `data-over`. */
  count?: string
  /** The list of cards. It scrolls when they do not fit in the column. */
  cards?: string
  /** A card. Data attributes: `data-placeholder` where a dragged card will land, `data-lifted` on a card moved with the keyboard, `data-locked` on one that can not move. */
  card?: string
  cardTitle?: string
  cardDescription?: string
  /** The row under the text: the tags and the avatar. */
  cardFooter?: string
  /** Around the tags. Each tag's parts are under `tag`. */
  cardTags?: string
  /** Where a dragged card will land: drawn over the empty space it keeps. */
  indicator?: string
  /** The text of a column without cards. */
  empty?: string
  /** Under the cards: the `#column-footer` slot. */
  footer?: string
  /** Cards making room move with this, while a card is dragged. */
  moving?: string
  /** Under the pointer: the copy of the dragged card, lifted. It takes the `card` part too. */
  overlay?: string
} & PrefixedSlots<'tag', TagSlots>
& PrefixedSlots<'avatar', AvatarSlots>

type CardPart = 'card' | 'cardTitle' | 'cardDescription' | 'cardFooter' | 'cardTags' | 'indicator' | 'tag' | `tag${Capitalize<keyof TagSlots & string>}` | 'avatar' | `avatar${Capitalize<keyof AvatarSlots & string>}`

/** The parts of one card. A card's own `ui` takes these, after its column's. */
export type KanbanCardSlots = Pick<KanbanSlots, CardPart & keyof KanbanSlots>

/** The parts of one column and its cards. A column's own `ui` takes these, after the board's. */
export type KanbanColumnSlots = Omit<KanbanSlots, 'root' | 'moving' | 'overlay'>

export interface KanbanTag {
  label: string
  color?: LabelColor
}

/** A card. The default card shows these; with `#card` it can hold anything. */
export interface KanbanCard {
  /** Tells cards apart, unless `cardKey` names another field. Else `key`. */
  id?: string | number
  key?: string | number
  title?: string
  description?: string
  /** Shown as tags under the text. */
  tags?: Array<string | KanbanTag>
  /** Someone it belongs to: a name, or an avatar. */
  avatar?: string | AvatarData
  /** It can not be moved. */
  disabled?: boolean
  /** Extra classes for this card's parts, after its column's. */
  ui?: KanbanCardSlots
  [key: string]: unknown
}

export interface KanbanColumn<C = KanbanCard> {
  /** Tells columns apart, and names them in `move`. */
  key: string | number
  title: string
  items: C[]
  /** Colour of its swatch. Without it, no swatch. */
  color?: LabelColor
  /** How many cards it should hold at most. Past it the count turns to a warning; nothing stops a drop. */
  limit?: number
  /** Extra classes for this column's parts, after the board's. */
  ui?: KanbanColumnSlots
}

export interface KanbanPlace {
  /** The column's `key`. */
  column: string | number
  index: number
}

export interface KanbanMove<C = KanbanCard> {
  card: C
  from: KanbanPlace
  to: KanbanPlace
}

export interface KanbanProps {
  /** The field that tells cards apart. Without it `id`, then `key`, then the card itself. */
  cardKey?: string
  /** The field read out for a card while it moves. Without it `title`, `label`, `name`, then the key. */
  cardLabel?: string
  /** A card can be pressed: a click or Enter sends `cardClick`. Space still picks it up. */
  cardClickable?: boolean
  /** No card can move. A card of its own can not move when it has `disabled: true`. */
  disabled?: boolean
  /** Card padding and text, and the width of the columns. @default 'md' */
  size?: KanbanSize
  /** Name of the board, for screen readers. */
  label?: string
  /** The text of a column without cards. @default 'No cards' */
  emptyText?: string
  /** What is read out while a card moves. */
  messages?: Partial<KanbanMessages>
  /** How to move a card with the keyboard, read when a card has focus. @default 'Press Space to pick it up, the arrow keys to move it, Space to drop it and Escape to cancel.' */
  instructions?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. A column and a card can have their own `ui` too. */
  ui?: KanbanSlots
}

/** What the `#card` slot is given. */
export interface KanbanCardSlotProps<C = KanbanCard> {
  card: C
  column: KanbanColumn<C>
  index: number
  /** It is where a dragged card will land: the space it keeps, drawn empty. */
  placeholder: boolean
  /** It is being moved with the keyboard. */
  lifted: boolean
  /** It is the copy under the pointer. */
  overlay: boolean
}
