import { tv } from '../../utils/tv'
import { appBarNormal } from './app-bar.normal'

/**
 * Fab app bar (fabkit `MegaMenu` header): 72px high on the page colour, 20px in from the sides,
 * 12px between its parts; the title in the primary text colour.
 */
export const appBarFab = tv({
  extend: appBarNormal,
  slots: {
    root: 'h-18 gap-3 bg-background px-5 tracking-[0.02em]',
    title: 'gap-3 text-base/6 font-bold',
    actions: 'gap-4',
  },
})
