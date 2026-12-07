import { CHART_PARTS } from '../../utils/chart-parts'
import { tv } from '../../utils/tv'

/**
 * After the charts of Cloudflare's dashboard.
 * The slots and variants match the Material recipe.
 */
export const chartNormal = tv({
  slots: {
    ...CHART_PARTS,
    tooltip: [CHART_PARTS.tooltip, 'rounded-md border border-outline-variant bg-surface-bright px-2.5 py-2 shadow-elevation-3'],
    bar: [CHART_PARTS.bar, '[--mz-bar-radius:var(--mz-shape-xs)]'],
    swatch: 'inline-block shrink-0 text-(--mz-series) forced-color-adjust-none',
    // Broken, as Cloudflare's, and so a bit darker to be seen as much.
    grid: `${CHART_PARTS.grid} border-dashed border-on-surface/10`,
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
