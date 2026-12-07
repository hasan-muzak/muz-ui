import { tv } from '../../utils/tv'
import { barListNormal } from './bar-list.normal'

/**
 * Fab bar list. The track is fabkit's subdued fill (10% white) and a row that can be pressed
 * lights up as fabkit's list rows do (5% white, 6px corners). The loading and empty states keep
 * Normal's layout: skeletons as thick as the track on the line of text, the note in the middle.
 */
export const barListFab = tv({
  extend: barListNormal,
  slots: {
    row: 'rounded-sm data-pressable:hover:bg-on-surface/5 data-active:bg-on-surface/5',
    track: 'bg-on-surface/10',
    value: 'font-medium',
    emptyIcon: 'bg-on-surface/10',
    emptyText: 'tracking-[0.02em]',
  },
})
