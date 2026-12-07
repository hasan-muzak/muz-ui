import { tv } from '../../utils/tv'
import { paginationNormal } from './pagination.normal'

/**
 * Fab pagination. The pages are Fab buttons, so each is as high as one: 28 / 32 / 40 / 48 / 56,
 * fabkit's action areas, 4px apart. The text between them is the secondary colour.
 */
export const paginationFab = tv({
  extend: paginationNormal,
  slots: {
    root: 'tracking-[0.02em]',
  },
  variants: {
    size: {
      xs: { root: '[--mz-pagination-button:1.75rem]', list: 'gap-1' },
      sm: { root: 'text-sm/5 [--mz-pagination-button:2rem]', list: 'gap-1' },
      md: { root: '[--mz-pagination-button:2.5rem]', list: 'gap-1' },
      lg: { root: '[--mz-pagination-button:3rem]', list: 'gap-1' },
      xl: { root: '[--mz-pagination-button:3.5rem]', list: 'gap-1' },
    },
  },
})
