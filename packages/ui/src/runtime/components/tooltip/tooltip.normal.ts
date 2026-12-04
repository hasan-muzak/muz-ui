import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const tooltipNormal = tv({
  slots: {
    root: 'z-50 max-w-[min(var(--reka-tooltip-content-available-width),20rem)] text-start wrap-break-word select-none',
    arrow: '',
  },
  variants: {
    variant: {
      plain: {
        root: 'rounded-sm bg-inverse-surface px-2 py-1 text-xs/4 text-inverse-on-surface',
        arrow: 'fill-inverse-surface',
      },
      surface: {
        root: 'rounded-md border border-outline-variant bg-surface px-3 py-2 text-xs/5 text-on-surface-variant shadow-elevation-3',
        arrow: 'fill-outline-variant',
      },
    },
    bordered: {
      true: { arrow: 'fill-outline-variant' },
    },
    borderless: {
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
      borderless: true,
      class: { arrow: 'fill-surface' },
    },
  ],
  defaultVariants: {
    variant: 'plain',
  },
})
