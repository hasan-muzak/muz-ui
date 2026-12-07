import { tv } from '../../utils/tv'

/**
 * Material sortable list: rows on a low container, a row lifted to the third elevation
 * while it is dragged, and a dashed outline where it will land.
 * Row heights and text follow the list's sizes.
 */
export const sortableListMaterial = tv({
  slots: {
    root: 'relative min-w-0 data-dragging:select-none',
    items: 'relative flex min-w-0 flex-col gap-1 data-empty:min-h-11 data-empty:rounded-sm data-empty:border data-empty:border-dashed data-empty:border-outline-variant',
    item: [
      'group/sort relative flex min-w-0 items-center rounded-sm bg-surface-container-low text-on-surface',
      'transition-[background-color,box-shadow] motion-150 ease-standard',
      'data-whole:cursor-grab data-whole:focus-ring data-whole:hover:bg-surface-container',
      'data-locked:cursor-default data-locked:text-on-surface/38 data-locked:hover:bg-surface-container-low',
      'data-lifted:z-1 data-lifted:bg-surface-container-high data-lifted:shadow-elevation-3',
      'data-placeholder:bg-transparent data-placeholder:*:invisible',
    ],
    handle: [
      'relative inline-flex shrink-0 cursor-grab touch-none items-center justify-center self-stretch rounded-pill text-on-surface-variant focus-ring',
      'hover:text-on-surface disabled:cursor-default disabled:text-on-surface/38',
    ],
    handleIcon: 'shrink-0',
    content: 'min-w-0 flex-1',
    indicator: 'pointer-events-none absolute inset-0 visible! rounded-[inherit] border-2 border-dashed border-primary/60 bg-primary/8',
    moving: 'transition-transform motion-200 ease-emphasized',
    overlay: 'pointer-events-none fixed top-0 left-0 z-100 bg-surface-container-high! shadow-elevation-3 cursor-grabbing',
  },
  variants: {
    size: {
      xs: { item: 'min-h-7 gap-1 px-2 py-0.5 text-xs/4', handle: 'w-5 [--mz-icon-size:0.875rem]' },
      sm: { item: 'min-h-9 gap-1.5 px-2.5 py-1 text-sm/5', handle: 'w-6 [--mz-icon-size:1rem]' },
      md: { item: 'min-h-11 gap-2 px-3 py-2 text-sm/5', handle: 'w-6 [--mz-icon-size:1.125rem]' },
      lg: { item: 'min-h-12 gap-2.5 px-3.5 py-2 text-sm/5', handle: 'w-7 [--mz-icon-size:1.25rem]' },
      xl: { item: 'min-h-14 gap-3 px-4 py-3 text-base/6', handle: 'w-8 [--mz-icon-size:1.5rem]' },
    },
    handle: {
      true: { item: 'ps-1' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
