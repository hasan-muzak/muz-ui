import { tv } from '../../utils/tv'
import { navigationRailNormal } from './navigation-rail.normal'

/**
 * Fab navigation rail. The mark behind the icon is 8px round and fills with the 15% wash on hover
 * and when current, with no tint or ripple; the label is 12px, primary when current.
 */
export const navigationRailFab = tv({
  extend: navigationRailNormal,
  slots: {
    item: 'data-disabled:text-on-surface-variant data-disabled:opacity-50',
    indicator: [
      'rounded-md motion-75 ease-[cubic-bezier(0.45,0,0.55,1)] before:hidden',
      'group-hover/rail:bg-on-surface/15 group-hover/rail:text-on-surface group-active/rail:bg-on-surface/10',
      'group-current/rail:bg-on-surface/15 group-current/rail:text-on-surface',
    ],
    label: 'text-xs/4 tracking-[0.02em] motion-75 group-hover/rail:text-on-surface group-current/rail:font-bold',
  },
})
