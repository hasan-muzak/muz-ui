import { tv } from '../../utils/tv'
import { treemapNormal } from './treemap.normal'

/** Fab treemap: as Normal's, with Fab's tighter title. */
export const treemapFab = tv({
  extend: treemapNormal,
  slots: {
    emptyText: 'tracking-tight',
  },
})
