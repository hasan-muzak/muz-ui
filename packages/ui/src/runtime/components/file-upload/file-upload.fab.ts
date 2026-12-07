import { tv } from '../../utils/tv'
import { fileUploadNormal } from './file-upload.normal'

/**
 * Fab file upload. The drop zone is fabkit's input wash (5%) inside a dashed line at the strong
 * border colour (35%, 65% on hover) with a 12px corner; a file dragged over it turns the line
 * to the accent. Files are rows on the raised surface with the subdued line, as fabkit's cards.
 * The label sits above in the secondary text colour, as on every Fab field.
 */
export const fileUploadFab = tv({
  extend: fileUploadNormal,
  slots: {
    label: 'mb-2 font-normal text-on-surface-variant group-data-disabled/upload:opacity-50 group-data-disabled/upload:text-on-surface-variant',
    title: 'font-medium text-on-surface',
    file: 'rounded-xl border-outline-variant bg-surface-container-low',
    thumb: 'rounded-sm bg-on-surface/10',
  },
  variants: {
    disabled: {
      true: {
        root: 'opacity-50',
        icon: 'text-on-surface-variant',
        title: 'text-on-surface',
        hint: 'text-on-surface-variant',
      },
    },
  },
  compoundVariants: [
    {
      variant: ['area', 'row'],
      custom: false,
      class: {
        zone: [
          'rounded-xl border-outline bg-on-surface/5 transition-[background-color,border-color] motion-75',
          'not-data-disabled:hover:border-on-surface/65 not-data-disabled:hover:bg-on-surface/10',
          'group-data-invalid/upload:border-error data-disabled:border-outline',
          'data-dragging:border-tone! data-dragging:bg-tone/10!',
        ],
      },
    },
  ],
})
