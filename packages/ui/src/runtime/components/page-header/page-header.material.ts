import { tv } from '../../utils/tv'

/**
 * The top of a page: where it is, what it is called, what can be done on it. Material has no
 * component for it; the title is one step above a card's, the actions are buttons of the
 * controls' size. The actions go below the title when there is no room beside it.
 */
export const pageHeaderMaterial = tv({
  slots: {
    root: 'flex min-w-0 flex-col gap-3 text-on-surface',
    breadcrumb: 'min-w-0',
    main: 'flex min-w-0 flex-wrap items-start gap-x-6 gap-y-3',
    lead: 'flex min-w-0 grow basis-72 items-start gap-3',
    // As high as the title's line, so they stand on it.
    back: '-ms-2 rtl:[&_[data-mz-icon]]:-scale-x-100',
    icon: 'flex shrink-0 items-center justify-center rounded-md bg-tone-container text-on-tone-container',
    text: 'flex min-w-0 grow flex-col gap-1',
    heading: 'flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1',
    title: 'min-w-0 font-medium wrap-break-word',
    meta: 'flex flex-wrap items-center gap-1.5',
    description: 'text-on-surface-variant',
    actions: 'flex shrink-0 flex-wrap items-center gap-2',
    bottom: 'min-w-0',
  },
  variants: {
    size: {
      xs: {
        back: '-my-1.5',
        icon: 'size-7 [--mz-icon-size:1rem]',
        title: 'text-xs/4',
        description: 'text-[0.6875rem]/4',
        actions: '-my-1.5',
      },
      sm: {
        back: '-my-1',
        icon: 'size-9 [--mz-icon-size:1.125rem]',
        title: 'text-sm/5',
        description: 'text-xs/4',
        actions: '-my-1',
      },
      md: {
        back: '-my-1',
        icon: 'size-9 [--mz-icon-size:1.25rem]',
        title: 'text-base/6',
        description: 'text-sm/5',
        actions: '-my-1',
      },
      lg: {
        back: '-my-0.5',
        icon: 'size-11 [--mz-icon-size:1.5rem]',
        title: 'text-xl/7',
        description: 'text-sm/5',
        actions: '-my-0.5',
      },
      xl: {
        back: '-my-2',
        icon: 'size-14 [--mz-icon-size:1.75rem]',
        title: 'text-2xl/8',
        description: 'text-base/6',
        actions: '-my-2',
      },
    },
    divided: {
      true: { root: 'border-b border-outline-variant pb-4' },
    },
  },
})
