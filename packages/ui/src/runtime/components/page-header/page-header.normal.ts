import { tv } from '../../utils/tv'

/** The top of a page. Provisional, as all of the Normal theme: a semibold title and a tinted icon box. */
export const pageHeaderNormal = tv({
  slots: {
    root: 'flex min-w-0 flex-col gap-3 text-on-surface',
    breadcrumb: 'min-w-0',
    main: 'flex min-w-0 flex-wrap items-start gap-x-6 gap-y-3',
    lead: 'flex min-w-0 grow basis-72 items-start gap-3',
    back: '-ms-2 rtl:[&_[data-mz-icon]]:-scale-x-100',
    icon: 'flex shrink-0 items-center justify-center rounded-sm bg-tone-tint text-tone',
    text: 'flex min-w-0 grow flex-col gap-1',
    heading: 'flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1',
    title: 'min-w-0 font-semibold wrap-break-word',
    meta: 'flex flex-wrap items-center gap-1.5',
    description: 'text-on-surface-variant',
    actions: 'flex shrink-0 flex-wrap items-center gap-2',
    bottom: 'min-w-0',
  },
  variants: {
    size: {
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
    },
    divided: {
      true: { root: 'border-b border-outline-variant pb-4' },
    },
  },
})
