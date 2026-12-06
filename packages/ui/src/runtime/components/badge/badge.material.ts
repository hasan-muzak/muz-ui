import { tv } from '../../utils/tv'

/** A static label. Material's chip is interactive and its badge is a counter, so this borrows the chip's look. */
export const badgeMaterial = tv({
  slots: {
    root: 'inline-flex max-w-full shrink-0 items-center rounded-pill align-middle font-medium whitespace-nowrap',
    dot: 'size-[0.5em] shrink-0 rounded-full bg-tone forced-colors:bg-[CanvasText]',
    icon: 'shrink-0',
    label: 'truncate',
  },
  variants: {
    variant: {
      filled: { root: 'bg-tone text-on-tone', dot: 'bg-current' },
      tonal: { root: 'bg-tone-tint text-on-tone-container' },
      outlined: { root: 'border border-outline-variant text-on-surface' },
    },
    size: {
      xs: { root: 'h-3.5 gap-0.5 px-1 text-[0.6875rem]/3.5 [--mz-icon-size:0.625rem]' },
      sm: { root: 'h-4 gap-1 px-1.5 text-[0.6875rem]/4 [--mz-icon-size:0.75rem]' },
      md: { root: 'h-5 gap-1 px-2 text-sm/5 [--mz-icon-size:0.875rem]' },
      lg: { root: 'h-6 gap-1.5 px-2.5 text-sm/5 [--mz-icon-size:1rem]' },
      xl: { root: 'h-7 gap-1.5 px-3 text-base/6 [--mz-icon-size:1.125rem]' },
    },
  },
  defaultVariants: {
    variant: 'tonal',
    size: 'md',
  },
})
