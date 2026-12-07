import { tv } from '../../utils/tv'

/**
 * Labels and their values, as on the page of one thing. Material has no component for it.
 * The root is a container, so the columns follow the room the list has, not the screen. A
 * value beside its label goes below it by flex-wrap once it has less than 10rem.
 */
export const descriptionListMaterial = tv({
  slots: {
    root: '@container/dl w-full min-w-0 text-sm/5 text-on-surface',
    list: 'grid min-w-0 gap-x-8',
    item: 'min-w-0',
    label: 'min-w-0 text-on-surface-variant wrap-break-word',
    value: 'flex min-w-0 items-start gap-1',
    text: 'min-w-0 wrap-break-word',
    empty: 'text-on-surface-variant/70',
    // As tall as the line, so it does not make the row taller.
    copy: '-my-1 -me-1.5',
    // The bar of a value while `loading`; its width comes from the row.
    skeleton: '',
  },
  variants: {
    orientation: {
      horizontal: {
        item: 'flex flex-wrap items-baseline gap-x-4 gap-y-0.5',
        label: 'shrink-0 grow-0 basis-(--mz-dl-label)',
        value: 'min-w-[min(100%,10rem)] flex-1 basis-0',
      },
      vertical: {
        item: 'flex flex-col gap-0.5',
      },
    },
    columns: {
      1: { list: 'grid-cols-1' },
      2: { list: 'grid-cols-1 @xl/dl:grid-cols-2' },
      3: { list: 'grid-cols-1 @xl/dl:grid-cols-2 @4xl/dl:grid-cols-3' },
      4: { list: 'grid-cols-1 @xl/dl:grid-cols-2 @5xl/dl:grid-cols-4' },
    },
    size: {
      xs: { root: 'text-xs/4', item: 'py-0.5' },
      sm: { item: 'py-1' },
      md: { item: 'py-2' },
      lg: { item: 'py-2.5' },
      xl: { root: 'text-base/6', item: 'py-3' },
    },
    /** Every item has its line below; the last row's is cut off by the root. */
    divided: {
      true: { root: 'overflow-clip', list: '-mb-px', item: 'border-b border-outline-variant' },
    },
  },
  compoundVariants: [
    {
      divided: true,
      size: 'xs',
      class: { item: 'py-1' },
    },
    {
      divided: true,
      size: 'sm',
      class: { item: 'py-1.5' },
    },
    {
      divided: true,
      size: 'md',
      class: { item: 'py-2.5' },
    },
    {
      divided: true,
      size: 'lg',
      class: { item: 'py-3' },
    },
    {
      divided: true,
      size: 'xl',
      class: { item: 'py-4' },
    },
  ],
})
