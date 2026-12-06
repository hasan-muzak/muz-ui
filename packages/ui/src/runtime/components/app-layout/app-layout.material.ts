import { tv } from '../../utils/tv'

/**
 * The frame of an app: navigation, a header, the content and a footer. On a wide layout the
 * navigation is beside the rest; on a narrow one it is Material's modal navigation drawer.
 * Widths are the layout's own (container queries), so a layout in a box behaves as on a
 * screen of that width. `inset` is Material's panes: the content raised from the window.
 */
export const appLayoutMaterial = tv({
  slots: {
    root: '@container/app relative flex h-dvh min-h-0 w-full flex-col overflow-hidden text-start text-on-surface',
    skip: 'sr-only rounded-sm bg-inverse-surface px-3 py-2 text-xs/4 text-inverse-on-surface focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus-ring',
    frame: 'flex min-h-0 grow',
    navigation: 'min-h-0 shrink-0',
    column: 'flex min-w-0 grow flex-col',
    pane: 'flex min-h-0 grow flex-col',
    header: 'shrink-0',
    main: 'min-h-0 grow overflow-y-auto overscroll-contain outline-none',
    footer: 'shrink-0',
  },
  variants: {
    variant: {
      bordered: {
        root: 'bg-pane [--mz-card-bg:var(--mz-pane)]',
        navigation: 'border-e border-outline-variant bg-app [--mz-card-bg:var(--mz-app)]',
        header: 'border-b border-outline-variant',
        footer: 'border-t border-outline-variant',
      },
      inset: { root: 'bg-app [--mz-card-bg:var(--mz-app)]', pane: 'overflow-hidden bg-pane [--mz-card-bg:var(--mz-pane)]' },
      plain: { root: 'bg-pane [--mz-card-bg:var(--mz-pane)]', navigation: 'bg-app [--mz-card-bg:var(--mz-app)]' },
    },
    breakpoint: {
      md: {},
      lg: {},
      xl: {},
    },
    // Without a navigation the pane keeps its distance from the start too.
    hasNavigation: {
      true: {},
      false: {},
    },
  },
  compoundVariants: [
    // A pane with a margin on a wide layout; the whole screen on a narrow one, as an app on a phone.
    {
      variant: 'inset',
      breakpoint: 'md',
      class: { pane: '@3xl/app:my-2 @3xl/app:me-2 @3xl/app:rounded-lg' },
    },
    {
      variant: 'inset',
      breakpoint: 'lg',
      class: { pane: '@5xl/app:my-2 @5xl/app:me-2 @5xl/app:rounded-lg' },
    },
    {
      variant: 'inset',
      breakpoint: 'xl',
      class: { pane: '@7xl/app:my-2 @7xl/app:me-2 @7xl/app:rounded-lg' },
    },
    {
      variant: 'inset',
      breakpoint: 'md',
      hasNavigation: false,
      class: { pane: '@3xl/app:ms-2' },
    },
    {
      variant: 'inset',
      breakpoint: 'lg',
      hasNavigation: false,
      class: { pane: '@5xl/app:ms-2' },
    },
    {
      variant: 'inset',
      breakpoint: 'xl',
      hasNavigation: false,
      class: { pane: '@7xl/app:ms-2' },
    },
  ],
})
