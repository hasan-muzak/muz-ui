import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const listNormal = tv({
  slots: {
    root: 'flex w-full min-w-0 flex-col text-start text-on-surface transition-[width] motion-200 ease-standard',
    group: 'flex min-w-0 flex-col not-first:mt-2',
    groupLabel: 'truncate text-muted',
    // A heading that folds: the whole line is its button, the arrow after the text.
    groupToggle: 'flex w-full cursor-pointer items-center gap-0.5 rounded-xs text-start outline-none focus-ring [--mz-focus-ring-offset:-2px] hover:text-on-surface-variant',
    groupArrow: 'shrink-0 [--mz-icon-size:1.125rem] transition-[rotate] motion-200 ease-standard group-data-[state=closed]/fold:-rotate-90 rtl:group-data-[state=closed]/fold:rotate-90',
    groupItems: 'flex min-w-0 flex-col',
    item: 'min-w-0',
    row: [
      'group/row relative flex min-w-0 items-stretch text-on-surface transition-[background-color,color] motion-150 ease-standard',
      'current:bg-row-selected current:text-on-tone-container',
      // Folded, with the current page inside.
      '[&:has(+[hidden]_:is([data-active],[aria-current=page]))]:text-on-tone-container',
      'data-disabled:text-on-surface/38',
      'forced-colors:current:bg-[Highlight] forced-colors:current:text-[HighlightText] forced-colors:current:forced-color-adjust-none forced-colors:data-disabled:text-[GrayText]',
    ],
    // Not positioned: its state layer covers the whole row.
    action: 'flex min-w-0 grow cursor-pointer items-center rounded-[inherit] text-start outline-none select-none data-disabled:cursor-default data-disabled:pointer-events-none',
    leading: 'flex min-w-(--mz-icon-size) shrink-0 items-center justify-center',
    icon: 'text-on-surface-variant forced-colors:text-inherit transition-colors motion-150 group-current/row:text-inherit group-data-disabled/row:text-inherit',
    avatar: '[--mz-avatar:var(--mz-avatar-size)]',
    text: 'flex min-w-0 grow flex-col',
    title: 'truncate',
    description: 'line-clamp-2 text-on-surface-variant forced-colors:text-inherit group-data-disabled/row:text-inherit',
    trailing: 'ms-auto flex shrink-0 items-center gap-1.5 ps-2 text-[0.6875rem]/4 text-on-surface-variant forced-colors:text-inherit tabular-nums group-data-disabled/row:text-inherit',
    check: 'ms-auto flex w-(--mz-icon-size) shrink-0 text-tone group-data-disabled/row:text-inherit forced-colors:text-inherit',
    arrow: 'ms-auto shrink-0 text-on-surface-variant forced-colors:text-inherit transition-[rotate] motion-200 ease-standard group-data-disabled/row:text-inherit',
    actions: 'relative flex shrink-0 items-center gap-0.5 pe-1',
    toggle: 'relative inline-flex size-6 cursor-pointer items-center justify-center rounded-sm text-on-surface-variant focus-ring [--mz-focus-ring-offset:-2px] [--mz-icon-size:1rem]',
    panel: '',
    items: 'relative flex min-w-0 flex-col',
  },
  variants: {
    kind: {
      // `focus-ring` on the row would follow its buttons too.
      list: {
        action: 'focus-ring [--mz-focus-ring-offset:calc(var(--mz-focus-ring-width)*-1)]',
        row: 'has-[>[data-mz-action]:hover]:bg-row-hover current:has-[>[data-mz-action]:hover]:bg-row-pressed',
      },
      // Only one row is highlighted, by the pointer or the keys. Reka moves focus to say which.
      menu: {
        row: [
          'has-[>[data-highlighted]]:bg-row-hover has-[>[data-state=open]]:bg-row-hover',
          // A sweep is a highlight of its own.
          'has-[>[data-highlighted]:is(:hover,:focus-visible)>[data-mz-ripple=sweep]]:bg-transparent',
          'forced-colors:has-[>[data-highlighted]]:bg-[Highlight] forced-colors:has-[>[data-highlighted]]:text-[HighlightText] forced-colors:has-[>[data-highlighted]]:forced-color-adjust-none',
          // Its check mark is enough.
          'has-[>[aria-checked=true]]:text-on-surface has-[>[aria-checked=true]:not([data-highlighted])]:bg-transparent',
        ],
        action: 'not-has-[>[data-mz-ripple=sweep]]:[--mz-state-hover:0] not-data-highlighted:[--mz-state-hover:0]',
        arrow: 'rtl:rotate-180',
        // As wide as an icon, so the text of every row starts in one place; it reaches into the gaps.
        avatar: '-mx-[calc((var(--mz-avatar-size)-var(--mz-icon-size))/2)]',
      },
    },
    variant: {
      inset: {
        root: 'gap-0.5 p-2',
        groupItems: 'gap-0.5',
        items: 'gap-0.5 pt-0.5 [--mz-list-top:0.125rem]',
        row: 'rounded-sm',
      },
      // A card without space around its content says how far from the edge text is.
      flush: { root: 'py-(--mz-list-block,0.5rem)' },
    },
    size: {
      xs: {
        action: 'min-h-6 gap-(--mz-list-gap) py-0.5 pe-(--mz-list-padding) ps-[calc(var(--mz-list-padding)+var(--mz-list-level,0)*(var(--mz-icon-size)+var(--mz-list-gap)))] text-xs/4 [--mz-avatar-size:1rem] [--mz-icon-size:0.875rem] [--mz-list-gap:0.375rem] [--mz-list-padding:var(--mz-list-inset,0.375rem)]',
        description: 'text-[0.6875rem]/4',
        groupLabel: 'px-[var(--mz-list-inset,0.375rem)] py-0.5 text-[0.6875rem]/4',
        items: '[--mz-list-gap:0.375rem] [--mz-list-icon:0.875rem] [--mz-list-padding:var(--mz-list-inset,0.375rem)]',
      },
      sm: {
        action: 'min-h-7 gap-(--mz-list-gap) py-1 pe-(--mz-list-padding) ps-[calc(var(--mz-list-padding)+var(--mz-list-level,0)*(var(--mz-icon-size)+var(--mz-list-gap)))] text-xs/4 [--mz-avatar-size:1.25rem] [--mz-icon-size:1rem] [--mz-list-gap:0.5rem] [--mz-list-padding:var(--mz-list-inset,0.5rem)]',
        description: 'text-[0.6875rem]/4',
        groupLabel: 'px-[var(--mz-list-inset,0.5rem)] py-1 text-[0.6875rem]/4',
        items: '[--mz-list-gap:0.5rem] [--mz-list-icon:1rem] [--mz-list-padding:var(--mz-list-inset,0.5rem)]',
      },
      md: {
        action: 'min-h-11 gap-(--mz-list-gap) py-2 pe-(--mz-list-padding) ps-[calc(var(--mz-list-padding)+var(--mz-list-level,0)*(var(--mz-icon-size)+var(--mz-list-gap)))] text-sm/5 [--mz-avatar-size:1.5rem] [--mz-icon-size:1.125rem] [--mz-list-gap:0.625rem] [--mz-list-padding:var(--mz-list-inset,0.625rem)]',
        description: 'text-[0.6875rem]/4',
        groupLabel: 'px-[var(--mz-list-inset,0.625rem)] py-1.5 text-[0.6875rem]/4',
        items: '[--mz-list-gap:0.625rem] [--mz-list-icon:1.125rem] [--mz-list-padding:var(--mz-list-inset,0.625rem)]',
      },
      lg: {
        action: 'min-h-11 gap-(--mz-list-gap) py-2 pe-(--mz-list-padding) ps-[calc(var(--mz-list-padding)+var(--mz-list-level,0)*(var(--mz-icon-size)+var(--mz-list-gap)))] text-sm/5 [--mz-avatar-size:2.25rem] [--mz-icon-size:1.25rem] [--mz-list-gap:0.75rem] [--mz-list-padding:var(--mz-list-inset,0.75rem)]',
        description: 'text-xs/4',
        trailing: 'text-xs/4',
        groupLabel: 'px-[var(--mz-list-inset,0.75rem)] py-2 text-xs/4',
        items: '[--mz-list-gap:0.75rem] [--mz-list-icon:1.25rem] [--mz-list-padding:var(--mz-list-inset,0.75rem)]',
      },
      xl: {
        action: 'min-h-14 gap-(--mz-list-gap) py-3 pe-(--mz-list-padding) ps-[calc(var(--mz-list-padding)+var(--mz-list-level,0)*(var(--mz-icon-size)+var(--mz-list-gap)))] text-base/6 [--mz-avatar-size:2.5rem] [--mz-icon-size:1.5rem] [--mz-list-gap:1rem] [--mz-list-padding:var(--mz-list-inset,1rem)]',
        description: 'text-sm/5',
        trailing: 'text-sm/5',
        groupLabel: 'px-[var(--mz-list-inset,1rem)] py-2.5 text-sm/5',
        items: '[--mz-list-gap:1rem] [--mz-list-icon:1.5rem] [--mz-list-padding:var(--mz-list-inset,1rem)]',
      },
    },
    // The icons stay where they are when the list becomes one.
    rail: {
      true: {
        text: 'sr-only',
        groupLabel: 'relative text-transparent select-none after:absolute after:inset-x-2 after:top-1/2 after:border-t after:border-outline-variant',
      },
    },
    divided: {
      true: { root: 'gap-0 *:not-first:border-t *:not-first:border-outline-variant' },
    },
    colored: {
      true: { row: 'text-tone', icon: 'text-inherit' },
    },
    // Material's navigation drawer: quiet rows, the current one on its indicator in the strongest text.
    navigation: {
      true: {
        row: [
          'text-on-surface-variant hover:text-on-surface',
          'current:bg-tone-container current:text-on-tone-container',
          '[&:has(+[hidden]_:is([data-active],[aria-current=page]))]:text-on-surface',
        ],
        icon: 'group-hover/row:text-inherit',
      },
    },
    // The rows start to the right of the line, with their text where it is without one.
    guides: {
      true: {
        row: 'ms-[calc(var(--mz-list-level,0)*(var(--mz-list-icon,0px)+var(--mz-list-gap,0px)))]',
        action: 'ps-(--mz-list-padding)',
        items: 'before:absolute before:start-[calc(var(--mz-list-padding)+(var(--mz-list-level)-1)*(var(--mz-list-icon)+var(--mz-list-gap))+var(--mz-list-icon)/2)] before:top-(--mz-list-top,0px) before:bottom-0 before:border-s before:border-on-surface/5',
      },
    },
    // A list is part of what it is on, unless it is told to stand out.
    surface: {
      true: { root: 'rounded-md bg-surface' },
    },
    animated: {
      true: { panel: 'data-[state=closed]:animate-collapse data-[state=open]:animate-expand' },
    },
  },
  compoundVariants: [
    {
      rail: true,
      size: 'xs',
      class: { root: 'w-10.5' },
    },
    {
      rail: true,
      size: 'sm',
      class: { root: 'w-12' },
    },
    {
      rail: true,
      size: 'md',
      class: { root: 'w-13.5' },
    },
    {
      rail: true,
      size: 'lg',
      class: { root: 'w-15' },
    },
    {
      rail: true,
      size: 'xl',
      class: { root: 'w-18' },
    },
    {
      kind: 'menu',
      variant: 'inset',
      class: { row: 'rounded-xs', groupItems: 'gap-0' },
    },
  ],
  defaultVariants: {
    kind: 'list',
    variant: 'inset',
    size: 'md',
  },
})
