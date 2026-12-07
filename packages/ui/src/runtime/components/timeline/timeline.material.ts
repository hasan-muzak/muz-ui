import { tv } from '../../utils/tv'

/**
 * Material has none.
 *
 * An event is a grid of three: what is opposite, the line with the circle, and the
 * content. They share the tracks of the list, so all circles and times line up.
 * `--mz-side-*` say on which side of the line the content is. Sides and ends are
 * variables and not `group-*`, because a timeline can be inside an event of another.
 */
export const timelineMaterial = tv({
  slots: {
    root: '@container w-full min-w-0 text-on-surface',
    // Room for the largest circle, as soon as one has something in it.
    list: 'm-0 grid list-none p-0 [--mz-dot-room:0px] has-[>[data-mz-dot=full]]:[--mz-dot-room:var(--mz-dot-full)]',
  },
  variants: {
    orientation: {
      vertical: {},
      horizontal: {
        root: 'overflow-x-auto py-1',
        list: 'auto-cols-[minmax(9rem,1fr)] grid-flow-col grid-rows-[auto_auto_auto]',
      },
    },
    side: {
      start: {},
      end: {},
      both: {},
    },
    size: {
      xs: { root: 'text-[0.6875rem]/4 [--mz-dot-full:1rem] [--mz-dot:0.375rem] [--mz-timeline-gap:1rem]' },
      sm: { root: 'text-[0.6875rem]/4 [--mz-dot-full:1.25rem] [--mz-dot:0.5rem] [--mz-timeline-gap:1.25rem]' },
      md: { root: 'text-sm/5 [--mz-dot-full:1.5rem] [--mz-dot:0.625rem] [--mz-timeline-gap:1.5rem]' },
      lg: { root: 'text-sm/5 [--mz-dot-full:2rem] [--mz-dot:0.75rem] [--mz-timeline-gap:1.75rem]' },
      xl: { root: 'text-base/6 [--mz-dot-full:2.5rem] [--mz-dot:0.875rem] [--mz-timeline-gap:2rem]' },
    },
  },
  compoundVariants: [
    {
      orientation: 'vertical',
      side: 'end',
      class: { list: 'grid-cols-[fit-content(40%)_auto_minmax(0,1fr)]' },
    },
    {
      orientation: 'vertical',
      side: 'start',
      class: { list: 'grid-cols-[minmax(0,1fr)_auto_fit-content(40%)]' },
    },
    {
      orientation: 'vertical',
      side: 'both',
      class: { list: 'grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] @max-md:grid-cols-[0_auto_minmax(0,1fr)]' },
    },
  ],
  defaultVariants: {
    orientation: 'vertical',
    side: 'end',
    size: 'md',
  },
})

export const timelineItemMaterial = tv({
  slots: {
    root: [
      'relative grid min-w-0',
      '[--mz-timeline-lead:0px] not-first:[--mz-timeline-lead:var(--mz-line-inset)] [--mz-timeline-pad:0px] [--mz-timeline-space:max(0px,var(--mz-timeline-gap)-var(--mz-line-inset))] last:[--mz-timeline-space:0px]',
      // The space above a circle is taken from that below the event before.
      // The middle of the circle, from where the event begins.
      '[--mz-timeline-middle:calc(var(--mz-timeline-lead)+var(--mz-timeline-pad)+max(1lh,var(--mz-dot-room))/2)]',
      '[--mz-line-before-show:visible] first:[--mz-line-before-show:hidden] [--mz-line-show:visible] last:[--mz-line-show:hidden]',
      '[--mz-line-before-fade:none] [--mz-line-fade:none]',
      // The line that comes from the event before looks like it.
      '[--mz-line-before:var(--mz-color-outline-variant)] [--mz-line-before-style:solid] [[data-mz-dashed]+&]:[--mz-line-before-style:dashed]',
      '[[data-mz-line=primary]+&]:[--mz-line-before:var(--mz-color-primary)]',
      '[[data-mz-line=secondary]+&]:[--mz-line-before:var(--mz-color-secondary)]',
      '[[data-mz-line=tertiary]+&]:[--mz-line-before:var(--mz-color-tertiary)]',
      '[[data-mz-line=error]+&]:[--mz-line-before:var(--mz-color-error)]',
      '[[data-mz-line=success]+&]:[--mz-line-before:var(--mz-color-success)]',
      '[[data-mz-line=warning]+&]:[--mz-line-before:var(--mz-color-warning)]',
      '[[data-mz-line=info]+&]:[--mz-line-before:var(--mz-color-info)]',
      // Nothing comes from a heading at the top.
      '[[data-mz-heading]:first-child+&]:[--mz-line-before-show:hidden]',
    ],
    rail: 'flex items-center',
    before: 'relative shrink-0 [visibility:var(--mz-line-before-show)] [mask-image:var(--mz-line-before-fade)]',
    beforeLine: 'absolute [border-color:var(--mz-line-before)] [border-style:var(--mz-line-before-style)]',
    after: 'relative flex-1 [visibility:var(--mz-line-show)] [mask-image:var(--mz-line-fade)]',
    line: 'absolute [border-color:var(--mz-line,var(--mz-color-outline-variant))]',
    dot: 'relative flex size-(--mz-dot-own) shrink-0 items-center justify-center rounded-pill',
    spinner: '',
    avatar: '[--mz-avatar:var(--mz-dot-full)]',
    icon: '',
    /** In the circle, when nothing else is. */
    core: 'size-1/2 rounded-[inherit] bg-tone forced-colors:bg-[CanvasText]',
    opposite: 'min-w-0 [text-align:var(--mz-side-opposite-text)] text-on-surface-variant',
    body: 'min-w-0 [text-align:var(--mz-side-text)]',
    content: 'min-w-0',
    head: 'flex min-w-0 items-baseline gap-3 [flex-direction:var(--mz-side-row)]',
    title: 'min-w-0 grow font-medium',
    description: 'text-on-surface-variant',
    time: 'text-[0.6875rem] text-on-surface-variant tabular-nums',
    /** Around the time when it is `top` or `bottom`. */
    timeRow: '',
    /** Around the default slot. */
    extra: 'mt-2',
  },
  variants: {
    orientation: {
      vertical: {
        root: 'col-span-full grid-cols-subgrid',
        rail: 'col-start-2 row-start-1 flex-col',
        before: 'w-px',
        after: 'w-px',
        beforeLine: 'top-0 bottom-(--mz-line-inset) left-0 border-l',
        line: 'top-(--mz-line-inset) bottom-0 left-0 border-l',
        opposite: 'col-start-(--mz-side-opposite) row-start-1 [padding-inline:var(--mz-side-opposite-pad)]',
        body: 'col-start-(--mz-side-content) row-start-1 [padding-inline:var(--mz-side-pad)]',
      },
      horizontal: {
        root: 'row-span-3 grid-rows-subgrid',
        rail: 'row-start-2',
        before: 'h-px',
        after: 'h-px',
        beforeLine: 'start-0 end-(--mz-line-inset) top-0 border-t',
        line: 'start-(--mz-line-inset) end-0 top-0 border-t',
        opposite: 'row-start-(--mz-side-opposite) [align-self:var(--mz-side-opposite-self)] [padding-block:var(--mz-side-opposite-pad)]',
        body: 'row-start-(--mz-side-content) [align-self:var(--mz-side-self)] [padding-block:var(--mz-side-pad)]',
      },
    },
    align: {
      start: {},
      center: { before: 'flex-1' },
    },
    side: {
      'end': {},
      'start': {},
      'alternate': {},
      'alternate-reverse': {},
      /** Always on one side of one that alternates, where there is room for both. */
      'both-start': {},
      'both-end': {},
    },
    variant: {
      plain: {},
      card: {
        root: '[--mz-timeline-pad:0.75rem]',
        content: 'rounded-md border border-outline-variant bg-surface-container-low px-[calc(0.875rem-1px)] py-[calc(0.75rem-1px)] text-start [--mz-side-row:row]',
      },
    },
    size: {
      xs: { time: 'text-[0.625rem]' },
      sm: { time: 'text-[0.625rem]' },
      md: {},
      lg: { time: 'text-xs' },
      xl: { time: 'text-sm' },
    },
    /** What is in the circle: nothing, something, or there is none. */
    kind: {
      empty: { root: '[--mz-dot-own:var(--mz-dot)]' },
      full: { root: '[--mz-dot-own:var(--mz-dot-full)]', dot: '[--mz-icon-size:calc(var(--mz-dot-full)*0.6)]' },
      picture: { root: '[--mz-dot-own:var(--mz-dot-full)]' },
      none: {
        root: '[--mz-dot-own:0px] first:[--mz-line-show:hidden]',
        title: 'text-on-surface-variant',
        beforeLine: 'bottom-0',
        line: 'top-0',
      },
    },
    dotVariant: {
      tonal: {},
      filled: {},
      outlined: {},
    },
    dashed: {
      true: { line: 'border-dashed' },
    },
    /** Something is on the other side of the line. */
    opposed: {
      true: {},
    },
    extendStart: {
      true: { root: 'first:[--mz-line-before-show:visible] first:[--mz-timeline-lead:1.25rem]' },
    },
    extendEnd: {
      true: { root: 'last:[--mz-line-show:visible] last:[--mz-timeline-space:max(var(--mz-timeline-gap),1.25rem)]' },
    },
  },
  compoundVariants: [
    {
      dotVariant: 'tonal',
      kind: 'empty',
      class: { root: '[--mz-dot-own:calc(var(--mz-dot)*1.6)]', dot: 'bg-tone/15' },
    },
    {
      dotVariant: 'tonal',
      kind: 'full',
      class: { dot: 'bg-tone-tint text-on-tone-container forced-colors:border' },
    },
    {
      dotVariant: 'filled',
      kind: ['empty', 'full'],
      class: { dot: 'bg-tone text-on-tone forced-colors:border' },
    },
    {
      dotVariant: 'filled',
      kind: 'empty',
      class: { core: 'size-full' },
    },
    {
      dotVariant: 'outlined',
      kind: 'empty',
      class: { dot: 'border-2 border-tone', core: 'hidden' },
    },
    {
      dotVariant: 'outlined',
      kind: 'full',
      class: { dot: 'border border-tone/40 text-tone' },
    },

    // Which side of a vertical line.
    {
      orientation: 'vertical',
      side: [
        'end',
        'alternate',
        'alternate-reverse',
        'both-start',
        'both-end',
      ],
      class: { root: '[--mz-side-content:3] [--mz-side-opposite-pad:0_0.75rem] [--mz-side-opposite-text:end] [--mz-side-opposite:1] [--mz-side-pad:0.75rem_0] [--mz-side-row:row] [--mz-side-text:start]' },
    },
    {
      orientation: 'vertical',
      side: 'start',
      class: { root: '[--mz-side-content:1] [--mz-side-opposite-pad:0.75rem_0] [--mz-side-opposite-text:start] [--mz-side-opposite:3] [--mz-side-pad:0_0.75rem] [--mz-side-row:row-reverse] [--mz-side-text:end]' },
    },
    {
      orientation: 'vertical',
      side: 'alternate',
      class: { root: '@md:even:[--mz-side-content:1] @md:even:[--mz-side-opposite-pad:0.75rem_0] @md:even:[--mz-side-opposite-text:start] @md:even:[--mz-side-opposite:3] @md:even:[--mz-side-pad:0_0.75rem] @md:even:[--mz-side-row:row-reverse] @md:even:[--mz-side-text:end]' },
    },
    {
      orientation: 'vertical',
      side: 'alternate-reverse',
      class: { root: '@md:odd:[--mz-side-content:1] @md:odd:[--mz-side-opposite-pad:0.75rem_0] @md:odd:[--mz-side-opposite-text:start] @md:odd:[--mz-side-opposite:3] @md:odd:[--mz-side-pad:0_0.75rem] @md:odd:[--mz-side-row:row-reverse] @md:odd:[--mz-side-text:end]' },
    },
    {
      orientation: 'vertical',
      side: 'both-start',
      class: { root: '@md:[--mz-side-content:1] @md:[--mz-side-opposite-pad:0.75rem_0] @md:[--mz-side-opposite-text:start] @md:[--mz-side-opposite:3] @md:[--mz-side-pad:0_0.75rem] @md:[--mz-side-row:row-reverse] @md:[--mz-side-text:end]' },
    },

    // Which side of a horizontal one.
    {
      orientation: 'horizontal',
      side: ['end', 'alternate', 'alternate-reverse'],
      class: { root: '[--mz-side-content:3] [--mz-side-opposite-pad:0_0.5rem] [--mz-side-opposite-self:end] [--mz-side-opposite:1] [--mz-side-pad:0.5rem_0] [--mz-side-self:start]' },
    },
    {
      orientation: 'horizontal',
      side: 'start',
      class: { root: '[--mz-side-content:1] [--mz-side-opposite-pad:0.5rem_0] [--mz-side-opposite-self:start] [--mz-side-opposite:3] [--mz-side-pad:0_0.5rem] [--mz-side-self:end]' },
    },
    {
      orientation: 'horizontal',
      side: 'alternate',
      class: { root: 'even:[--mz-side-content:1] even:[--mz-side-opposite-pad:0.5rem_0] even:[--mz-side-opposite-self:start] even:[--mz-side-opposite:3] even:[--mz-side-pad:0_0.5rem] even:[--mz-side-self:end]' },
    },
    {
      orientation: 'horizontal',
      side: 'alternate-reverse',
      class: { root: 'odd:[--mz-side-content:1] odd:[--mz-side-opposite-pad:0.5rem_0] odd:[--mz-side-opposite-self:start] odd:[--mz-side-opposite:3] odd:[--mz-side-pad:0_0.5rem] odd:[--mz-side-self:end]' },
    },
    {
      orientation: 'horizontal',
      class: { root: '[--mz-side-row:row]' },
    },

    // Beside the first line of the title.
    {
      orientation: 'vertical',
      align: 'start',
      class: {
        before: 'h-[calc(var(--mz-timeline-middle)-var(--mz-dot-own)/2)]',
        opposite: 'pt-[calc(var(--mz-timeline-middle)-1lh/2)]',
        body: 'pt-[calc(var(--mz-timeline-middle)-var(--mz-timeline-pad)-1lh/2)] pb-(--mz-timeline-space)',
      },
    },
    // Half of the space is above, so that the middle stays the middle.
    {
      orientation: 'vertical',
      align: 'center',
      class: {
        root: 'first:-mt-[calc(var(--mz-timeline-gap)/2)] last:-mb-[calc(var(--mz-timeline-gap)/2)]',
        opposite: 'self-center py-[calc(var(--mz-timeline-gap)/2)]',
        body: 'self-center py-[calc(var(--mz-timeline-gap)/2)]',
      },
    },
    {
      orientation: 'vertical',
      align: 'center',
      extendStart: true,
      class: { root: 'first:mt-0' },
    },
    {
      orientation: 'vertical',
      align: 'center',
      extendEnd: true,
      class: { root: 'last:mb-0' },
    },
    {
      orientation: 'horizontal',
      align: 'start',
      class: {
        before: 'w-[calc(var(--mz-timeline-lead)+var(--mz-timeline-pad))]',
        opposite: 'ps-[calc(var(--mz-timeline-lead)+var(--mz-timeline-pad))] pe-(--mz-timeline-space)',
        body: 'ps-(--mz-timeline-lead) pe-(--mz-timeline-space)',
      },
    },
    {
      orientation: 'horizontal',
      align: 'center',
      class: { opposite: 'px-[calc(var(--mz-timeline-gap)/2)] text-center', body: 'px-[calc(var(--mz-timeline-gap)/2)] text-center' },
    },

    // One side only where there is no room, with the time above the title.
    {
      orientation: 'vertical',
      side: [
        'alternate',
        'alternate-reverse',
        'both-start',
        'both-end',
      ],
      opposed: true,
      class: {
        root: '@max-md:[--mz-timeline-pad:0px]',
        rail: '@max-md:row-span-2',
        opposite: '@max-md:col-start-3 @max-md:self-end @max-md:ps-3 @max-md:pe-0 @max-md:pb-0.5 @max-md:text-start',
        body: '@max-md:row-start-2 @max-md:self-start @max-md:pt-0',
      },
    },

    {
      orientation: 'vertical',
      extendStart: true,
      class: { root: 'first:[--mz-line-before-fade:linear-gradient(to_top,black,transparent)]' },
    },
    {
      orientation: 'vertical',
      extendEnd: true,
      class: { root: 'last:[--mz-line-fade:linear-gradient(to_bottom,black,transparent)]' },
    },
    {
      orientation: 'horizontal',
      extendStart: true,
      class: { root: 'first:[--mz-line-before-fade:linear-gradient(to_left,black,transparent)] rtl:first:[--mz-line-before-fade:linear-gradient(to_right,black,transparent)]' },
    },
    {
      orientation: 'horizontal',
      extendEnd: true,
      class: { root: 'last:[--mz-line-fade:linear-gradient(to_right,black,transparent)] rtl:last:[--mz-line-fade:linear-gradient(to_left,black,transparent)]' },
    },
  ],
  defaultVariants: {
    orientation: 'vertical',
    align: 'start',
    side: 'end',
    variant: 'plain',
    size: 'md',
    kind: 'empty',
    dotVariant: 'tonal',
  },
})
