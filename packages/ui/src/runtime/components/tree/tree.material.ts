import { tv } from '../../utils/tv'

/**
 * Material 3 tree: the rows of a list, one under the other, each moved in by its depth.
 * The sizes are the list's, so a tree sits next to a list without a seam.
 *
 * `--mz-tree-*` are the measures that the depth and the guides need: the padding of a row,
 * the gap after the arrow and how deep the row is.
 */
export const treeMaterial = tv({
  slots: {
    root: 'flex w-full min-w-0 flex-col text-start text-on-surface',
    tree: 'relative flex min-h-0 min-w-0 flex-col gap-0.5 p-2 outline-none',
    row: [
      'group/row relative flex min-w-0 cursor-pointer items-center rounded-sm text-on-surface outline-none select-none',
      'focus-ring [--mz-focus-ring-offset:calc(var(--mz-focus-ring-width)*-1)]',
      'ps-[calc(var(--mz-tree-padding)+var(--mz-tree-depth,0)*(var(--mz-icon-size)+var(--mz-tree-gap)))] pe-(--mz-tree-padding)',
      'transition-[background-color,color] motion-150 ease-standard',
      'current:bg-row-selected current:text-tone',
      'data-disabled:cursor-default data-disabled:text-on-surface/38',
      'forced-colors:current:bg-[Highlight] forced-colors:current:text-[HighlightText] forced-colors:current:forced-color-adjust-none forced-colors:data-disabled:text-[GrayText]',
    ],
    guide: 'pointer-events-none absolute inset-y-0 border-s border-on-surface/5',
    toggle: 'relative flex w-(--mz-icon-size) shrink-0 items-center justify-center self-stretch text-on-surface-variant forced-colors:text-inherit group-data-disabled/row:text-inherit',
    toggleIcon: 'transition-[rotate] motion-200 ease-standard group-data-expanded/row:rotate-90 rtl:-scale-x-100 rtl:group-data-expanded/row:-rotate-90',
    checkbox: 'relative shrink-0',
    icon: 'shrink-0 text-on-surface-variant forced-colors:text-inherit group-current/row:text-inherit group-data-disabled/row:text-inherit',
    label: 'min-w-0 grow truncate',
    badge: 'shrink-0 ps-2 text-[0.6875rem]/4 text-on-surface-variant tabular-nums forced-colors:text-inherit group-data-disabled/row:text-inherit',
    trailing: 'flex shrink-0 items-center gap-1.5 ps-2 text-[0.6875rem]/4 text-on-surface-variant forced-colors:text-inherit group-data-disabled/row:text-inherit',
    actions: 'relative flex shrink-0 items-center gap-0.5 opacity-0 group-hover/row:opacity-100 group-focus-visible/row:opacity-100 focus-within:opacity-100 pointer-coarse:opacity-100',
    error: 'flex shrink-0 items-center gap-1 ps-2 text-error',
    errorIcon: 'shrink-0',
    errorText: 'truncate text-[0.6875rem]/4',
    retry: 'relative shrink-0',
    empty: 'px-4 py-6 text-center text-sm/5 text-on-surface-variant',
  },
  variants: {
    size: {
      xs: { row: 'min-h-6 gap-(--mz-tree-gap) py-0.5 text-xs/4 [--mz-icon-size:0.875rem] [--mz-tree-gap:0.375rem] [--mz-tree-padding:0.375rem]' },
      sm: { row: 'min-h-7 gap-(--mz-tree-gap) py-1 text-xs/4 [--mz-icon-size:1rem] [--mz-tree-gap:0.5rem] [--mz-tree-padding:0.5rem]' },
      md: { row: 'min-h-11 gap-(--mz-tree-gap) py-2 text-sm/5 [--mz-icon-size:1.125rem] [--mz-tree-gap:0.625rem] [--mz-tree-padding:0.625rem]' },
      lg: {
        row: 'min-h-11 gap-(--mz-tree-gap) py-2 text-sm/5 [--mz-icon-size:1.25rem] [--mz-tree-gap:0.75rem] [--mz-tree-padding:0.75rem]',
        badge: 'text-xs/4',
        trailing: 'text-xs/4',
        errorText: 'text-xs/4',
      },
      xl: {
        row: 'min-h-14 gap-(--mz-tree-gap) py-3 text-base/6 [--mz-icon-size:1.5rem] [--mz-tree-gap:1rem] [--mz-tree-padding:1rem]',
        badge: 'text-sm/5',
        trailing: 'text-sm/5',
        errorText: 'text-sm/5',
      },
    },
    // Every row as tall as the others, where they are placed by script.
    virtual: {
      true: { tree: 'block overflow-auto', row: 'w-full' },
    },
  },
  compoundVariants: [
    {
      virtual: true,
      size: 'xs',
      class: { row: 'h-6' },
    },
    {
      virtual: true,
      size: 'sm',
      class: { row: 'h-7' },
    },
    {
      virtual: true,
      size: ['md', 'lg'],
      class: { row: 'h-11' },
    },
    {
      virtual: true,
      size: 'xl',
      class: { row: 'h-14' },
    },
  ],
  defaultVariants: {
    size: 'md',
  },
})
