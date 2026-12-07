import { tv } from '../../utils/tv'
import { sliderNormal } from './slider.normal'

/**
 * Fab slider. The line is the 15% wash fabkit uses for subtle fills, and the part that is chosen
 * the accent. The thumb is a plain disc in the text colour with fabkit's small shadow; focus is
 * the 2px outline 2px outside it, as on every fabkit control. The value bubble is fabkit's
 * tooltip: light on dark, a 5px corner. The label sits above in the secondary text colour.
 */
export const sliderFab = tv({
  extend: sliderNormal,
  slots: {
    label: 'font-normal text-on-surface-variant group-data-disabled/field:opacity-50 group-data-disabled/field:text-on-surface-variant',
    value: 'text-on-surface group-data-disabled/field:opacity-50 group-data-disabled/field:text-on-surface',
    track: 'bg-on-surface/15 data-filled:bg-tone group-data-disabled/field:bg-on-surface/15 group-data-disabled/field:data-filled:bg-on-surface/35',
    // Focus is the theme's `focus-ring`: fabkit's outline.
    thumb: 'before:bg-on-surface not-data-disabled:group-hover/slider:before:opacity-15 data-dragging:before:opacity-20!',
    bubble: 'rounded-[0.3125rem] bg-inverse-surface px-2.5 py-1.5 text-xs/4 text-inverse-on-surface shadow-elevation-2',
    mark: 'bg-on-surface/35 data-filled:bg-on-tone/70',
    markLabel: 'text-on-surface-variant data-filled:text-on-surface',
  },
  variants: {
    variant: {
      line: {
        track: 'rounded-pill',
        thumb: 'border-0 bg-on-surface shadow-elevation-1 group-data-disabled/field:bg-on-surface/50 group-data-disabled/field:shadow-none',
      },
      bar: {
        track: 'rounded-xs',
        thumb: 'bg-on-surface group-data-disabled/field:bg-on-surface/35',
      },
    },
  },
})
