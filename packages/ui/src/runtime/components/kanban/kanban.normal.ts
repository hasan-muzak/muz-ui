import { tv } from '../../utils/tv'

/**
 * Normal theme kanban board: columns on a tinted track, bordered cards, a card lifted with
 * a shadow while it is dragged and a dashed outline where it will land. The count turns
 * to the warning colour past a column's limit.
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const kanbanNormal = tv({
  slots: {
    root: 'relative flex min-w-0 items-start gap-3 overflow-x-auto pb-2 data-dragging:select-none',
    column: 'flex max-h-full shrink-0 flex-col rounded-lg bg-surface-container',
    header: 'flex min-w-0 items-center gap-2 px-3 pt-3 pb-2',
    swatch: 'size-2 shrink-0 rounded-pill bg-tone',
    title: 'min-w-0 flex-1 truncate font-medium text-on-surface',
    count: 'shrink-0 rounded-sm bg-surface-container-highest px-1.5 font-medium text-on-surface-variant tabular-nums data-over:tone-warning data-over:bg-tone-container data-over:text-on-tone-container',
    cards: 'relative flex min-h-16 flex-col gap-2 overflow-y-auto px-2 pb-2',
    card: [
      'relative flex min-w-0 cursor-grab flex-col rounded-md border border-outline-variant bg-surface-bright text-on-surface focus-ring',
      'transition-[background-color,box-shadow] motion-150 ease-standard hover:border-outline',
      'data-locked:cursor-default data-locked:text-on-surface/38 data-locked:hover:border-outline-variant',
      'data-lifted:z-1 data-lifted:shadow-elevation-2',
      'data-placeholder:border-transparent data-placeholder:bg-transparent data-placeholder:shadow-none data-placeholder:*:invisible',
    ],
    cardTitle: 'font-medium text-on-surface',
    cardDescription: 'line-clamp-3 text-on-surface-variant',
    cardFooter: 'flex min-w-0 items-center gap-2',
    cardTags: 'flex min-w-0 flex-1 flex-wrap gap-1',
    indicator: 'pointer-events-none absolute inset-0 visible! rounded-[inherit] border-2 border-dashed border-primary/60 bg-primary/8',
    empty: 'flex min-h-16 items-center justify-center rounded-md border border-dashed border-outline-variant px-3 text-center text-on-surface-variant',
    footer: 'px-2 pb-2',
    moving: 'transition-transform motion-150 ease-standard',
    overlay: 'pointer-events-none fixed top-0 left-0 z-100 shadow-elevation-2 cursor-grabbing',
  },
  variants: {
    size: {
      xs: {
        column: 'w-56',
        title: 'text-xs/4',
        count: 'text-[0.6875rem]/4',
        card: 'gap-1 p-2 text-xs/4',
        empty: 'text-xs/4',
      },
      sm: {
        column: 'w-64',
        title: 'text-sm/5',
        count: 'text-xs/5',
        card: 'gap-1.5 p-2.5 text-sm/5',
        empty: 'text-sm/5',
      },
      md: {
        column: 'w-72',
        title: 'text-sm/5',
        count: 'text-xs/5',
        card: 'gap-2 p-3 text-sm/5',
        empty: 'text-sm/5',
      },
      lg: {
        column: 'w-80',
        title: 'text-sm/5',
        count: 'text-xs/5',
        card: 'gap-2 p-3.5 text-sm/5',
        empty: 'text-sm/5',
      },
      xl: {
        column: 'w-96',
        title: 'text-base/6',
        count: 'text-sm/5',
        card: 'gap-2.5 p-4 text-base/6',
        empty: 'text-base/6',
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
