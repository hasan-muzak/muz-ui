import { tv } from '../../utils/tv'

/**
 * A page to sign in, sign up and get back in. Material has no such page, so it is made of
 * Material's parts: a card on the page, outlined fields and buttons, a regular headline. Widths
 * are the page's own (container queries), so a page in a box behaves as on a screen that wide.
 */
export const authMaterial = tv({
  slots: {
    root: '@container/auth relative isolate flex w-full flex-col text-start text-on-surface',
    // The layout's own box: the root is the container its queries ask about, so it cannot be the grid.
    frame: 'flex min-h-0 flex-1 flex-col',
    // Its own ground in its own scheme, so a visual of only colour, and the header over it, can be read.
    visual: 'overflow-hidden bg-surface-container-lowest text-on-surface',
    art: [
      'absolute inset-0 bg-surface-container-lowest',
      'bg-[radial-gradient(70%_55%_at_15%_10%,color-mix(in_srgb,var(--mz-color-tertiary)_38%,transparent),transparent),radial-gradient(60%_60%_at_90%_85%,color-mix(in_srgb,var(--mz-color-primary)_30%,transparent),transparent),radial-gradient(45%_40%_at_70%_20%,color-mix(in_srgb,var(--mz-color-info)_22%,transparent),transparent)]',
    ],
    aside: 'relative flex max-w-[30rem] flex-col gap-2 p-10 text-sm text-on-surface-variant',
    pane: 'flex min-w-0 flex-col',
    bar: 'flex shrink-0 items-center justify-between gap-4',
    actions: 'ms-auto flex items-center gap-2',
    brand: 'flex min-w-0 items-center gap-2 text-sm font-medium text-on-surface',
    brandLogo: 'h-6 w-auto shrink-0',
    appName: 'truncate',
    main: 'flex min-w-0 flex-1 flex-col items-center justify-center',
    card: 'flex w-full min-w-0 flex-col gap-6',
    body: 'flex flex-col',
    header: 'flex flex-col gap-1.5',
    mark: 'mb-2 flex size-10 items-center justify-center rounded-full bg-tone-tint text-tone tone-primary [--mz-icon-size:1.25rem]',
    markIcon: '',
    title: 'text-balance text-on-surface outline-none',
    description: 'text-pretty text-on-surface-variant [&_strong]:font-medium [&_strong]:text-on-surface',
    email: '',
    tabs: '',
    providers: 'flex gap-2',
    provider: '',
    logo: 'relative size-(--mz-icon-size,1rem) shrink-0 object-contain',
    form: '',
    row: 'flex flex-wrap items-center justify-between gap-x-4 gap-y-2',
    links: 'flex flex-col gap-2 text-xs text-on-surface-variant',
    link: 'cursor-pointer rounded-xs font-medium text-tone tone-primary underline-offset-4 hover:underline focus-ring disabled:cursor-default disabled:font-normal disabled:text-on-surface-variant disabled:no-underline',
    forgotLink: 'ms-auto text-xs',
    backLink: 'inline-flex items-center gap-1',
    backIcon: '[--mz-icon-size:1rem]',
    consent: '[&_a]:relative [&_a]:z-2 [&_a]:underline [&_a]:underline-offset-2',
    legal: 'text-[0.6875rem] text-pretty text-on-surface-variant [&_a]:underline [&_a]:underline-offset-2 [&_a]:hover:text-on-surface',
    legalLink: '',
    footer: 'shrink-0 text-[0.6875rem] text-on-surface-variant',
    live: 'sr-only',
  },
  variants: {
    layout: {
      card: {
        root: 'min-h-dvh bg-background',
        pane: 'flex-1',
        bar: 'h-16 px-6',
        main: 'px-4 py-8',
        card: 'max-w-[24rem] rounded-2xl bg-surface p-8 shadow-elevation-1 @max-md/auth:max-w-none @max-md/auth:rounded-none @max-md/auth:bg-transparent @max-md/auth:p-2 @max-md/auth:shadow-none',
        footer: 'px-6 py-5 text-center',
      },
      split: {
        root: 'min-h-dvh bg-surface',
        frame: '@3xl/auth:grid @3xl/auth:grid-cols-2',
        visual: 'relative hidden min-h-full @3xl/auth:flex @3xl/auth:flex-col @3xl/auth:justify-end',
        pane: 'flex-1',
        bar: 'h-16 px-6',
        main: 'px-6 py-8',
        card: 'max-w-[22rem]',
        footer: 'px-6 py-5 text-center',
      },
      cover: {
        root: 'min-h-dvh',
        visual: 'absolute inset-0 -z-10 flex flex-col justify-end',
        aside: 'hidden @5xl/auth:flex',
        pane: 'flex-1',
        main: 'px-4 py-10',
        card: 'max-w-[24rem] rounded-2xl bg-surface p-8 shadow-elevation-3 @max-md/auth:p-6',
        bar: 'h-16 px-6',
        footer: 'px-6 py-5 text-center',
      },
      plain: {
        root: '',
        footer: 'text-center',
      },
    },
    /** With `split`, the visual before the form. */
    visualStart: {
      true: { visual: '@3xl/auth:order-first' },
      false: {},
    },
    size: {
      xs: { body: 'gap-3', title: 'text-base/6', description: 'text-xs' },
      sm: { body: 'gap-4', title: 'text-lg/6', description: 'text-xs' },
      md: { body: 'gap-5', title: 'text-xl/7', description: 'text-xs' },
      lg: { body: 'gap-6', title: 'text-2xl/8', description: 'text-sm' },
      xl: { body: 'gap-7', title: 'text-3xl/9', description: 'text-base' },
    },
    align: {
      start: {},
      center: {
        header: 'items-center text-center',
        links: 'items-center text-center',
        legal: 'text-center',
      },
    },
    providerLayout: {
      list: { providers: 'flex-col' },
      grid: { providers: 'flex-wrap', provider: 'min-w-0 flex-[1_1_6.5rem]' },
    },
  },
  compoundVariants: [
    // The box of a card has its own padding; in a split the column is the box.
    {
      layout: 'plain',
      class: { card: 'max-w-none' },
    },
  ],
  defaultVariants: {
    layout: 'card',
    size: 'md',
    align: 'start',
    providerLayout: 'list',
  },
})
