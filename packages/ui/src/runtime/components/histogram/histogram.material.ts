import { tv } from '../../utils/tv'

/** Material has no such thing. The range looks like a slider, which is what it is. */
export const histogramMaterial = tv({
  slots: {
    root: 'm-0 flex w-full min-w-0 flex-col text-start text-xs/4 text-on-surface',
    header: 'flex min-h-7 items-center justify-between gap-2 pb-2',
    controls: 'flex shrink-0 items-center',
    live: 'me-1',
    pulse: 'size-2 shrink-0 rounded-full bg-current',
    // Time goes from left to right in every language. Dragging across it must not
    // select the times on the axis and the handles.
    body: 'flex min-w-0 items-start gap-1 select-none',
    pan: 'shrink-0',
    yAxis: 'relative shrink-0 text-end text-[0.6875rem]/4 whitespace-nowrap text-on-surface-variant tabular-nums',
    /** A value at the side. */
    axisTick: 'absolute end-1 translate-y-1/2',
    main: 'relative min-w-0 grow',
    plot: 'relative cursor-crosshair touch-pan-y rounded-xs focus-ring [--mz-focus-ring-offset:2px]',
    grid: 'pointer-events-none absolute inset-x-0 border-t border-on-surface/5 forced-colors:border-[GrayText]',
    // What slides is cut off at the sides, and not above, where a marker is.
    clip: 'pointer-events-none absolute inset-0 [clip-path:inset(-2rem_0_0_0)]',
    track: 'absolute inset-0',
    bar: 'absolute bottom-0 flex flex-col-reverse items-stretch gap-px transition-[height,opacity] motion-300 ease-standard',
    segment: 'min-h-0.5 basis-0 bg-(--mz-series) forced-color-adjust-none last:rounded-t-[2px] shape-sharp:last:rounded-none [print-color-adjust:exact]',
    cursor: 'pointer-events-none absolute inset-y-0 h-full w-px overflow-visible stroke-on-surface-variant/50',
    strip: 'relative h-6 border-t-2 border-tone bg-tone/10',
    // Left out of a range that is being changed.
    rest: 'absolute -top-0.5 bottom-0 border-t-2 border-outline-variant bg-surface-container-high forced-colors:border-[GrayText]',
    /** The times below the bars together, which slide with them. */
    ticks: 'absolute inset-0',
    tick: 'absolute top-0 before:absolute before:top-0 before:left-0 before:h-1 before:border-s before:border-on-surface-variant/60',
    tickLabel: 'absolute top-1.5 -translate-x-1/2 text-[0.6875rem]/4 whitespace-nowrap text-on-surface-variant tabular-nums transition-opacity motion-150',
    handle: 'group absolute top-0 bottom-0 z-1 w-4 -translate-x-1/2 cursor-ew-resize touch-none outline-none',
    handleLine: 'absolute top-0 bottom-6 left-1/2 border-s border-dashed border-tone',
    handleKnob: 'absolute bottom-6 left-1/2 size-3 -translate-x-1/2 translate-y-[7px] rounded-full bg-tone ring-tone/20 transition-shadow motion-100 group-hover:ring-4 group-focus-visible:ring-4 group-focus-visible:ring-tone/40 group-active:ring-6 forced-colors:border-2 forced-colors:border-[Highlight]',
    handleLabel: 'absolute bottom-0.5 rounded-sm px-1.5 py-0.5 text-[0.6875rem]/4 font-medium whitespace-nowrap tabular-nums transition-opacity motion-150 bg-tone text-on-tone',
    brush: 'pointer-events-none absolute inset-y-0 bg-tone/10',
    marker: 'pointer-events-none absolute top-0 bottom-6 bg-on-surface/10 forced-colors:border-x',
    markerFlag: 'absolute top-0 left-1/2 flex h-5 items-center rounded-sm border px-1 border-outline-variant bg-surface-container-high',
    empty: 'pointer-events-none absolute inset-0 grid place-items-center text-on-surface-variant',
    ghost: 'absolute bottom-0 rounded-t-[2px] bg-on-surface/5',
    grip: 'group mx-auto mt-1 flex h-3 w-16 cursor-ns-resize touch-none items-center justify-center rounded-pill focus-ring',
    gripBar: 'h-1 w-7 rounded-pill bg-outline-variant transition-colors motion-100 group-hover:bg-outline',
  },
  variants: {
    readonly: {
      true: { plot: 'cursor-default', strip: 'border-outline-variant bg-on-surface/5' },
    },
    loading: {
      true: { track: 'opacity-50' },
    },
    // After readonly, whose fill it takes away too.
    axisFill: {
      false: { strip: 'bg-transparent', rest: 'bg-transparent' },
    },
  },
})
