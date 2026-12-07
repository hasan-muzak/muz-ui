import { tv } from '../../utils/tv'
import { tooltipNormal } from './tooltip.normal'

/**
 * Fab tooltip (fabkit `Tooltip`): the strong fill, white on a dark page, with inverse text,
 * 6px by 10px of padding (feedback-tooltip-padding) and 5px corners (feedback-tooltip-radius).
 * `surface` is the blurred material of a menu.
 */
export const tooltipFab = tv({
  extend: tooltipNormal,
  variants: {
    variant: {
      plain: {
        root: 'rounded-[0.3125rem] px-2.5 py-1.5 text-xs/4 font-medium tracking-[0.03em]',
      },
      surface: {
        root: 'rounded-xl border-outline-variant bg-surface-container-highest/70 px-3 py-2.5 text-sm/5 tracking-[0.02em] text-on-surface shadow-elevation-5 backdrop-blur-[3.125rem]',
        arrow: 'fill-surface-container-highest stroke-outline-variant',
      },
    },
  },
  compoundVariants: [
    {
      variant: 'surface',
      hasArrow: true,
      class: { root: 'shadow-none drop-elevation-5' },
    },
  ],
})
