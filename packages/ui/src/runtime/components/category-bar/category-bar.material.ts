import { tv } from '../../utils/tv'

/**
 * One bar in the parts of a whole: a quota, a budget, a disk by kind of file. Material has
 * none. It is drawn as its linear progress indicator is, with a gap between the parts and
 * the track's colour for the rest, and the charts' colours for the parts.
 */
export const categoryBarMaterial = tv({
  slots: {
    root: 'grid min-w-0 gap-y-1.5 text-start text-on-surface',
    markerTrack: 'relative',
    marker: [
      'absolute bottom-0 flex -translate-x-1/2 justify-center rounded-xs text-on-surface outline-none focus-ring rtl:translate-x-1/2',
      'transition-[inset-inline-start] motion-300 ease-standard',
    ],
    markerIcon: 'block fill-current forced-colors:fill-[CanvasText]',
    bar: 'm-0 flex list-none gap-0.5 p-0',
    // The parts at the ends take the corners of the bar, so a focus ring is not cut off.
    part: [
      'relative min-w-1 basis-0 bg-(--mz-series) outline-none focus-ring forced-color-adjust-none [print-color-adjust:exact] first:rounded-s-[inherit] last:rounded-e-[inherit]',
      'transition-[flex-grow,opacity] motion-300 ease-standard data-dim:opacity-40',
    ],
    rest: [
      'relative min-w-0 basis-0 bg-surface-container-highest outline-none focus-ring first:rounded-s-[inherit] last:rounded-e-[inherit] forced-colors:border forced-colors:border-[GrayText]',
      'transition-[flex-grow,opacity] motion-300 ease-standard data-dim:opacity-40',
    ],
    ticks: 'relative h-[1lh] text-on-surface-variant tabular-nums',
    // The first and the last are flush with the ends of the bar.
    tick: 'absolute top-0 -translate-x-1/2 whitespace-nowrap rtl:translate-x-1/2 data-edge:translate-x-0',
    legend: 'm-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 pt-1',
    legendItem: 'inline-flex min-w-0 items-center gap-1.5 text-on-surface-variant transition-opacity motion-150 data-dim:opacity-50',
    swatch: 'shrink-0 rounded-pill bg-(--mz-series) forced-color-adjust-none [print-color-adjust:exact]',
    legendName: 'truncate',
    legendValue: 'font-medium text-on-surface tabular-nums',
    legendShare: 'tabular-nums',
    tip: 'grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-x-2',
    tipSwatch: 'size-2 rounded-pill bg-(--mz-series) forced-color-adjust-none',
    tipLabel: 'truncate',
    tipValue: 'ps-2 font-medium tabular-nums',
    tipShare: 'tabular-nums opacity-80',
    emptyText: 'text-on-surface-variant',
    skeleton: 'block h-full w-full',
  },
  variants: {
    size: {
      xs: {
        root: 'text-[0.6875rem]/4',
        bar: 'h-1',
        markerIcon: 'h-1 w-2',
        markerTrack: 'h-1',
        swatch: 'size-1.5',
      },
      sm: {
        root: 'text-xs/4',
        bar: 'h-1.5',
        markerIcon: 'h-1.5 w-2.5',
        markerTrack: 'h-1.5',
        swatch: 'size-2',
      },
      md: {
        root: 'text-sm/5',
        bar: 'h-2',
        markerIcon: 'h-1.5 w-2.5',
        markerTrack: 'h-1.5',
        swatch: 'size-2',
      },
      lg: {
        root: 'text-sm/5',
        bar: 'h-3',
        markerIcon: 'h-2 w-3',
        markerTrack: 'h-2',
        swatch: 'size-2.5',
      },
      xl: {
        root: 'text-base/6',
        bar: 'h-4',
        markerIcon: 'h-2 w-3.5',
        markerTrack: 'h-2',
        swatch: 'size-3',
      },
    },
  },
})

export type CategoryBarUi = ReturnType<typeof categoryBarMaterial>
