import { tv } from '../../utils/tv'
import { fileFieldNormal } from './file-field.normal'

/**
 * Fab file field. The box is the Fab field's (`field.fab.ts`); here only what a file adds: the
 * size in the secondary text colour, a 6px corner on the picture, and a file dragged over it
 * draws fabkit's dashed accent line over the field's own.
 */
export const fileFieldFab = tv({
  extend: fileFieldNormal,
  slots: {
    text: 'group-data-disabled/field:text-inherit',
    size: 'group-data-disabled/field:text-on-surface-variant',
    preview: 'rounded-sm',
  },
  variants: {
    dragging: {
      true: {
        container: 'bg-tone/10',
        outline: 'border border-dashed border-tone',
      },
    },
  },
})
