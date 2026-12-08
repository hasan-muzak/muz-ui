import { tv } from '../../utils/tv'

/**
 * How much flows from what to what. Material has no charts; its tokens as the other charts
 * use them: nodes in chart colours, links see-through in the colour they come from and
 * stronger when pointed at, names in the text colour and values quiet.
 */
export const sankeyChartMaterial = tv({
  slots: {
    root: '@container relative flex w-full min-w-0 flex-col text-start text-on-surface',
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
    loading: 'relative grid min-h-0 grow grid-cols-3 content-center gap-x-[8%] py-2',
    loadingFlows: 'pointer-events-none absolute inset-0 size-full blur-[2px]',
    // Its fill is a gradient of the chart's own, which fades it at both ends.
    loadingFlow: 'animate-skeleton-pulse motion-reduce:animate-none',
    loadingColumn: 'relative grid content-center gap-4',
    loadingNode: 'flex min-w-0 items-center gap-3',
    loadingTile: 'size-11 shrink-0 rounded-lg',
    loadingLines: 'grid min-w-0 grow gap-2',
    loadingLine: 'h-2.5 rounded-full first:w-[80%] last:h-2 last:w-1/2',
    // Beside each other, or the drawing above the text in a narrow card.
    empty: 'relative flex min-h-0 grow items-center @max-md:flex-col @max-md:justify-center @max-md:gap-3',
    emptyArt: 'relative flex h-full max-h-56 w-[42%] min-w-48 shrink-0 items-center @max-md:h-36 @max-md:w-full @max-md:max-w-80 @max-md:min-w-0',
    emptyDrawing: 'relative h-auto max-h-full w-full overflow-visible',
    emptySource: 'fill-primary',
    // Ribbons and nodes are filled with gradients of the drawing's own: from the primary colour to grey, and lit where they turn.
    emptyRibbon: '[shape-rendering:geometricPrecision]',
    emptyRibbonBack: '[shape-rendering:geometricPrecision]',
    emptyNode: 'stroke-on-surface/15 [stroke-width:1] [vector-effect:non-scaling-stroke]',
    emptyLabel: 'flex min-w-0 grow flex-col justify-center gap-1.5 ps-[6%] pe-2 @max-md:grow-0 @max-md:items-center @max-md:px-4 @max-md:text-center',
    emptyText: 'text-xl/7 font-semibold text-balance text-on-surface',
    emptyDescription: 'max-w-md text-sm/5 text-pretty text-on-surface-variant',
    skeleton: 'block',
  },
  variants: {
    size: {
      xs: { root: 'text-[0.6875rem]/4' },
      sm: { root: 'text-xs/4' },
      md: { root: 'text-xs/4' },
      lg: { root: 'text-sm/5' },
      xl: { root: 'text-base/6' },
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
