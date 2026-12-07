import { tv } from '../../utils/tv'
import { highlightNormal } from './highlight.normal'

/** Fab highlight: the match on the accent's 20 % tint in the primary text, with 4px corners. */
export const highlightFab = tv({
  extend: highlightNormal,
  slots: {
    mark: 'rounded-xs bg-tone/20 text-on-surface',
  },
})
