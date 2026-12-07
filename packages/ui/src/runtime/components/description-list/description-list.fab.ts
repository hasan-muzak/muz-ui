import { tv } from '../../utils/tv'
import { descriptionListNormal } from './description-list.normal'

/**
 * Fab description list, after the detail tables of fab.com listings: labels in the secondary
 * text (65 % white), values in the primary, rows split by hairlines of 10 % white.
 */
export const descriptionListFab = tv({
  extend: descriptionListNormal,
  slots: {
    root: 'tracking-[0.01em]',
    label: 'text-on-surface-variant',
    empty: 'text-on-surface-variant',
  },
  variants: {
    divided: {
      true: { item: 'border-outline-variant' },
    },
  },
  compoundVariants: [
    {
      divided: true,
      size: 'md',
      class: { item: 'py-3' },
    },
    {
      divided: true,
      size: 'lg',
      class: { item: 'py-3.5' },
    },
  ],
})
