import { tv } from '../../utils/tv'

/**
 * Tasks on a timeline. Material has no charts; its tokens as the other charts use them: bars
 * tinted with a chart colour and filled as far as they are done, names in the text colour,
 * the scale and the lines quiet, and today in the primary colour.
 */
export const ganttChartMaterial = tv({
  slots: {
    root: '@container relative w-full min-w-0 text-start text-on-surface',
    scroll: 'w-full overflow-x-auto overscroll-x-contain',
    plot: 'relative grid rounded-xs outline-none focus-ring [--mz-label-bg:var(--mz-card-bg,var(--mz-color-background))]',
    corner: 'sticky start-0 z-2 border-b border-outline-variant bg-(--mz-label-bg)',
    scale: 'relative grid grid-rows-[auto_auto] border-b border-outline-variant',
    periods: 'relative h-5',
    period: 'absolute inset-y-0 truncate border-s border-outline-variant/60 ps-1.5 text-[0.6875rem]/5 font-medium text-on-surface-variant first:border-s-0',
    ticks: 'relative h-5',
    tick: 'absolute inset-y-0 truncate ps-1.5 text-[0.6875rem]/5 text-on-surface-variant tabular-nums',
    groupLabel: 'sticky start-0 z-2 flex min-w-0 items-center truncate bg-(--mz-label-bg) pe-3 font-medium',
    groupRow: 'relative',
    groupBar: 'absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-on-surface/25',
    label: 'sticky start-0 z-2 flex min-w-0 items-center truncate bg-(--mz-label-bg) ps-3 pe-3 text-on-surface-variant transition-opacity motion-150 data-dim:opacity-50 data-active:text-on-surface',
    row: 'relative',
    bar: [
      'absolute inset-y-[22%] overflow-hidden rounded-(--mz-bar-radius,var(--mz-shape-xs)) bg-(--mz-series)/30 inset-ring inset-ring-(--mz-series)/50 shape-sharp:rounded-none',
      'forced-color-adjust-none [print-color-adjust:exact] forced-colors:border forced-colors:border-[CanvasText]',
      'transition-[opacity,left,width] motion-300 ease-standard data-dim:opacity-40',
    ],
    progress: 'absolute inset-y-0 start-0 bg-(--mz-series) forced-colors:bg-[CanvasText]',
    milestone: 'absolute top-1/2 size-[0.8em] -translate-1/2 rotate-45 rounded-[0.125rem] bg-(--mz-series) forced-color-adjust-none [print-color-adjust:exact] shape-sharp:rounded-none forced-colors:bg-[CanvasText] transition-opacity motion-150 data-dim:opacity-40',
    canvas: 'pointer-events-none relative col-start-2',
    line: 'pointer-events-none absolute inset-y-0 border-s border-on-surface/6',
    today: 'pointer-events-none absolute inset-y-0 z-1 border-s-2 border-primary',
    links: 'pointer-events-none absolute inset-0 size-full overflow-visible',
    link: 'fill-none stroke-on-surface-variant [stroke-linejoin:round] [stroke-width:1.25] [vector-effect:non-scaling-stroke] opacity-70',
    arrow: 'pointer-events-none absolute size-0 -translate-x-full -translate-y-1/2 border-y-[0.25rem] border-s-[0.375rem] border-y-transparent border-s-on-surface-variant opacity-70 rtl:translate-x-full rtl:rotate-180',
    loading: 'relative grid opacity-60',
    loadingCorner: 'border-b border-outline-variant',
    loadingScale: 'relative h-10 border-b border-outline-variant',
    loadingTick: 'absolute top-1/2 h-2 w-[clamp(1.5rem,8%,3rem)] -translate-y-1/2 rounded-full ms-1.5',
    loadingGrid: 'pointer-events-none relative col-start-2',
    loadingGridLine: 'absolute inset-y-0 border-s border-on-surface/6',
    loadingRow: 'col-span-full grid grid-cols-subgrid',
    loadingName: 'flex min-w-0 items-center ps-3 pe-3',
    loadingLine: 'h-2 rounded-full',
    loadingTrack: 'relative',
    loadingBar: 'absolute inset-y-[22%] h-auto rounded-(--mz-shape-xs) shape-sharp:rounded-none',
    loadingMilestone: 'absolute top-1/2 size-[0.8em] -translate-1/2 rotate-45 rounded-[0.125rem] shape-sharp:rounded-none',
    // Beside each other, or the drawing above the text in a narrow card.
    empty: 'relative flex items-center py-6 @max-md:flex-col @max-md:justify-center @max-md:gap-3',
    emptyArt: 'relative flex w-[44%] max-w-96 min-w-48 shrink-0 items-center opacity-50 [mask-image:linear-gradient(to_right,black_82%,transparent)] @max-md:h-36 @max-md:w-full @max-md:max-w-80 @max-md:min-w-0',
    emptyDrawing: 'relative h-auto max-h-full w-full overflow-visible',
    // Bars are filled with gradients of the drawing's own: the primary colour, and grey lit from the top.
    emptyPanel: 'fill-on-surface/3 stroke-on-surface/12 [stroke-width:1] [vector-effect:non-scaling-stroke]',
    emptyRule: 'fill-none stroke-on-surface/12 [stroke-width:1] [vector-effect:non-scaling-stroke]',
    emptyGridLine: 'fill-none stroke-on-surface/6 [stroke-width:1] [vector-effect:non-scaling-stroke]',
    emptyToday: 'fill-none stroke-primary/60 [stroke-width:1.5] [vector-effect:non-scaling-stroke]',
    emptyArrow: 'fill-on-surface/40',
    emptyAccent: 'stroke-primary/25 [stroke-width:1] [vector-effect:non-scaling-stroke]',
    emptyBar: 'stroke-on-surface/15 [stroke-width:1] [vector-effect:non-scaling-stroke]',
    emptyLine: 'fill-on-surface/25',
    emptyLink: 'fill-none stroke-on-surface/40 [stroke-linejoin:round] [stroke-width:1.25] [vector-effect:non-scaling-stroke]',
    emptyLabel: 'flex min-w-0 grow flex-col justify-center gap-1.5 ps-[6%] pe-2 @max-md:grow-0 @max-md:items-center @max-md:px-4 @max-md:text-center',
    emptyText: 'text-xl/7 font-semibold text-balance text-on-surface',
    emptyDescription: 'max-w-md text-sm/5 text-pretty text-on-surface-variant',
    skeleton: 'block',
  },
  variants: {
    size: {
      xs: { root: 'text-[0.6875rem]/4 [--mz-row:1.5rem]' },
      sm: { root: 'text-xs/4 [--mz-row:1.75rem]' },
      md: { root: 'text-sm/5 [--mz-row:2.25rem]' },
      lg: { root: 'text-sm/5 [--mz-row:2.75rem]' },
      xl: { root: 'text-base/6 [--mz-row:3.25rem]' },
    },
    loading: {
      true: {},
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type GanttChartUi = ReturnType<typeof ganttChartMaterial>
