import { tv } from '../../utils/tv'
import { segmentedButtonNormal } from './segmented-button.normal'

/**
 * Fab segmented button, after fabkit's `ToggleButton` and pill tabs: a round track on the 5 %
 * fill with a 10 % line; the chosen segment is a white pill with dark text, the others are
 * secondary text that turns primary under the pointer. No shadows.
 */
export const segmentedButtonFab = tv({
  extend: segmentedButtonNormal,
  slots: {
    root: 'rounded-pill border border-outline-variant bg-on-surface/5',
    segment: [
      'tracking-[0.02em] transition-[background-color,color] motion-75 ease-[cubic-bezier(0.45,0,0.55,1)]',
      'hover:bg-on-surface/10 data-selected:bg-on-surface data-selected:text-surface data-selected:shadow-none data-selected:hover:bg-on-surface/85',
    ],
  },
  variants: {
    variant: {
      outlined: {},
      tonal: {
        root: 'border-transparent bg-tone-container',
        segment: 'text-tone hover:text-tone data-selected:bg-tone data-selected:text-on-tone data-selected:hover:bg-[color-mix(in_oklab,var(--mz-tone),white_25%)]',
      },
    },
    size: {
      xs: { root: 'h-7', segment: 'px-2.5' },
      sm: { root: 'h-8', segment: 'px-3' },
      md: { root: 'h-10', segment: 'px-4' },
      lg: { root: 'h-12', segment: 'px-5' },
      xl: { root: 'h-14', segment: 'px-6' },
    },
  },
})
