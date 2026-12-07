import { tv } from '../../utils/tv'

/** Text does not get in the way of the button behind it. What can be used itself does. */
const THROUGH = 'pointer-events-none [&_:is(a,button,input,select,textarea,label,summary,[tabindex])]:pointer-events-auto'

/**
 * Material's card, and around it what dashboards need: a tray, sections and a frame.
 *
 * From the outside in: root, main, fold, panel, body. The box is the root in `plain`
 * and the panel in the other layouts. Space above the content belongs to the content,
 * so a header does not have to know what follows.
 */
export const cardMaterial = tv({
  slots: {
    root: [
      'relative flex min-w-0 flex-col rounded-md text-start text-on-surface',
      '[--mz-card-active:0_0_#0000] [--mz-card-frame:0_0_#0000] [--tw-ring-shadow:var(--mz-card-active),var(--mz-card-frame)]',
    ],
    /** The button or link behind everything. */
    // In forced colours the unused focus ring is not transparent, and would hide the lines of a joined group.
    /** Inside the box, round as it is, handing its settings down. */
    wrapper: 'rounded-[inherit]',
    cover: 'absolute inset-0 forced-colors:not-focus-visible:outline-none cursor-pointer rounded-[inherit] focus-ring [--mz-focus-ring-offset:calc(var(--mz-focus-ring-width)*-1)] data-disabled:cursor-default',
    loader: 'absolute inset-x-0 top-0 z-1',
    media: 'relative min-w-0 shrink-0 [&>:is(img,video)]:block [&>:is(img,video)]:w-full [&>:is(img,video)]:object-cover',
    main: 'relative flex min-w-0 grow flex-col rounded-[inherit]',
    header: 'relative flex min-w-0 items-start gap-2 rounded-t-[inherit] px-(--mz-card-pad) pt-(--mz-card-pad) last:pb-(--mz-card-pad)',
    icon: 'relative flex h-[1lh] shrink-0 items-center text-on-surface-variant',
    iconSymbol: '',
    text: 'relative min-w-0 grow wrap-break-word',
    title: '',
    /** The button with the `info` icon, after the title. */
    info: 'relative ms-1 inline-flex size-4 cursor-help items-center justify-center rounded-pill align-[-0.1875rem] text-on-surface-variant outline-none focus-ring hover:text-on-surface [--mz-icon-size:0.875rem]',
    infoSymbol: '',
    description: 'text-on-surface-variant',
    // As tall as a line of the title, whatever is in it.
    actions: 'relative my-[calc((1lh-1.75rem)/2)] flex min-h-7 shrink-0 items-center gap-1 [--mz-button-bleed:-0.375rem]',
    arrow: 'my-[calc((1lh-var(--mz-icon-size))/2)] shrink-0 text-on-surface-variant transition-[rotate] motion-200 ease-standard',
    fold: 'flex min-w-0 grow flex-col',
    inner: 'flex min-w-0 grow flex-col',
    panel: 'relative flex min-w-0 grow flex-col',
    // A part marked `data-mz-fill` (an empty chart) takes the height the card has left.
    body: 'min-w-0 grow p-(--mz-card-pad) wrap-break-word [--mz-card-first-line:0px] has-[>[data-mz-card-section]]:p-0 has-[>[data-mz-fill]]:flex has-[>[data-mz-fill]]:flex-col',
    footer: 'flex min-w-0 flex-wrap items-center gap-2 px-(--mz-card-pad) pb-(--mz-card-pad) first:pt-(--mz-card-gap)',
  },
  variants: {
    variant: {
      outlined: {},
      elevated: {},
      filled: {},
      tonal: {},
    },
    layout: {
      plain: { root: 'overflow-clip border' },
      layered: {
        root: 'border border-outline-variant bg-surface-container-low',
        header: 'py-[calc(var(--mz-card-pad)*0.625)] last:pb-[calc(var(--mz-card-pad)*0.625)]',
        // Its edge lies on that of the tray.
        fold: '-mx-px last:-mb-px',
        panel: 'overflow-clip rounded-md border',
        footer: 'px-[calc(var(--mz-card-pad)+1px)] py-[calc(var(--mz-card-pad)*0.625)] text-on-surface-variant',
      },
      outside: {
        // The header is not in the box, so what marks it goes around the panel.
        root: '[--tw-ring-shadow:var(--mz-card-frame)]',
        header: 'pt-0 pb-2 last:pb-0',
        panel: '[--tw-ring-shadow:var(--mz-card-active)] overflow-clip rounded-md border',
        footer: 'pt-2 pb-0 text-on-surface-variant',
      },
    },
    size: {
      xs: {
        root: 'text-[0.6875rem]/4 [--mz-card-gap:0.375rem] [--mz-card-pad:0.5rem] [--mz-icon-size:0.875rem]',
        header: 'text-xs/4',
        description: 'text-[0.6875rem]/4',
      },
      sm: {
        root: 'text-xs/4 [--mz-card-gap:0.5rem] [--mz-card-pad:0.75rem] [--mz-icon-size:1rem]',
        header: 'text-xs/4',
        description: 'text-[0.6875rem]/4',
      },
      md: {
        root: 'text-sm/5 [--mz-card-gap:0.75rem] [--mz-card-pad:1rem] [--mz-icon-size:1.125rem]',
        header: 'text-sm/5',
        description: 'text-sm/5',
      },
      lg: {
        root: 'text-sm/5 [--mz-card-gap:1rem] [--mz-card-pad:1.25rem] [--mz-icon-size:1.25rem]',
        header: 'text-base/6',
        description: 'text-sm/5',
      },
      xl: {
        root: 'text-base/6 [--mz-card-gap:1.25rem] [--mz-card-pad:1.5rem] [--mz-icon-size:1.5rem]',
        header: 'text-lg/7',
        description: 'text-base/6',
      },
    },
    titleVariant: {
      title: { title: 'font-medium' },
      label: { title: 'font-medium text-on-surface-variant' },
    },
    /** There is media below the header and nothing in between. */
    bare: {
      true: { header: 'pb-(--mz-card-gap)' },
    },
    /** A header is above the content, in the same box and without a line. */
    headed: {
      true: {},
      false: {},
    },
    divided: {
      true: {},
    },
    flush: {
      true: { body: 'p-0 [--mz-list-block:0px] [--mz-list-inset:var(--mz-card-pad)]' },
    },
    framed: {
      true: { root: 'm-1.5 [--mz-card-frame:0_0_0_5px_var(--mz-color-surface-container-low),0_0_0_6px_var(--mz-color-outline-variant)]' },
    },
    active: {
      true: { root: '[--mz-card-active:0_0_0_1px_var(--mz-tone)]' },
    },
    media: {
      top: {},
      bottom: {},
      start: {},
      end: { media: 'order-last' },
    },
    /** Without a button behind it nothing has to let the pointer through. */
    pressable: {
      true: { main: THROUGH, media: THROUGH },
    },
    collapsible: {
      true: {
        header: `transition-[padding] motion-200 ease-standard ${THROUGH}`,
        fold: 'grid flex-none transition-[grid-template-rows,visibility] motion-200 ease-standard',
        inner: 'min-h-0 overflow-clip',
      },
    },
    open: {
      true: {},
      false: {},
    },
    disabled: {
      true: { root: 'opacity-50' },
    },
    /** In one box with others. */
    joined: {
      true: {},
    },
  },
  compoundVariants: [
    {
      size: ['xs', 'sm'],
      titleVariant: 'label',
      layout: 'plain',
      class: { root: '[--mz-card-gap:0.25rem]', header: 'text-[0.6875rem]/4' },
    },
    {
      size: 'md',
      titleVariant: 'label',
      layout: 'plain',
      class: { root: '[--mz-card-gap:0.375rem]', header: 'text-sm/5' },
    },
    {
      size: 'lg',
      titleVariant: 'label',
      layout: 'plain',
      class: { root: '[--mz-card-gap:0.5rem]', header: 'text-sm/5' },
    },
    {
      size: 'lg',
      titleVariant: 'label',
      layout: ['layered', 'outside'],
      class: { header: 'text-sm/5' },
    },
    {
      size: 'xl',
      titleVariant: 'label',
      layout: 'plain',
      class: { root: '[--mz-card-gap:0.625rem]', header: 'text-base/6' },
    },
    {
      size: 'xl',
      titleVariant: 'label',
      layout: ['layered', 'outside'],
      class: { header: 'text-base/6' },
    },
    {
      size: 'md',
      layout: 'outside',
      class: { header: 'text-sm/5' },
    },

    // The box.
    {
      variant: 'outlined',
      layout: 'plain',
      class: { root: 'border-outline-variant bg-surface shadow-none [--mz-card-bg:var(--mz-color-surface)]' },
    },
    {
      variant: 'elevated',
      layout: 'plain',
      class: { root: 'border-transparent bg-surface-container-low shadow-elevation-1 [--mz-card-bg:var(--mz-color-surface-container-low)]' },
    },
    {
      variant: 'filled',
      layout: 'plain',
      class: { root: 'border-transparent bg-surface-container-highest shadow-none [--mz-card-bg:var(--mz-color-surface-container-highest)]' },
    },
    {
      variant: 'tonal',
      layout: 'plain',
      class: { root: 'border-transparent bg-tone-tint shadow-none [--mz-card-bg:color-mix(in_srgb,var(--mz-tone)_var(--mz-tint-opacity),var(--mz-color-surface))]' },
    },
    {
      variant: 'outlined',
      layout: ['layered', 'outside'],
      class: { panel: 'border-outline-variant bg-surface shadow-none [--mz-card-bg:var(--mz-color-surface)]' },
    },
    {
      variant: 'elevated',
      layout: ['layered', 'outside'],
      class: { panel: 'border-transparent bg-surface-container-low shadow-elevation-1 [--mz-card-bg:var(--mz-color-surface-container-low)]' },
    },
    {
      variant: 'filled',
      layout: ['layered', 'outside'],
      class: { panel: 'border-transparent bg-surface-container-highest shadow-none [--mz-card-bg:var(--mz-color-surface-container-highest)]' },
    },
    {
      variant: 'tonal',
      layout: ['layered', 'outside'],
      class: { panel: 'border-transparent bg-tone-tint shadow-none [--mz-card-bg:color-mix(in_srgb,var(--mz-tone)_var(--mz-tint-opacity),var(--mz-color-surface))]' },
    },
    {
      layout: ['layered', 'outside'],
      class: { root: 'shadow-none' },
    },
    {
      active: true,
      layout: ['plain', 'layered'],
      class: { root: 'border-tone forced-colors:outline-2 forced-colors:-outline-offset-2 forced-colors:outline-[Highlight]' },
    },
    {
      active: true,
      layout: 'outside',
      class: { panel: 'border-tone forced-colors:outline-2 forced-colors:-outline-offset-2 forced-colors:outline-[Highlight]' },
    },

    // What is above and below the content.
    {
      headed: true,
      class: { body: 'pt-(--mz-card-gap) [--mz-card-first-line:1px] has-[>[data-mz-card-section]]:pt-(--mz-card-pad)' },
    },
    {
      divided: true,
      layout: 'plain',
      class: { header: 'border-b border-outline-variant pb-(--mz-card-pad) last:border-b-0', footer: 'border-t border-outline-variant pt-(--mz-card-gap) pb-(--mz-card-gap) first:border-t-0' },
    },
    {
      flush: true,
      layout: 'plain',
      class: { footer: 'border-t border-outline-variant pt-(--mz-card-gap) pb-(--mz-card-gap)' },
    },
    {
      layout: 'plain',
      class: { footer: '[:has(>div>[data-mz-card-section])+&]:border-t [:has(>div>[data-mz-card-section])+&]:border-outline-variant [:has(>div>[data-mz-card-section])+&]:py-(--mz-card-gap)' },
    },

    // Beside the content, and above it when it does not fit.
    {
      media: ['start', 'end'],
      layout: 'plain',
      class: { root: 'flex-row flex-wrap', main: 'grow-[999] basis-40', header: 'last:my-auto' },
    },
    {
      media: ['start', 'end'],
      layout: ['layered', 'outside'],
      class: { panel: 'flex-row flex-wrap', body: 'grow-[999] basis-40' },
    },
    {
      media: ['start', 'end'],
      class: { media: 'min-h-24 shrink grow basis-(--mz-card-media) [&>:is(img,video)]:h-full' },
    },

    {
      collapsible: true,
      open: true,
      class: { fold: 'grid-rows-[1fr]', arrow: 'rotate-180' },
    },
    {
      collapsible: true,
      open: false,
      class: { fold: 'invisible grid-rows-[0fr]' },
    },
    {
      collapsible: true,
      open: false,
      layout: 'plain',
      class: { header: 'border-transparent pb-(--mz-card-pad)' },
    },
    {
      collapsible: true,
      open: false,
      layout: 'layered',
      class: { header: 'rounded-[inherit]' },
    },

    // The line at the end of each lies on the next one, or outside of what the group shows. A
    // shadow and not a border: it begins where the cell ends, which is where the group cuts off,
    // so no zoom rounds a sliver of it back in. Forced colours have no shadows.
    {
      joined: true,
      class: { root: 'rounded-none border-0 bg-transparent shadow-[1px_0_0_0_var(--mz-color-outline-variant),0_1px_0_0_var(--mz-color-outline-variant)] forced-colors:-me-px forced-colors:-mb-px forced-colors:border-e forced-colors:border-b' },
    },
    {
      joined: true,
      active: true,
      class: { root: 'z-1 outline-2 -outline-offset-2 outline-tone forced-colors:outline-[Highlight] [--mz-card-active:0_0_#0000]' },
    },
    {
      joined: true,
      variant: 'tonal',
      class: { root: 'bg-tone-tint' },
    },
  ],
  defaultVariants: {
    variant: 'outlined',
    layout: 'plain',
    size: 'md',
    titleVariant: 'title',
  },
})

export const cardSectionMaterial = tv({
  slots: {
    root: 'min-w-0 border-t border-outline-variant py-(--mz-card-pad) wrap-break-word first:border-t-(length:--mz-card-first-line)',
    header: 'flex min-w-0 items-start gap-2 px-(--mz-card-pad)',
    text: 'min-w-0 grow',
    title: 'font-medium',
    description: 'text-on-surface-variant',
    actions: 'my-[calc((1lh-1.75rem)/2)] flex min-h-7 shrink-0 items-center gap-1 [--mz-button-bleed:-0.375rem]',
    body: 'min-w-0 px-(--mz-card-pad) not-first:mt-(--mz-card-gap)',
  },
  variants: {
    size: {
      xs: { header: 'text-xs/4', description: 'text-[0.6875rem]/4' },
      sm: { header: 'text-xs/4', description: 'text-[0.6875rem]/4' },
      md: { header: 'text-sm/5', description: 'text-sm/5' },
      lg: { header: 'text-base/6', description: 'text-sm/5' },
      xl: { header: 'text-lg/7', description: 'text-base/6' },
    },
    flush: {
      true: { root: 'pb-0 [&:not(:has(>div+div))]:pt-0', body: 'px-0 [--mz-list-block:0px] [--mz-list-inset:var(--mz-card-pad)]' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

export const cardGroupMaterial = tv({
  base: 'm-0 grid min-w-0 list-none p-0',
  variants: {
    variant: {
      outlined: '',
      elevated: '',
      filled: '',
      tonal: '',
    },
    joined: {
      true: 'overflow-clip rounded-md border',
    },
  },
  compoundVariants: [
    {
      joined: true,
      variant: ['outlined', 'tonal'],
      class: 'border-outline-variant bg-surface shadow-none [--mz-card-bg:var(--mz-color-surface)]',
    },
    { joined: true, variant: 'elevated', class: 'border-transparent bg-surface-container-low shadow-elevation-1 [--mz-card-bg:var(--mz-color-surface-container-low)]' },
    { joined: true, variant: 'filled', class: 'border-transparent bg-surface-container-highest shadow-none [--mz-card-bg:var(--mz-color-surface-container-highest)]' },
  ],
})
