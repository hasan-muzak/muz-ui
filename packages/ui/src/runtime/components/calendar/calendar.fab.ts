import { tv } from '../../utils/tv'
import { calendarNormal } from './calendar.normal'

/**
 * Fab calendar, from fabkit's selection tokens. A day is a child of the grid with an 8px corner;
 * pointing at it lays the 15% wash fabkit uses for a transparent control. The chosen day is the
 * accent (lighter on hover), the days between two in a range the accent at 20%, and today a 1px
 * ring at the strong line colour. Titles are ghost buttons.
 */
export const calendarFab = tv({
  extend: calendarNormal,
  slots: {
    title: 'rounded-md transition-colors motion-75 not-disabled:hover:bg-on-surface/15',
    weekday: 'text-xs/4 text-on-surface-variant',
    cell: 'data-[range=middle]:before:bg-tone/20 data-[range=start]:before:bg-tone/20 data-[range=end]:before:bg-tone/20 data-[preview]:before:border-tone first-of-type:before:rounded-s-md last-of-type:before:rounded-e-md',
    day: [
      'rounded-md transition-colors motion-75 hover:bg-on-surface/15 active:bg-on-surface/10',
      'data-outside:text-on-surface-variant',
      'data-today:not-data-selected:text-on-surface data-today:not-data-selected:ring-outline',
      'data-selected:font-medium data-selected:hover:bg-[color-mix(in_oklab,var(--mz-tone),white_25%)]',
      'aria-disabled:text-on-surface/35! aria-disabled:ring-on-surface/35! aria-disabled:data-selected:bg-on-surface/15',
    ],
    footer: 'border-outline-variant',
  },
  variants: {
    disabled: {
      true: { root: 'opacity-50 text-on-surface' },
    },
  },
})
