import { tv } from '../../utils/tv'
import { kanbanNormal } from './kanban.normal'

/**
 * Fab kanban. Columns are the low container with a 12px corner; cards are fabkit cards: the
 * container on the subdued line, 10px corners, a line at 35% on hover and the 2px outline when
 * focused. The count is a fabkit `Counter`, full round and bold. Where a card will land is a
 * dashed line at the accent over its 10% wash.
 */
export const kanbanFab = tv({
  extend: kanbanNormal,
  slots: {
    column: 'rounded-xl bg-surface-container-low',
    count: 'rounded-pill bg-on-surface/15 font-bold text-on-surface',
    card: [
      'rounded-lg border-outline-variant bg-surface-container transition-[border-color,background-color,box-shadow] motion-75',
      'hover:border-outline data-locked:text-on-surface/35 data-lifted:bg-surface-container-high',
    ],
    indicator: 'border border-dashed border-primary bg-primary/10',
    empty: 'rounded-lg border-outline-variant',
    moving: 'motion-75',
  },
})
