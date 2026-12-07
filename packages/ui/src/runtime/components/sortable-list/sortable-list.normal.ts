import { tv } from '../../utils/tv'

/**
 * Normal theme sortable list: bordered rows, a row lifted with a shadow
 * while it is dragged, and a dashed outline where it will land.
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 * Row heights and text follow the list's sizes.
 */
export const sortableListNormal = tv({
  slots: {
    root: 'relative min-w-0 data-dragging:select-none',
    items: 'relative flex min-w-0 flex-col gap-1 data-empty:min-h-11 data-empty:rounded-md data-empty:border data-empty:border-dashed data-empty:border-outline-variant',
    item: [
      'group/sort relative flex min-w-0 items-center rounded-md border border-outline-variant bg-surface text-on-surface',
      'transition-[background-color,box-shadow] motion-150 ease-standard',
      'data-whole:cursor-grab data-whole:focus-ring data-whole:hover:bg-surface-container-low',
      'data-locked:cursor-default data-locked:text-on-surface/38 data-locked:hover:bg-surface',
      'data-lifted:z-1 data-lifted:bg-surface-bright data-lifted:shadow-elevation-2',
      'data-placeholder:border-transparent data-placeholder:bg-transparent data-placeholder:*:invisible',
    ],
    handle: [
      'relative inline-flex shrink-0 cursor-grab touch-none items-center justify-center self-stretch rounded-pill text-on-surface-variant focus-ring',
      'hover:text-on-surface disabled:cursor-default disabled:text-on-surface/38',
    ],
    handleIcon: 'shrink-0',
    content: 'min-w-0 flex-1',
    indicator: 'pointer-events-none absolute inset-0 visible! rounded-[inherit] border-2 border-dashed border-primary/60 bg-primary/8',
    moving: 'transition-transform motion-150 ease-standard',
    overlay: 'pointer-events-none fixed top-0 left-0 z-100 bg-surface-bright! shadow-elevation-2 cursor-grabbing',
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
