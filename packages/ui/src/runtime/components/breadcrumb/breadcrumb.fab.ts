import { tv } from '../../utils/tv'
import { breadcrumbNormal } from './breadcrumb.normal'

/**
 * Fab breadcrumb (fabkit `Breadcrumb`). Items 6px apart with a 12px chevron in the 35% line
 * colour between them; a link is underlined 4px below on hover (fabkit `Link`), the current page
 * is the primary text colour.
 */
export const breadcrumbFab = tv({
  extend: breadcrumbNormal,
  slots: {
    root: 'tracking-[0.02em]',
    // fabkit Link--primary--underlined: the accent, underlined; hover lightens it.
    link: 'text-primary underline decoration-1 underline-offset-[0.1875rem] hover:text-on-primary-container transition-[color,text-decoration-color] motion-75 ease-[cubic-bezier(0.45,0,0.55,1)]',
    separator: 'text-outline',
    more: 'rounded-xs hover:bg-on-surface/15',
  },
  variants: {
    size: {
      md: {
        root: '[--mz-icon-size:0.75rem]',
        list: 'gap-1.5',
        item: 'gap-1.5',
        link: 'gap-1',
      },
      lg: {
        root: '[--mz-icon-size:0.875rem]',
      },
    },
  },
})
