import { tv } from '../../utils/tv'
import { sortableListNormal } from './sortable-list.normal'

/**
 * Fab sortable list. Rows are fabkit list rows: the low container on the subdued line, an 8px
 * corner, the 15% wash on hover and the 2px outline when focused. The handle is a ghost icon
 * button with a 6px corner. Where a row will land is a dashed line in the primary colour over its 10% wash.
 */
export const sortableListFab = tv({
  extend: sortableListNormal,
  slots: {
    items: 'data-empty:rounded-md',
    item: [
      'rounded-md border-outline-variant bg-surface-container-low transition-[border-color,background-color,box-shadow] motion-75',
      'data-whole:hover:bg-on-surface/15 data-locked:text-on-surface/35 data-locked:hover:bg-surface-container-low',
      'data-lifted:bg-surface-container-high',
    ],
    handle: 'rounded-sm transition-colors motion-75 hover:bg-on-surface/15 disabled:text-on-surface/35 disabled:hover:bg-transparent',
    indicator: 'border border-dashed border-primary bg-primary/10',
    moving: 'motion-75',
    overlay: 'bg-surface-container-high!',
  },
})
