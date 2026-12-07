import { tv } from '../../utils/tv'

/** A dot in the colour of a state. Material has no such component, so this follows its badge: a small, flat, round mark. */
export const statusDotMaterial = tv({
  slots: {
    root: 'inline-flex max-w-full items-center align-middle',
    indicator: 'relative inline-flex shrink-0',
    dot: 'size-full rounded-full bg-tone forced-colors:bg-[CanvasText]',
    pulse: 'absolute inset-0 rounded-full bg-tone opacity-60 animate-ping motion-reduce:hidden forced-colors:hidden',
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
