import { tv } from '../../utils/tv'
import { statusDotNormal } from './status-dot.normal'

/** Fab status dot: the bare dot without a halo, as fabkit's online and status marks. */
export const statusDotFab = tv({
  extend: statusDotNormal,
  slots: {
    root: 'tracking-[0.01em]',
    dot: 'ring-0',
  },
})
