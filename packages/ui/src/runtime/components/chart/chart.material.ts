import { CHART_PARTS } from '../../utils/chart-parts'
import { tv } from '../../utils/tv'

/**
 * Material has no charts. Its tokens on quiet axes: the values are the only thing that is loud.
 */
export const chartMaterial = tv({
  slots: {
    ...CHART_PARTS,
    tooltip: [CHART_PARTS.tooltip, 'rounded-md bg-surface-bright px-3 py-2 shadow-elevation-2'],
    bar: [CHART_PARTS.bar, '[--mz-bar-radius:var(--mz-shape-xs)]'],
    swatch: 'inline-block shrink-0 text-(--mz-series) forced-color-adjust-none',
  },
  variants: {
    type: {
      line: { swatch: 'w-3 border-t-[length:var(--mz-series-line)] border-current' },
      area: { swatch: 'size-2 rounded-[2px] bg-current shape-sharp:rounded-none' },
      bar: { swatch: 'size-2 rounded-[2px] bg-current shape-sharp:rounded-none' },
      donut: { swatch: 'size-2 rounded-[2px] bg-current shape-sharp:rounded-none' },
      heatmap: { swatch: 'size-2 rounded-[2px] bg-current shape-sharp:rounded-none' },
      geo: { swatch: 'size-2 rounded-[2px] bg-current shape-sharp:rounded-none' },
      scatter: { swatch: 'size-2 rounded-full bg-current' },
      radar: { swatch: 'size-2 rounded-[2px] bg-current shape-sharp:rounded-none', line: 'fill-(--mz-series)/12' },
    },
    horizontal: {
      true: {
        body: 'grid-cols-[fit-content(40%)_minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto]',
        grid: 'inset-y-0 border-s',
        band: 'inset-x-0 flex-col',
        value: 'top-1/2 -translate-y-1/2 ps-1.5',
        cursor: 'inset-x-0',
      },
      false: {
        body: 'grid-cols-[auto_minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto]',
        grid: 'inset-x-0 border-t',
        band: 'inset-y-0',
        value: 'left-1/2 -translate-x-1/2 pb-1',
        cursor: 'inset-y-0 transition-[left] motion-75 ease-linear',
        dot: 'transition-[left,bottom] motion-75 ease-linear',
      },
    },
    /** Room for half a label above the plot. */
    labelled: {
      true: { body: 'pt-2' },
    },
    animated: {
      true: { marks: 'animate-chart-grow', shapes: 'animate-chart-reveal' },
    },
    loading: {
      true: { plot: 'opacity-50', round: 'opacity-50' },
    },
  },
})

/** The classes of every part, for what the charts share. The same in both themes. */
export type ChartUi = ReturnType<typeof chartMaterial>
