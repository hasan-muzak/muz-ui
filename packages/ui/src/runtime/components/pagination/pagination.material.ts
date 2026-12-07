import { tv } from '../../utils/tv'

/** Material has no pagination. Quiet text with buttons, the current page tonal. */
export const paginationMaterial = tv({
  slots: {
    root: 'flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 text-on-surface-variant tabular-nums',
    sizes: 'flex items-center gap-2',
    select: 'w-auto',
    end: 'ms-auto flex min-w-0 flex-wrap items-center justify-end gap-x-[inherit] gap-y-[inherit]',
    info: 'whitespace-nowrap',
    list: 'm-0 flex list-none items-center p-0',
    item: '',
    // Buttons have no neutral colour: the pages that are not shown are in that of the text.
    page: 'min-w-(--mz-pagination-button) px-1.5 tabular-nums',
    arrow: 'text-on-surface-variant',
    gap: 'inline-flex min-w-(--mz-pagination-button) justify-center select-none',
  },
  variants: {
    current: {
      false: { page: 'text-on-surface-variant' },
    },
    size: {
      xs: { root: 'text-xs/4 [--mz-pagination-button:1.75rem]', list: 'gap-0.5' },
      sm: { root: 'text-xs/4 [--mz-pagination-button:2.25rem]', list: 'gap-0.5' },
      md: { root: 'text-sm/5 [--mz-pagination-button:2.625rem]', list: 'gap-1' },
      lg: { root: 'text-sm/5 [--mz-pagination-button:3rem]', list: 'gap-1' },
      xl: { root: 'text-base/6 [--mz-pagination-button:3.5rem]', list: 'gap-1.5' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
