import { tv } from '../../utils/tv'
import { treemapNormal } from './treemap.normal'

/** Fab treemap: boxes on fabkit's 4px corner, made-up boxes in its subdued fill (10% white). */
export const treemapFab = tv({
  extend: treemapNormal,
  slots: {
    ghost: 'before:bg-on-surface/10',
  },
})
