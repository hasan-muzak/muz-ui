import { tv } from '../../utils/tv'

/**
 * What a place shows while there is nothing in it. Material has no component for it. The picture
 * is drawn from the theme's own parts, so it follows the colours, the dark scheme and the corners:
 * rings that fade out, small boxes around them, and a scene in the middle.
 *
 * Every length of the picture is a number of `--mz-empty-u`, which the size sets. Where the
 * boxes are comes from the component, as `--x` and `--y` from the middle, and `--s` their size.
 */
export const emptyStateMaterial = tv({
  slots: {
    root: 'flex min-w-0 flex-col items-center text-center text-on-surface',
    art: 'relative isolate h-[calc(184*var(--mz-empty-u))] w-full max-w-[calc(320*var(--mz-empty-u))] shrink-0 overflow-x-clip',
    // Fades out to every side, and is gone before the text below.
    rings: 'pointer-events-none absolute top-1/2 left-1/2 -z-1 size-[calc(216*var(--mz-empty-u))] -translate-1/2 mask-radial-from-45% mask-radial-to-100% mask-radial-closest-side',
    ring: 'absolute top-1/2 left-1/2 -translate-1/2 rounded-full border border-outline-variant first:bg-on-surface/3',
    wave: 'absolute top-1/2 left-1/2 size-[calc(80*var(--mz-empty-u))] -translate-1/2 animate-empty-wave rounded-full border border-tone/30 motion-reduce:hidden',
    satellite: 'absolute top-[calc(50%+var(--y)*var(--mz-empty-u))] left-[calc(50%+var(--x)*var(--mz-empty-u))] flex size-[calc(var(--s)*var(--mz-empty-u))] -translate-1/2 animate-empty-pop items-center justify-center motion-reduce:animate-none',
    mark: 'flex size-full items-center justify-center rounded-sm border border-outline-variant bg-surface text-on-surface-variant shadow-elevation-1 [--mz-icon-size:calc(var(--s)*0.55*var(--mz-empty-u))]',
    scene: 'absolute top-1/2 left-1/2 flex -translate-1/2 flex-col items-center',
    tile: 'flex size-[calc(56*var(--mz-empty-u))] items-center justify-center rounded-md border shadow-elevation-1 [--mz-icon-size:calc(28*var(--mz-empty-u))]',
    row: [
      'flex h-[calc(36*var(--mz-empty-u))] w-[calc(152*var(--mz-empty-u))] items-center gap-[calc(8*var(--mz-empty-u))] rounded-sm border bg-surface px-[calc(8*var(--mz-empty-u))]',
      // The row that stands out is lifted, in front of the others: lighter in the dark, with a shadow in the light.
      'not-data-lit:border-outline-variant not-data-lit:*:opacity-45 data-lit:scale-104 data-lit:bg-surface-bright data-lit:shadow-elevation-3',
    ],
    rows: 'flex flex-col gap-[calc(8*var(--mz-empty-u))]',
    person: 'shadow-elevation-1',
    rowDot: 'flex size-[calc(20*var(--mz-empty-u))] shrink-0 items-center justify-center rounded-full bg-on-surface/8 [--mz-icon-size:calc(12*var(--mz-empty-u))]',
    rowLines: 'flex grow flex-col gap-[calc(4*var(--mz-empty-u))]',
    rowLine: 'h-[calc(5*var(--mz-empty-u))] rounded-full bg-on-surface/8 first:w-3/4 last:w-1/2',
    chart: 'flex h-[calc(104*var(--mz-empty-u))] w-[calc(168*var(--mz-empty-u))] flex-col gap-[calc(10*var(--mz-empty-u))] rounded-sm border border-outline-variant bg-surface p-[calc(12*var(--mz-empty-u))] shadow-elevation-1',
    chartTitle: 'h-[calc(5*var(--mz-empty-u))] w-2/5 rounded-full bg-on-surface/8',
    chartBars: 'flex grow items-end gap-[calc(6*var(--mz-empty-u))] border-b border-outline-variant',
    bar: 'h-(--h) grow rounded-t-[calc(2*var(--mz-empty-u))] not-data-lit:bg-on-surface/10',
    text: 'flex max-w-full flex-col items-center gap-1',
    title: 'font-medium text-balance wrap-break-word',
    description: 'text-pretty text-on-surface-variant',
    actions: 'flex flex-wrap items-center justify-center gap-2',
    footer: 'text-on-surface-variant',
  },
  variants: {
    size: {
      xs: {
        root: 'gap-2 px-3 py-4',
        title: 'text-xs/4',
        description: 'max-w-64 text-[0.6875rem]/4',
        footer: 'text-[0.6875rem]/4',
      },
      sm: {
        root: 'gap-3 px-4 py-6',
        title: 'text-xs/4',
        description: 'max-w-72 text-[0.6875rem]/4',
        footer: 'text-[0.6875rem]/4',
      },
      md: {
        root: 'gap-4 px-6 py-10',
        title: 'text-sm/5',
        description: 'max-w-80 text-sm/5',
        footer: 'text-sm/5',
      },
      lg: {
        root: 'gap-5 px-6 py-16',
        title: 'text-base/6',
        description: 'max-w-96 text-sm/5',
        footer: 'text-sm/5',
      },
      xl: {
        root: 'gap-6 px-8 py-20',
        title: 'text-lg/7',
        description: 'max-w-[28rem] text-base/6',
        footer: 'text-sm/5',
      },
    },
    variant: {
      plain: {},
      outlined: { root: 'rounded-md border border-outline-variant' },
      dashed: { root: 'rounded-md border border-dashed border-outline' },
    },
    /** What stands out takes the accent, or the text's colour without one. */
    accent: {
      true: {
        tile: 'border-transparent bg-tone-container text-on-tone-container',
        // Faint: a brand colour that is near white in the dark would glare as a full line.
        row: 'data-lit:border-tone/35',
        rowDot: 'in-data-lit:bg-tone-container in-data-lit:text-on-tone-container',
        bar: 'data-lit:bg-tone',
      },
      false: {
        tile: 'border-outline-variant bg-surface text-on-surface',
        // A line in the text's colour would glare in the dark; it is lifted instead.
        row: 'data-lit:border-outline-variant',
        rowDot: 'in-data-lit:bg-on-surface/12 in-data-lit:text-on-surface',
        bar: 'data-lit:bg-on-surface/60',
      },
    },
    /** The highlighted row breathes while it is still working. */
    loading: {
      true: { rowLines: 'in-data-lit:animate-skeleton-pulse motion-reduce:animate-none' },
    },
  },
  defaultVariants: {
    size: 'md',
    variant: 'plain',
    accent: false,
  },
})
