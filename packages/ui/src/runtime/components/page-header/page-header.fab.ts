import { tv } from '../../utils/tv'
import { pageHeaderNormal } from './page-header.normal'

/**
 * Fab page header. Bold titles as on fab.com, the description in the secondary colour, the icon
 * on the 10% wash in the primary colour, 8px round.
 */
export const pageHeaderFab = tv({
  extend: pageHeaderNormal,
  slots: {
    icon: 'rounded-md bg-on-surface/10 text-on-surface',
    title: 'font-bold',
    description: 'tracking-[0.02em]',
  },
})
