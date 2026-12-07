/** How a chart is laid out, which no theme changes. Their recipes add what it looks like. */
export const CHART_PARTS = {
  root: 'm-0 flex w-full min-w-0 flex-col text-start text-xs/4 text-on-surface',
  legend: 'm-0 flex shrink-0 list-none flex-wrap gap-x-1 gap-y-0.5 p-0',
  legendItem: 'relative -ms-1.5 me-1.5 inline-flex max-w-full cursor-pointer items-center gap-1.5 rounded-xs px-1.5 py-0.5 text-on-surface-variant focus-ring transition-[color,opacity] motion-150 select-none hover:text-on-surface aria-[pressed=false]:opacity-50',
  /** The list item around a name, which lays out as if it were not there. */
  legendEntry: 'contents',
  legendName: 'truncate',
  legendValue: 'font-medium text-on-surface tabular-nums',
  /** The sum before the names. Not a button: it hides nothing. */
  legendTotal: '-ms-1.5 me-1.5 inline-flex items-center gap-1.5 px-1.5 py-0.5 text-on-surface-variant',
  legendShare: 'text-end text-on-surface-variant tabular-nums',
  /** One below the other, beside a donut. Over the edge, so that the text lines up and not the hover. */
  legendRow: '-mx-1.5 max-w-none justify-between gap-2 py-1',
  body: 'relative grid min-h-0 grow',
  plot: 'relative min-h-0 min-w-0 rounded-xs focus-ring touch-pan-y [--mz-focus-ring-offset:4px] transition-opacity motion-200',
  yAxis: 'flex flex-col pe-2 text-end',
  xAxis: 'relative h-5',
  tick: 'text-[0.6875rem]/4 whitespace-nowrap text-on-surface-variant tabular-nums',
  /** The names of the rows of a horizontal bar chart, beside its bars: the box of one, and its text. */
  rowName: 'flex min-h-0 grow basis-0 items-center',
  rowNameText: 'truncate text-xs/4 text-on-surface',
  // As quiet as the guides of a nested list: there to follow, not to look at.
  grid: 'pointer-events-none absolute border-on-surface/5 forced-colors:border-[GrayText]',
  // Runs from behind the marks to the top, so a bar does not hide where it is.
  cursor: 'pointer-events-none absolute',
  marks: 'pointer-events-none absolute inset-0',
  shapes: 'pointer-events-none absolute inset-0 size-full',
  line: 'fill-none stroke-(--mz-series) [stroke-linecap:round] [stroke-linejoin:round] [vector-effect:non-scaling-stroke] transition-[d,opacity] motion-300 ease-standard',
  area: 'stroke-none transition-[d,opacity] motion-300 ease-standard',
  /** The ends of an area's `gradient`: at the line, and at the bottom. */
  gradientStart: '[stop-color:var(--mz-series)] [stop-opacity:0.28]',
  gradientEnd: '[stop-color:var(--mz-series)] [stop-opacity:0.02]',
  dot: 'pointer-events-none absolute -translate-x-1/2 translate-y-1/2 rounded-full bg-(--mz-series) forced-color-adjust-none',
  band: 'absolute flex items-stretch justify-center',
  column: 'relative min-w-0 grow basis-0',
  /** A point of a scatter chart, or a bubble: see-through, so the ones below show. */
  point: 'pointer-events-none absolute -translate-x-1/2 translate-y-1/2 rounded-full border border-(--mz-series) bg-(--mz-series)/45 forced-color-adjust-none [print-color-adjust:exact] transition-[left,bottom,width,height,opacity] motion-300 ease-standard',
  /** What an axis of a scatter chart measures. */
  axisTitle: 'truncate text-[0.6875rem]/4 font-medium text-on-surface-variant',
  bar: 'absolute bg-(--mz-series) forced-color-adjust-none transition-[inset,width,height,opacity] motion-300 ease-standard [print-color-adjust:exact]',
  value: 'absolute text-[0.6875rem]/4 whitespace-nowrap text-on-surface-variant tabular-nums',
  reference: 'pointer-events-none absolute border-(--mz-series) border-dashed',
  referenceLabel: 'absolute px-1 text-[0.6875rem]/4 whitespace-nowrap text-on-surface-variant',
  empty: 'absolute inset-0 grid place-items-center',
  /** A heatmap: the names of the rows, the tiles, the names of the columns, in one grid. */
  heatBody: 'relative grid min-w-0 gap-0.5',
  /** With `plot`, which is the focus ring and fades while loading. */
  heatPlot: 'grid grid-cols-subgrid grid-rows-subgrid',
  // From a faint grey, so that 0 is a tile and a missing value, fainter still, is not.
  tile: 'relative grid min-w-0 place-items-center overflow-hidden rounded-xs text-[0.6875rem]/4 tabular-nums outline-hidden forced-color-adjust-none [print-color-adjust:exact] [--mz-heat-base:color-mix(in_oklab,var(--mz-color-on-surface)_7%,var(--mz-heat-bg))] not-data-heat:bg-on-surface/3 data-heat:bg-[color-mix(in_oklab,var(--mz-tone)_calc(var(--mz-heat)*100%),var(--mz-heat-base))] data-strong:text-on-tone data-active:outline-2 data-active:-outline-offset-2 data-active:outline-solid data-active:outline-on-surface',
  // A hidden bold copy keeps it as wide as when it is marked, so the tiles do not move.
  heatTick: 'grid min-w-0 text-[0.6875rem]/4 whitespace-nowrap text-on-surface-variant tabular-nums transition-colors motion-100 after:invisible after:h-0 after:overflow-hidden after:font-medium after:content-[attr(data-text)] data-active:font-medium data-active:text-on-surface',
  /** What a contribution graph adds up to, above it. */
  heatSummary: 'pb-3 text-sm/5 text-on-surface',
  heatLegend: 'flex items-center justify-end gap-1 pt-3 text-[0.6875rem]/4 text-on-surface-variant tabular-nums',
  /** The least and the most, at the ends of a heatmap's legend. */
  legendLow: 'me-1',
  legendHigh: 'ms-1',
  /** A map: the box is as wide as its place and as high as the shape, from its `viewBox`. */
  geoPlot: 'block h-auto w-full max-w-full overflow-visible',
  // Lines in the colour of the card, as thin as a hairline: the places are apart, and the
  // line is not one more thing to read. The colour is that of a heatmap tile, from a little
  // above faint, so that the least is still a value and a place without one is grey.
  region: 'fill-on-surface/6 stroke-(--mz-heat-bg) [stroke-width:0.75px] [vector-effect:non-scaling-stroke] [stroke-linejoin:round] forced-color-adjust-none [print-color-adjust:exact] data-heat:fill-[color-mix(in_oklab,var(--mz-tone)_calc(var(--mz-heat)*100%),var(--mz-heat-base))] forced-colors:stroke-[CanvasText]',
  /** The outline of the place that is pointed at or marked, drawn over all of them. */
  regionMark: 'pointer-events-none fill-none stroke-on-surface [stroke-width:1.5px] [vector-effect:non-scaling-stroke] [stroke-linejoin:round] forced-colors:stroke-[Highlight]',
  /** A ring in the card's colour under the outline, so it is seen on the darkest place too. */
  regionHalo: 'pointer-events-none fill-none stroke-(--mz-heat-bg) [stroke-width:4px] [vector-effect:non-scaling-stroke] [stroke-linejoin:round] forced-colors:hidden',
  geoLegend: 'flex flex-wrap items-center justify-end gap-x-4 gap-y-1 pt-3 text-[0.6875rem]/4 text-on-surface-variant tabular-nums',
  /** The key of a map for places without a value: its colour, with `noDataText` below. */
  legendMissing: 'grid justify-items-start gap-1',
  missingSwatch: 'h-2.5 w-6 rounded-[2px] bg-on-surface/6 forced-color-adjust-none shape-sharp:rounded-none',
  /** A smooth key: the ramp, with the least and the most below. */
  legendScale: 'grid gap-1',
  rampLabels: 'flex justify-between gap-2',
  /** A key in steps: their colours, with the values between them below. */
  legendSteps: 'grid gap-x-0.5 gap-y-1 px-3',
  stepLabels: 'relative col-span-full h-4',
  stepLabel: 'absolute top-0 -translate-x-1/2 whitespace-nowrap',
  /** A smooth scale from the least to the most. */
  ramp: 'relative h-2.5 w-32 rounded-[2px] forced-color-adjust-none [print-color-adjust:exact] shape-sharp:rounded-none',
  /** Where the place that is pointed at is on it. */
  rampMark: 'absolute -inset-y-0.5 w-0.5 -translate-x-1/2 rounded-pill bg-on-surface ring-2 ring-(--mz-heat-bg)',
  emptyLabel: 'relative rounded-pill border border-outline-variant bg-surface px-2.5 py-1 text-xs/4 text-on-surface-variant',
  ghost: 'absolute inset-0 size-full fill-on-surface/3 stroke-outline-variant [vector-effect:non-scaling-stroke]',
  /** The box of a donut or a radar, which is as wide as it is high. */
  round: 'relative shrink-0 rounded-pill focus-ring [--mz-focus-ring-offset:4px] transition-opacity motion-200',
  /** The space a radar is centred in, whose size it takes. */
  frame: 'grid min-h-0 grow place-items-center [container-type:size]',
  /** The drawing of a donut or a radar, over all of its box. */
  canvas: 'absolute inset-0 size-full overflow-visible',
  /** What draws a donut in, as with a pencil, while it appears. */
  sweep: 'animate-chart-sweep',
  /** The grey ring of a donut without values. */
  emptyShape: 'fill-on-surface/5',
  /** A radar's line from the middle to the name that is pointed at. */
  cursorLine: 'stroke-on-surface-variant/50 [stroke-dasharray:4_4] [vector-effect:non-scaling-stroke]',
  slice: 'origin-center fill-(--mz-series) forced-color-adjust-none [transform-box:view-box] transition-[scale,opacity] motion-200 ease-standard [print-color-adjust:exact]',
  center: 'pointer-events-none absolute inset-x-0 grid justify-items-center gap-1 text-center',
  centerValue: 'font-semibold tabular-nums',
  centerLabel: 'max-w-full truncate text-xs/4 text-on-surface-variant',
  web: 'fill-none stroke-on-surface/10 [stroke-width:1px] [vector-effect:non-scaling-stroke] forced-colors:stroke-[GrayText]',
  axisLabel: 'absolute line-clamp-2 w-max text-center text-[0.6875rem]/4 text-on-surface-variant transition-colors motion-100',
  tooltip: 'pointer-events-none fixed top-0 left-0 z-50 w-max max-w-80 text-start text-xs/4 text-on-surface forced-colors:border',
  tooltipTitle: 'mb-1.5 text-[0.6875rem]/4 text-on-surface-variant',
  tooltipItems: 'grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1',
  tooltipName: 'truncate text-on-surface-variant',
  tooltipValue: 'ps-3 text-end font-medium tabular-nums',
  tooltipTotal: 'col-span-full mt-0.5 flex justify-between border-t border-outline-variant pt-1.5',
  tooltipTotalValue: 'font-medium tabular-nums',
}

/** A slot of a recipe, which takes its variants too. */
type SlotFunction = (props?: any) => string

/**
 * The classes of every part of a chart with the user's `ui` for it added last, so a conflicting
 * class wins. The charts and their legend and tooltip ask this for every part, and so `ui`
 * reaches all of them without a call for each. Where one part stands for another (the plot of
 * a donut is its `round`) the chart adds that name itself.
 */
export function withParts<T extends Record<string, SlotFunction>>(look: T, ui: object | undefined): T {
  const parts = ui as Record<string, string | undefined> | undefined
  if (!parts)
    return look
  const out: Record<string, SlotFunction> = {}
  for (const key of Object.keys(look)) {
    out[key] = props => look[key]!({
      ...props,
      class: [props?.class, parts[key]],
    })
  }
  return out as T
}
