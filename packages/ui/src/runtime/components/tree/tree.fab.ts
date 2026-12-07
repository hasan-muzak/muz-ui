import { tv } from '../../utils/tv'
import { treeNormal } from './tree.normal'

/**
 * Fab tree (fabkit `TreeView`). A row is 32px with 6px of padding above and below, 8px at the
 * sides, 6px round, in the secondary text colour; each level steps in by 24px (a 20px arrow and
 * a 4px gap). Hover fills it with the 15% wash, the current row keeps that fill and turns the
 * primary colour. The arrow is a 20px square, 4px round, with a wash of its own on hover.
 */
export const treeFab = tv({
  extend: treeNormal,
  slots: {
    row: [
      'tracking-[0.02em] text-on-surface-variant transition-[background-color,color] motion-75 ease-[cubic-bezier(0.45,0,0.55,1)]',
      'hover:bg-on-surface/15 active:bg-on-surface/10 current:bg-on-surface/15 current:text-on-surface current:hover:bg-on-surface/15',
      'data-disabled:text-on-surface-variant data-disabled:opacity-50',
    ],
    guide: 'border-on-surface/10',
    toggle: 'size-(--mz-icon-size) self-center rounded-xs transition-colors motion-75 hover:bg-on-surface/15 active:bg-on-surface/10',
    icon: 'group-current/row:text-on-surface',
  },
  variants: {
    size: {
      xs: { row: 'min-h-6 py-0.5 [--mz-tree-gap:0.25rem] [--mz-tree-padding:0.375rem]' },
      sm: { row: 'min-h-7 py-1 [--mz-tree-gap:0.25rem] [--mz-tree-padding:0.5rem]' },
      md: { row: 'min-h-8 py-1.5 text-sm/5 [--mz-icon-size:1.25rem] [--mz-tree-gap:0.25rem] [--mz-tree-padding:0.5rem]' },
      lg: { row: 'min-h-10 py-2 [--mz-icon-size:1.25rem] [--mz-tree-gap:0.5rem] [--mz-tree-padding:0.75rem]' },
      xl: { row: 'min-h-12 py-2.5 [--mz-icon-size:1.5rem] [--mz-tree-gap:0.5rem] [--mz-tree-padding:1rem]' },
    },
  },
  compoundVariants: [
    {
      virtual: true,
      size: 'md',
      class: { row: 'h-8' },
    },
    {
      virtual: true,
      size: 'lg',
      class: { row: 'h-10' },
    },
    {
      virtual: true,
      size: 'xl',
      class: { row: 'h-12' },
    },
  ],
})
