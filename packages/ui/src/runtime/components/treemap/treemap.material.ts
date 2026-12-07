import { tv } from '../../utils/tv'

/**
 * Parts of a whole as boxes as large as they are. Material has no charts; its tokens as the
 * other charts use them: boxes tinted with a chart colour and stronger when pointed at, names
 * in the text colour, values and group names quiet.
 */
export const treemapMaterial = tv({
  slots: {
    root: 'relative flex w-full min-w-0 flex-col text-start text-on-surface',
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
    ghost: 'absolute p-px before:block before:size-full before:rounded-(--mz-box-radius) before:bg-on-surface/6 shape-sharp:before:rounded-none',
    empty: 'relative min-h-0 grow',
    // A soft clearing in the made-up boxes, so the text reads without a box around it.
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
      true: { plot: 'opacity-50', empty: 'animate-pulse' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export type TreemapUi = ReturnType<typeof treemapMaterial>
