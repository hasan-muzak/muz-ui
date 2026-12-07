import { tv } from '../../utils/tv'

/**
 * How many are left at each step. Material has no charts; its tokens as the other charts use
 * them: the numbers loud, the names quiet, a bar in a chart colour on a quiet track, and what
 * dropped out behind it in the same colour, faded.
 */
export const funnelChartMaterial = tv({
  slots: {
    root: 'relative flex w-full min-w-0 flex-col text-start text-on-surface',
    plot: 'relative grid min-w-0 rounded-xs outline-none focus-ring',
    step: 'relative grid min-w-0 transition-opacity motion-150 ease-standard data-dim:opacity-40',
    label: 'min-w-0 truncate text-on-surface-variant',
    figures: 'flex min-w-0 items-baseline gap-x-1.5',
    value: 'font-medium tabular-nums',
    share: 'text-on-surface-variant tabular-nums',
    conversion: 'text-on-surface-variant tabular-nums',
    track: 'relative min-w-0',
    dropped: [
      'absolute rounded-(--mz-bar-radius) bg-(--mz-series) opacity-15 forced-color-adjust-none [print-color-adjust:exact] shape-sharp:rounded-none',
      'transition-[width,height] motion-300 ease-standard',
    ],
    bar: [
      'absolute rounded-(--mz-bar-radius) bg-(--mz-series) forced-color-adjust-none [print-color-adjust:exact] shape-sharp:rounded-none forced-colors:bg-[CanvasText]',
      'transition-[width,height] motion-300 ease-standard',
    ],
    ghost: 'relative grid min-w-0',
    ghostBar: 'absolute rounded-(--mz-bar-radius) bg-on-surface/6 shape-sharp:rounded-none',
    empty: 'relative',
    // A soft clearing in the made-up rows, so the text reads without a box around it.
    emptyLabel: 'absolute inset-0 grid place-items-center bg-[radial-gradient(closest-side,var(--mz-card-bg,var(--mz-color-background))_55%,transparent)]',
    emptyText: 'px-4 text-center text-xs/4 font-medium text-on-surface-variant',
    skeleton: 'h-[1lh] py-[0.3em]',
  },
  variants: {
    orientation: {
      // Columns side by side: the name and numbers above, the bar from the bottom of the track.
      horizontal: {
        plot: 'auto-cols-[minmax(0,1fr)] grid-flow-col gap-x-2',
        step: 'grid-rows-[auto_auto_auto_minmax(0,1fr)] content-end gap-y-0.5',
        ghost: 'grid-rows-[auto_auto_minmax(0,1fr)] content-end gap-y-0.5',
        track: 'mt-1.5 self-end rounded-(--mz-bar-radius) bg-surface-container shape-sharp:rounded-none',
        dropped: 'inset-x-0 bottom-0',
        bar: 'inset-x-0 bottom-0',
        ghostBar: 'inset-x-0 bottom-0',
        skeleton: 'w-3/4',
      },
      // Rows below each other: the name at the start, the bar in the middle, the numbers at the end.
      vertical: {
        plot: 'grid-cols-[fit-content(35%)_minmax(0,1fr)_auto] gap-x-3 gap-y-1.5',
        step: 'col-span-full grid-cols-subgrid grid-rows-[auto_auto] items-center',
        ghost: 'col-span-full grid-cols-subgrid items-center',
        label: 'col-start-1 row-start-1',
        conversion: 'col-start-1 row-start-2',
        track: 'col-start-2 row-span-2 row-start-1 self-stretch',
        figures: 'col-start-3 row-span-2 row-start-1 justify-end',
        dropped: 'inset-y-0 start-1/2 -translate-x-1/2 rtl:translate-x-1/2',
        bar: 'inset-y-0 start-1/2 -translate-x-1/2 rtl:translate-x-1/2',
        ghostBar: 'inset-y-0 start-1/2 -translate-x-1/2 rtl:translate-x-1/2',
        skeleton: 'w-16',
      },
    },
    size: {
      xs: { root: 'text-[0.6875rem]/4' },
      sm: { root: 'text-xs/4' },
      md: { root: 'text-sm/5' },
      lg: { root: 'text-sm/5' },
      xl: { root: 'text-base/6' },
    },
    loading: {
      true: { plot: 'opacity-50' },
    },
  },
  compoundVariants: [
    // How thick a bar is when the steps are below each other.
    {
      orientation: 'vertical',
      size: 'xs',
      class: { track: 'min-h-5' },
    },
    {
      orientation: 'vertical',
      size: 'sm',
      class: { track: 'min-h-6' },
    },
    {
      orientation: 'vertical',
      size: 'md',
      class: { track: 'min-h-8' },
    },
    {
      orientation: 'vertical',
      size: 'lg',
      class: { track: 'min-h-10' },
    },
    {
      orientation: 'vertical',
      size: 'xl',
      class: { track: 'min-h-12' },
    },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    size: 'md',
  },
})

export type FunnelChartUi = ReturnType<typeof funnelChartMaterial>
