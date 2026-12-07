import { tv } from '../../utils/tv'

/** PROVISIONAL styling until the reference screenshots for this theme arrive. A soft halo sets the dot off from the page. */
export const statusDotNormal = tv({
  slots: {
    root: 'inline-flex max-w-full items-center align-middle',
    indicator: 'relative inline-flex shrink-0',
    dot: 'size-full rounded-full bg-tone ring-2 ring-tone/20 forced-colors:bg-[CanvasText] forced-colors:ring-0',
    pulse: 'absolute inset-0 rounded-full bg-tone opacity-50 animate-ping motion-reduce:hidden forced-colors:hidden',
    label: 'min-w-0 truncate',
  },
  variants: {
    size: {
      xs: { root: 'gap-1.5 text-xs/4', indicator: 'size-1.5' },
      sm: { root: 'gap-1.5 text-sm/5', indicator: 'size-2' },
      md: { root: 'gap-2 text-sm/5', indicator: 'size-2.5' },
      lg: { root: 'gap-2 text-sm/5', indicator: 'size-3' },
      xl: { root: 'gap-2.5 text-base/6', indicator: 'size-3.5' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
