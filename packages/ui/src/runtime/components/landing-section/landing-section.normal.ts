import { tv } from '../../utils/tv'

/**
 * Normal theme. PROVISIONAL until its references arrive; slots and variants match Material.
 * A band of a landing page. Every box that lines up with the rails (the body, the rails
 * column, a background between the rails) is the same box: centred, `--mz-page-margin` from
 * the window's edges at least, as wide as the page plus two 1px rails. So a line and a mark
 * are snapped to the same pixel at every width.
 */
export const landingSectionNormal = tv({
  slots: {
    root: 'relative isolate min-w-0 @container/section',
    background: 'pointer-events-none absolute inset-y-0 inset-x-0',
    body: 'relative mx-auto w-[calc(100%_-_2*var(--mz-page-margin))] max-w-[calc(var(--mz-page-width)_+_2px)] border-x border-transparent px-(--mz-page-gutter)',
    grid: 'grid',
    lines: 'pointer-events-none absolute inset-0 z-1',
    line: 'absolute inset-x-0 h-px bg-(--mz-frame-line)',
    rails: 'absolute inset-y-0 inset-x-0 mx-auto w-[calc(100%_-_2*var(--mz-page-margin))] max-w-[calc(var(--mz-page-width)_+_2px)] border-x border-transparent',
    mark: 'absolute z-1',
    guides: 'pointer-events-none absolute inset-y-0 inset-x-0 mx-auto w-[calc(100%_-_2*var(--mz-page-margin))] max-w-[calc(var(--mz-page-width)_+_2px)] border-x border-transparent',
    guide: 'absolute inset-y-0 hidden w-px bg-(--mz-cell-line,var(--mz-frame-line)) @5xl/section:block',
  },
  variants: {
    look: {
      lined: {},
      plain: {},
      cards: { root: 'py-1.5' },
      contrast: { root: '[--mz-frame-line:var(--mz-color-outline)] [--mz-frame-mark:var(--mz-color-on-surface)]' },
      soft: {},
    },
    pad: {
      none: { body: 'py-0' },
      sm: { body: 'py-[calc(var(--mz-section-pad)*0.5)]' },
      md: { body: 'py-(--mz-section-pad)' },
      lg: { body: 'py-[calc(var(--mz-section-pad)*1.5)]' },
    },
    background: {
      none: {},
      dots: { background: 'pattern-dots mask-[radial-gradient(ellipse_at_top,black_20%,transparent_75%)]' },
      grid: { background: 'pattern-grid mask-[radial-gradient(ellipse_at_top,black_20%,transparent_75%)]' },
      hatch: { background: 'pattern-hatch' },
      glow: { background: 'pattern-glow' },
    },
    backgroundSpan: {
      page: { background: 'mx-auto w-[calc(100%_-_2*var(--mz-page-margin))] max-w-[calc(var(--mz-page-width)_+_2px)]' },
      full: {},
    },
    columns: {
      1: { grid: 'grid-cols-1' },
      2: { grid: 'grid-cols-1 @2xl/section:grid-cols-2' },
      3: { grid: 'grid-cols-1 @2xl/section:grid-cols-2 @5xl/section:grid-cols-3' },
      4: { grid: 'grid-cols-1 @2xl/section:grid-cols-2 @5xl/section:grid-cols-4' },
      5: { grid: 'grid-cols-1 @xl/section:grid-cols-2 @3xl/section:grid-cols-3 @5xl/section:grid-cols-5' },
      6: { grid: 'grid-cols-1 @xl/section:grid-cols-2 @3xl/section:grid-cols-3 @5xl/section:grid-cols-6' },
    },
    /** Lines are drawn: `lined` and `contrast`, unless bare. */
    lined: {
      true: {},
    },
    rails: {
      true: { rails: 'border-(--mz-frame-line)' },
    },
    /** A block with lines of its own: in `lined` they reach the rails. */
    flush: {
      true: {},
    },
    /** The content is one card: `panel` in `cards`, without a grid. */
    panel: {
      true: { body: 'rounded-3xl bg-surface shadow-elevation-1 @3xl/section:px-12' },
    },
    /** Marks in the corners of the cells. */
    mark: {
      plus: { mark: 'frame-mark-plus', grid: 'cell:before:frame-mark-plus cell:after:frame-mark-plus' },
      square: { mark: 'frame-mark-square', grid: 'cell:before:frame-mark-square cell:after:frame-mark-square' },
      dot: { mark: 'frame-mark-dot', grid: 'cell:before:frame-mark-dot cell:after:frame-mark-dot' },
      circle: { mark: 'frame-mark-circle', grid: 'cell:before:frame-mark-circle cell:after:frame-mark-circle' },
      diamond: { mark: 'frame-mark-diamond', grid: 'cell:before:frame-mark-diamond cell:after:frame-mark-diamond' },
      none: {},
    },
    bleed: {
      true: { body: 'w-full max-w-none border-x-0 px-0' },
    },
    /** A band in a scheme of its own paints its own background. */
    band: {
      true: { root: 'bg-background text-on-surface' },
    },
  },
  compoundVariants: [
    {
      flush: true,
      look: 'lined',
      lined: true,
      class: { body: 'px-0' },
    },
    // A dark band of contrast holds the block's lines between the rails, as lined does.
    {
      flush: true,
      look: 'contrast',
      lined: true,
      band: true,
      class: { body: 'px-0' },
    },
    // Cells that touch, with a line after and below each, drawn as a 1px shadow into the gap.
    // A mark at the top-left and the bottom-right corner of every cell reaches every crossing,
    // spans included; the frame's own marks cover the two corners left.
    {
      lined: true,
      columns: [1, 2, 3, 4, 5, 6],
      class: {
        body: 'px-0 py-0 pt-px',
        grid: [
          'gap-px',
          'cell:relative cell:min-w-0 cell:p-[calc(var(--mz-page-gutter)*1.5)] cell:shadow-[1px_0_0_var(--mz-cell-line,var(--mz-frame-line)),0_1px_0_var(--mz-cell-line,var(--mz-frame-line))]',
          // Above the lines layer (z-1), whose rails would cross the marks at the edge.
          'cell:before:pointer-events-none cell:before:absolute cell:before:-top-px cell:before:-left-px cell:before:z-2',
          'cell:after:pointer-events-none cell:after:absolute cell:after:-right-px cell:after:-bottom-px cell:after:z-2',
        ],
      },
    },
    {
      look: 'plain',
      columns: [1, 2, 3, 4, 5, 6],
      class: { grid: 'gap-x-10 gap-y-12 cell:min-w-0' },
    },
    {
      look: 'cards',
      columns: [1, 2, 3, 4, 5, 6],
      class: { grid: 'gap-3 cell:min-w-0 cell:rounded-3xl cell:bg-surface cell:p-8 cell:shadow-elevation-1' },
    },
    {
      look: 'soft',
      columns: [1, 2, 3, 4, 5, 6],
      class: { grid: 'gap-4 cell:min-w-0 cell:rounded-4xl cell:bg-linear-to-b cell:from-tone-tint cell:to-surface cell:p-8 cell:ring-1 cell:ring-tone/10' },
    },
  ],
  defaultVariants: {
    pad: 'md',
    background: 'none',
    backgroundSpan: 'page',
    mark: 'none',
  },
})
