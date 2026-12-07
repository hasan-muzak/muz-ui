import { tv } from '../../utils/tv'

/**
 * How much flows from what to what. Material has no charts; its tokens as the other charts
 * use them: nodes in chart colours, links see-through in the colour they come from and
 * stronger when pointed at, names in the text colour and values quiet.
 */
export const sankeyChartMaterial = tv({
  slots: {
    root: 'relative flex w-full min-w-0 flex-col text-start text-on-surface',
    plot: 'relative min-h-0 grow rounded-xs outline-none focus-ring [--mz-focus-ring-offset:4px]',
    svg: 'absolute inset-0 size-full overflow-visible',
    // Opaque, mixed with the background, so bands that cross lie over each other instead of muddying, with a hairline between.
    link: [
      '[--mz-link:38%] fill-[color-mix(in_oklab,var(--mz-series)_var(--mz-link),var(--mz-card-bg,var(--mz-color-background)))] stroke-(--mz-card-bg,var(--mz-color-background)) [stroke-width:1] [vector-effect:non-scaling-stroke]',
      'forced-color-adjust-none [print-color-adjust:exact] forced-colors:fill-[GrayText]',
      'transition-[--mz-link,d] motion-300 ease-standard data-lit:[--mz-link:70%] data-dim:[--mz-link:12%]',
    ],
    node: [
      'fill-(--mz-series) forced-color-adjust-none [print-color-adjust:exact] forced-colors:fill-[CanvasText]',
      'transition-[opacity,x,y,height] motion-300 ease-standard data-dim:opacity-40',
    ],
    label: 'pointer-events-none absolute flex max-w-[40%] -translate-y-1/2 flex-col leading-tight transition-[opacity,top] motion-300 ease-standard data-dim:opacity-40',
    labelName: 'truncate font-medium',
    labelValue: 'truncate text-on-surface-variant tabular-nums',
    ghost: 'fill-on-surface/6',
    empty: 'relative min-h-0 grow',
    // A soft clearing in the made-up drawing, so the text reads without a box around it.
    emptyLabel: 'absolute inset-0 grid place-items-center bg-[radial-gradient(closest-side,var(--mz-card-bg,var(--mz-color-background))_55%,transparent)]',
    emptyText: 'px-4 text-center text-xs/4 font-medium text-on-surface-variant',
  },
  variants: {
    size: {
      xs: { root: 'text-[0.6875rem]/4' },
      sm: { root: 'text-xs/4' },
      md: { root: 'text-xs/4' },
      lg: { root: 'text-sm/5' },
      xl: { root: 'text-base/6' },
    },
    loading: {
      true: { empty: 'animate-pulse' },
    },
    linkColor: {
      source: {},
      target: {},
      neutral: { link: 'fill-[color-mix(in_oklab,var(--mz-color-on-surface)_var(--mz-link),var(--mz-card-bg,var(--mz-color-background)))] [--mz-link:14%] data-lit:[--mz-link:30%] data-dim:[--mz-link:6%]' },
    },
  },
  defaultVariants: {
    size: 'md',
    linkColor: 'source',
  },
})

export type SankeyChartUi = ReturnType<typeof sankeyChartMaterial>
