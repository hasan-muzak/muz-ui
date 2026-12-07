import { tv } from '../../utils/tv'
import { listNormal } from './list.normal'

/**
 * Fab list (fabkit `List`). A row is 40px at the default size, the body text (14px, 0.02em) in
 * the primary colour, 8px between its parts and 8px round. An interactive row fills with the
 * 15% wash on hover and on focus; the open one keeps it. Navigation rows rest in the secondary
 * text colour, as fab.com's menus do.
 */
export const listFab = tv({
  extend: listNormal,
  slots: {
    row: [
      'transition-[background-color,color] motion-75 ease-[cubic-bezier(0.45,0,0.55,1)]',
      'current:bg-on-surface/15 current:text-on-surface',
      '[&:has(+[hidden]_:is([data-active],[aria-current=page]))]:text-on-surface',
      'data-disabled:text-on-surface-variant data-disabled:opacity-50',
    ],
    action: 'tracking-[0.02em]',
    icon: 'transition-colors motion-75',
    groupLabel: 'text-on-surface-variant',
    groupToggle: 'hover:text-on-surface',
    toggle: 'rounded-xs hover:bg-on-surface/15',
  },
  variants: {
    kind: {
      list: {
        row: 'has-[>[data-mz-action]:hover]:bg-on-surface/15 has-[>[data-mz-action]:focus-visible]:bg-on-surface/15 has-[>[data-mz-action]:active]:bg-on-surface/10 current:has-[>[data-mz-action]:hover]:bg-on-surface/15',
      },
      menu: {
        // fabkit marks the chosen option with its check only, so a fill always means the pointer or the keys.
        row: 'has-[>[data-highlighted]]:bg-on-surface/15 has-[>[data-state=open]]:bg-on-surface/15 current:not-has-[>[data-highlighted]]:bg-transparent',
      },
    },
    variant: {
      inset: { row: 'rounded-md' },
    },
    size: {
      sm: { action: 'min-h-8' },
      md: { action: 'min-h-10 [--mz-list-gap:0.5rem] [--mz-list-padding:var(--mz-list-inset,0.5rem)]', items: '[--mz-list-gap:0.5rem] [--mz-list-padding:var(--mz-list-inset,0.5rem)]', groupLabel: 'px-[var(--mz-list-inset,0.5rem)]' },
      lg: { action: 'min-h-12' },
    },
    rail: {
      true: { groupLabel: 'after:border-on-surface/15' },
    },
    divided: {
      true: { root: '*:not-first:border-on-surface/15' },
    },
    navigation: {
      true: {
        row: [
          'text-on-surface-variant hover:text-on-surface',
          'current:bg-on-surface/15 current:text-on-surface',
        ],
      },
    },
    guides: {
      true: { items: 'before:border-on-surface/10' },
    },
    surface: {
      true: { root: 'rounded-xl bg-surface-container-low' },
    },
  },
  compoundVariants: [
    // fabkit Eyebrow sm: 10px bold capitals, 0.1em apart, 4px above the rows; groups 16px apart.
    // A compound, so it comes after the sizes' label type.
    {
      kind: 'menu',
      class: {
        group: 'not-first:mt-4',
        groupLabel: 'py-[0.3125rem] text-[0.625rem]/[0.625rem] font-bold tracking-[0.1em] text-on-surface-variant uppercase',
      },
    },
    {
      kind: 'menu',
      variant: 'inset',
      // fabkit List--rounded: selection-radius-child-xl, 8px.
      class: { row: 'rounded-md' },
    },
  ],
})
