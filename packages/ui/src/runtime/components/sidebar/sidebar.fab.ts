import { tv } from '../../utils/tv'
import { sidebarNormal } from './sidebar.normal'

/**
 * Fab sidebar. Its header is as high as the Fab app bar (72px) so their lines meet; group titles
 * are the secondary text colour; lines are the 15% border; filled is the low surface.
 */
export const sidebarFab = tv({
  extend: sidebarNormal,
  slots: {
    header: 'min-h-18 pt-0',
    title: 'tracking-[0.02em] text-on-surface-variant',
    account: 'border-on-surface/15',
  },
  variants: {
    variant: {
      bordered: { root: 'border-on-surface/15', rail: 'border-on-surface/15' },
    },
  },
})
