import { tv } from '../../utils/tv'

/**
 * A number at a glance, on a card. The card is `MCard`: these are the parts in it.
 * Provisional: the value is a bit heavier and closer together, as on a dashboard.
 */
export const metricNormal = tv({
  slots: {
    root: '',
    /** Around the numbers, the meter and the description, in the card's padding. */
    content: 'px-(--mz-card-pad) pb-(--mz-card-pad)',
    figure: 'flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1',
    value: 'min-w-0 font-medium tracking-tight text-on-surface',
    unit: 'ms-1 text-on-surface-variant',
    limit: 'text-on-surface-variant tabular-nums',
    change: 'inline-flex items-center gap-0.5 font-medium whitespace-nowrap tabular-nums',
    changeIcon: '',
    meter: 'mt-3',
    /** Stands in for the value and the change while `loader` is `skeleton`. */
    skeleton: 'inline-block h-[0.75lh] align-middle',
    description: 'mt-1 text-on-surface-variant',
    chart: '',
    empty: 'relative rounded-pill border border-outline-variant bg-surface px-2.5 py-1 text-sm/5 text-on-surface-variant',
  },
  variants: {
    size: {
      xs: { value: 'text-lg/7', change: 'text-[0.6875rem]/4 [--mz-icon-size:0.75rem]', limit: 'text-[0.6875rem]/4' },
      sm: { value: 'text-xl/7', change: 'text-[0.6875rem]/4 [--mz-icon-size:0.75rem]', limit: 'text-xs/4' },
      md: { value: 'text-2xl/8', change: 'text-sm/5 [--mz-icon-size:0.875rem]', limit: 'text-sm/5' },
      lg: { value: 'text-[2rem]/10', change: 'text-sm/5 [--mz-icon-size:1rem]', limit: 'text-base/6' },
      xl: { value: 'text-[2.5rem]/12', change: 'text-base/6 [--mz-icon-size:1.25rem]', limit: 'text-lg/7' },
    },
    tone: {
      good: { change: 'text-success' },
      bad: { change: 'text-error' },
      neutral: { change: 'text-on-surface-variant' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
