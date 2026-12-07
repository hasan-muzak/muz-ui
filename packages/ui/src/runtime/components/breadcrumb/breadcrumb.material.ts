import { tv } from '../../utils/tv'

/** Material has no breadcrumb. This is quiet text, with the page in the colour of a title. */
export const breadcrumbMaterial = tv({
  slots: {
    root: 'min-w-0 text-on-surface-variant',
    list: 'm-0 flex min-w-0 list-none flex-wrap items-center p-0',
    item: 'inline-flex max-w-full min-w-0 items-center',
    link: [
      'inline-flex min-w-0 items-center rounded-xs focus-ring transition-colors motion-150 ease-standard',
      'underline decoration-transparent underline-offset-4 [a&]:hover:text-on-surface [a&]:hover:decoration-current',
      'aria-[current=page]:font-medium aria-[current=page]:text-on-surface',
    ],
    icon: 'shrink-0',
    label: 'truncate',
    separator: 'flex shrink-0 items-center justify-center text-outline select-none rtl:-scale-x-100',
    separatorIcon: '',
    more: 'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xs focus-ring hover:text-on-surface',
    moreIcon: '',
  },
  variants: {
    size: {
      xs: {
        root: 'text-[0.6875rem]/4 [--mz-icon-size:0.75rem]',
        list: 'gap-0.5',
        item: 'gap-0.5',
        link: 'gap-0.5',
        more: 'h-4 w-4',
      },
      sm: {
        root: 'text-[0.6875rem]/4 [--mz-icon-size:0.875rem]',
        list: 'gap-1',
        item: 'gap-1',
        link: 'gap-1',
        more: 'h-4 w-5',
      },
      md: {
        root: 'text-sm/5 [--mz-icon-size:1rem]',
        list: 'gap-1.5',
        item: 'gap-1.5',
        link: 'gap-1.5',
        more: 'h-5 w-6',
      },
      lg: {
        root: 'text-sm/5 [--mz-icon-size:1.125rem]',
        list: 'gap-2',
        item: 'gap-2',
        link: 'gap-1.5',
        more: 'h-6 w-7',
      },
      xl: {
        root: 'text-base/6 [--mz-icon-size:1.25rem]',
        list: 'gap-2.5',
        item: 'gap-2.5',
        link: 'gap-2',
        more: 'h-7 w-8',
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
