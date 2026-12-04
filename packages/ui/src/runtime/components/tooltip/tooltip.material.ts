import { tv } from '../../utils/tv'

/**
 * Material plain tooltip (inverse surface, 4px corners, body-small) and, as
 * `surface`, the container of its rich tooltip. Buttons belong in a popover.
 */
export const tooltipMaterial = tv({
  slots: {
    root: 'z-50 max-w-[min(var(--reka-tooltip-content-available-width),20rem)] text-start wrap-break-word select-none',
    arrow: 'overflow-visible stroke-transparent',
  },
  variants: {
    variant: {
      plain: {
        root: 'rounded-xs bg-inverse-surface px-2 py-1 text-xs/4 text-inverse-on-surface',
        arrow: 'fill-inverse-surface',
      },
      surface: {
        root: 'rounded-md bg-surface-container px-4 py-3 text-xs/5 text-on-surface-variant shadow-elevation-2',
        arrow: 'fill-surface-container',
      },
    },
    hasArrow: {
      true: {},
    },
    animated: {
      true: {
        root: 'origin-(--reka-tooltip-content-transform-origin) data-[state=closed]:animate-fade-out data-[state=delayed-open]:animate-pop-in',
      },
    },
  },
  compoundVariants: [
    {
      variant: 'surface',
      hasArrow: true,
      class: { root: 'drop-elevation-2' },
    },
  ],
  defaultVariants: {
    variant: 'plain',
  },
})
