import { tv } from '../../utils/tv'

/**
 * Parts of a whole as boxes as large as they are. Material has no charts; its tokens as the
 * other charts use them: boxes tinted with a chart colour and stronger when pointed at, names
 * in the text colour, values and group names quiet.
 */
export const treemapMaterial = tv({
  slots: {
    root: '@container relative flex w-full min-w-0 flex-col text-start text-on-surface',
    plot: 'relative min-h-0 grow overflow-hidden rounded-(--mz-box-radius) outline-none focus-ring shape-sharp:rounded-none',
    group: 'absolute flex flex-col p-px transition-[left,top,width,height,opacity] motion-300 ease-standard',
    groupHeader: 'flex min-w-0 shrink-0 items-baseline gap-1.5 px-1.5 pt-1 pb-0.5',
    groupLabel: 'min-w-0 truncate font-medium',
    groupValue: 'shrink-0 text-on-surface-variant tabular-nums',
    groupBody: 'relative min-h-0 grow',
    tile: 'absolute p-px transition-[left,top,width,height,opacity] motion-300 ease-standard data-dim:opacity-50',
    tileBox: [
      'flex size-full min-w-0 flex-col items-start overflow-hidden rounded-(--mz-box-radius) px-1.5 py-1 shape-sharp:rounded-none',
      'bg-(--mz-series)/25 inset-ring inset-ring-(--mz-series)/35 forced-color-adjust-none [print-color-adjust:exact] forced-colors:border forced-colors:border-[CanvasText]',
      'transition-colors motion-150 ease-standard in-data-active:bg-(--mz-series)/45',
    ],
    tileLabel: 'max-w-full truncate font-medium',
    tileValue: 'max-w-full truncate text-on-surface-variant tabular-nums',
    loading: 'relative min-h-0 grow opacity-60',
    loadingBox: 'absolute p-0.75',
    loadingTile: 'size-full rounded-(--mz-box-radius) shape-sharp:rounded-none',
    loadingLines: 'absolute inset-x-0.75 top-0.75 grid w-3/5 max-w-28 gap-1.5 p-2',
    loadingLine: 'h-2 rounded-full first:w-full last:w-3/5',
    // Beside each other, or the drawing above the text in a narrow card.
    empty: 'relative flex min-h-0 grow items-center @max-md:flex-col @max-md:justify-center @max-md:gap-3',
    emptyArt: 'opacity-40 relative flex h-full max-h-56 w-[42%] min-w-48 shrink-0 items-center @max-md:h-36 @max-md:w-full @max-md:max-w-80 @max-md:min-w-0',
    emptyDrawing: 'relative h-auto max-h-full w-full overflow-visible',
    // Boxes are filled with gradients of the drawing's own: the primary colour, and grey lit from the top.
    emptyAccent: 'stroke-primary/25 [stroke-width:1] [vector-effect:non-scaling-stroke]',
    emptyBox: 'stroke-on-surface/15 [stroke-width:1] [vector-effect:non-scaling-stroke]',
    emptyLine: 'fill-on-surface/30',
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
    loading: {
      true: { plot: 'opacity-50' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type TreemapUi = ReturnType<typeof treemapMaterial>
