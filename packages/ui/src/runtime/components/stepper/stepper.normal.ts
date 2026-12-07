import { tv } from '../../utils/tv'

/** PROVISIONAL styling until the reference screenshots for this theme arrive. */
export const stepperNormal = tv({
  slots: {
    root: '@container w-full min-w-0 text-on-surface',
    /** The list and the panels beside it, or only a box. */
    layout: '',
    list: 'm-0 flex min-w-0 list-none p-0',
    item: 'relative flex min-w-0',
    step: 'relative flex min-w-0 items-center rounded-md text-start',
    indicator: [
      'relative flex size-(--mz-step) shrink-0 items-center justify-center rounded-pill border border-transparent font-medium tabular-nums',
      'transition-[background-color,border-color,color] motion-200 ease-standard',
    ],
    indicatorIcon: '',
    // As in avatars: the line is cut to the digits, so that they are in the middle.
    number: '[text-box:trim-both_cap_alphabetic] not-supports-[text-box:trim-both_cap_alphabetic]:pt-[0.1em]',
    text: 'flex min-w-0 flex-col',
    label: 'truncate font-medium transition-colors motion-200 ease-standard',
    description: 'text-on-surface-variant',
    connector: '',
    connectorIcon: '',
    /** The part of a line that is done. */
    progress: 'absolute inset-0 bg-tone transition-[scale] motion-300 ease-standard forced-colors:bg-[Highlight]',
    collapse: 'grid transition-[grid-template-rows,visibility] motion-200 ease-standard',
    clip: 'min-h-0 min-w-0 overflow-clip [overflow-clip-margin:0.25rem]',
    panels: 'min-w-0',
    panel: 'min-w-0 focus-visible:outline-none',
  },
  variants: {
    variant: {
      line: { connector: 'relative overflow-hidden bg-outline-variant forced-colors:bg-[GrayText]' },
      arrow: { connector: 'flex shrink-0 items-center text-outline rtl:-scale-x-100' },
      tonal: { step: 'w-full', connector: 'ms-auto flex shrink-0 items-center text-on-surface-variant rtl:-scale-x-100' },
    },
    orientation: {
      horizontal: { list: 'w-full' },
      vertical: { list: 'flex-col', item: 'flex-col' },
    },
    stacked: {
      true: {},
      false: {},
    },
    size: {
      xs: {
        root: '[--mz-icon-size:0.75rem] [--mz-step:1rem]',
        step: 'gap-1 text-[0.6875rem]/4',
        indicator: 'text-[0.5625rem]/3',
        description: 'text-[0.625rem]/4',
      },
      sm: {
        root: '[--mz-icon-size:0.875rem] [--mz-step:1.25rem]',
        step: 'gap-1.5 text-[0.6875rem]/4',
        indicator: 'text-[0.625rem]/4',
        description: 'text-[0.625rem]/4',
      },
      md: {
        root: '[--mz-icon-size:1rem] [--mz-step:1.5rem]',
        step: 'gap-2 text-sm/5',
        indicator: 'text-[0.6875rem]/4',
        description: 'text-[0.6875rem]/4',
      },
      lg: {
        root: '[--mz-icon-size:1.25rem] [--mz-step:2.25rem]',
        step: 'gap-2.5 text-sm/5',
        indicator: 'text-sm/5',
        description: 'text-xs/4',
      },
      xl: {
        root: '[--mz-icon-size:1.5rem] [--mz-step:2.75rem]',
        step: 'gap-3 text-base/6',
        indicator: 'text-base/6',
        description: 'text-sm/5',
      },
    },
    state: {
      complete: { indicator: 'bg-tone text-on-tone', progress: 'scale-100' },
      active: { indicator: 'bg-tone text-on-tone forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:forced-color-adjust-none' },
      upcoming: { indicator: 'border-outline-variant text-on-surface-variant', label: 'font-normal text-on-surface-variant' },
      error: { indicator: 'bg-tone text-on-tone', label: 'text-tone', description: 'text-tone' },
    },
    /** The one that is open, whatever its state. */
    current: {
      true: {},
      false: {},
    },
    pressable: {
      true: { step: 'cursor-pointer focus-ring disabled:cursor-default' },
    },
    disabled: {
      true: { step: 'opacity-38' },
    },
    /** Too many to show every text on a small screen. */
    many: {
      true: {},
    },
  },
  compoundVariants: [
    // Room around the content for the outline and the state layer, which takes none itself.
    {
      variant: ['line', 'arrow'],
      class: { step: '-m-1 p-1 pe-2' },
    },

    {
      variant: 'line',
      orientation: 'horizontal',
      stacked: false,
      class: { list: 'items-center gap-3', item: 'items-center gap-3 not-last:grow', connector: 'h-px min-w-4 grow' },
    },
    {
      variant: 'line',
      orientation: 'horizontal',
      stacked: false,
      many: true,
      current: false,
      class: { text: '@max-lg:sr-only', step: '@max-lg:pe-1' },
    },
    {
      variant: 'line',
      orientation: 'horizontal',
      stacked: true,
      class: {
        item: 'flex-1 flex-col items-center',
        step: 'mx-0 max-w-full flex-col px-2 text-center',
        text: 'items-center',
        label: 'max-w-full whitespace-normal',
        // From circle to circle.
        connector: 'pointer-events-none absolute z-1 start-[calc(50%+var(--mz-step)/2+0.375rem)] -end-[calc(50%-var(--mz-step)/2-0.375rem)] top-[calc(var(--mz-step)/2)] h-px',
      },
    },
    {
      variant: 'line',
      orientation: 'horizontal',
      class: { progress: 'origin-left rtl:origin-right' },
    },
    {
      variant: 'line',
      orientation: 'horizontal',
      state: ['active', 'upcoming', 'error'],
      class: { progress: 'scale-x-0' },
    },
    {
      variant: 'line',
      orientation: 'vertical',
      class: {
        item: 'not-last:pb-6',
        // The first line of the text is beside the circle, however long the rest is.
        step: 'max-w-[calc(100%+0.5rem)] items-start self-start',
        text: 'pt-[calc((var(--mz-step)-1lh)/2)]',
        connector: 'absolute start-[calc(var(--mz-step)/2-0.5px)] top-[calc(var(--mz-step)+0.375rem)] bottom-1.5 w-px',
        progress: 'origin-top',
        panel: 'ps-[calc(var(--mz-step)+0.5rem)]',
      },
    },
    {
      variant: 'line',
      orientation: 'vertical',
      state: ['active', 'upcoming', 'error'],
      class: { progress: 'scale-y-0' },
    },

    {
      variant: 'arrow',
      orientation: 'horizontal',
      class: { list: 'flex-wrap gap-x-3 gap-y-2', item: 'items-center gap-3' },
    },
    {
      variant: 'arrow',
      orientation: 'vertical',
      class: { list: 'gap-3', step: 'w-[calc(100%+0.5rem)]', connector: 'ms-auto' },
    },

    {
      variant: 'tonal',
      orientation: 'horizontal',
      class: { list: 'gap-2 @max-lg:flex-wrap', item: 'min-w-32 flex-1' },
    },
    {
      variant: 'tonal',
      orientation: 'vertical',
      class: { list: 'gap-2' },
    },
    {
      variant: 'tonal',
      size: 'xs',
      class: { step: 'p-1 pe-1.5' },
    },
    {
      variant: 'tonal',
      size: 'sm',
      class: { step: 'p-1.5 pe-2' },
    },
    {
      variant: 'tonal',
      size: 'md',
      class: { step: 'p-2 pe-2.5' },
    },
    {
      variant: 'tonal',
      size: 'lg',
      class: { step: 'p-2.5 pe-3' },
    },
    {
      variant: 'tonal',
      size: 'xl',
      class: { step: 'p-3 pe-3.5' },
    },
    {
      variant: 'tonal',
      current: false,
      class: { step: 'bg-on-surface/4 forced-colors:border' },
    },
    {
      variant: 'tonal',
      current: true,
      class: { step: 'bg-tone-tint forced-colors:border-2 forced-colors:border-[Highlight]' },
    },
  ],
  defaultVariants: {
    variant: 'line',
    orientation: 'horizontal',
    size: 'md',
  },
})
