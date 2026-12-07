import { tv } from '../../utils/tv'

/**
 * A row of bars, one per day or check, as on a status page. Material has no such component: the
 * bars are flat marks in the colours of the states, with the type of its lists around them.
 */
export const statusTrackerMaterial = tv({
  slots: {
    root: 'flex w-full min-w-0 flex-col text-on-surface',
    header: 'flex min-w-0 items-baseline justify-between gap-3',
    title: 'min-w-0 truncate font-medium',
    summary: 'ms-auto shrink-0 text-on-surface-variant tabular-nums',
    bars: 'relative flex w-full min-w-0 items-stretch',
    bar: 'min-w-0.5 flex-1 rounded-xs bg-tone outline-none focus-ring transition-opacity motion-150 ease-standard data-dimmed:opacity-40 forced-colors:bg-[CanvasText] [print-color-adjust:exact]',
    detailDate: 'block opacity-80',
    footer: 'flex min-w-0 items-baseline justify-between gap-3 text-on-surface-variant',
    start: 'min-w-0 truncate',
    end: 'ms-auto min-w-0 truncate text-end',
    empty: 'relative',
    ghost: 'min-w-0.5 flex-1 rounded-xs bg-on-surface/8',
    emptyText: 'absolute inset-0 flex items-center justify-center text-on-surface-variant',
    skeleton: 'h-auto min-w-0.5 flex-1 rounded-xs',
  },
  variants: {
    size: {
      xs: { root: 'gap-1.5 text-xs/4', bars: 'h-4 gap-px', footer: 'text-[0.6875rem]/4' },
      sm: { root: 'gap-2 text-sm/5', bars: 'h-6 gap-px', footer: 'text-xs/4' },
      md: { root: 'gap-2 text-sm/5', bars: 'h-8 gap-0.5', footer: 'text-xs/4' },
      lg: { root: 'gap-2.5 text-sm/5', bars: 'h-10 gap-0.5', footer: 'text-xs/4' },
      xl: { root: 'gap-3 text-base/6', bars: 'h-12 gap-1', footer: 'text-sm/5' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
