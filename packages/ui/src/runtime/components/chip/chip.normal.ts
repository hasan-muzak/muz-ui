import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 *
 * A chip that can be selected holds a native input, so `selected:` and
 * `--mz-checked` work before hydration.
 */
export const chipNormal = tv({
  slots: {
    root: [
      'relative inline-flex max-w-full shrink-0 items-stretch rounded-md border border-transparent align-middle font-medium whitespace-nowrap select-none',
      'focus-ring transition-[background-color,border-color,color,box-shadow] motion-150 ease-standard has-[[data-mz-action]:focus-visible]:outline-(--mz-focus-ring-color)',
      'has-[[data-mz-action]:checked]:[--mz-checked:1]',
      'data-invalid:border-tone',
      'forced-colors:selected:bg-[Highlight]! forced-colors:selected:text-[HighlightText]! forced-colors:selected:forced-color-adjust-none forced-colors:selected:data-disabled:bg-[GrayText]! forced-colors:selected:data-disabled:text-[Canvas]!',
      'data-disabled:pointer-events-none data-disabled:opacity-50 data-disabled:shadow-none',
    ],
    // Not positioned: its state layer covers the whole chip.
    action: 'flex min-w-0 grow cursor-pointer items-center rounded-[inherit] outline-none data-disabled:cursor-default',
    input: 'absolute inset-0 m-0 size-full cursor-pointer appearance-none opacity-0 aria-disabled:cursor-progress disabled:cursor-not-allowed',
    leading: 'grid shrink-0 place-items-center *:col-start-1 *:row-start-1',
    icon: 'text-(--mz-chip-icon,var(--mz-tone))',
    avatar: '[--mz-avatar:var(--mz-avatar-size)]',
    label: 'truncate',
    /** Around the icon or the picture, which fades for the check mark. */
    iconBox: 'flex transition-opacity motion-150',
    /** The check mark of a selected chip. */
    check: 'opacity-(--mz-checked,0) transition-opacity motion-150',
    trailingIcon: '-me-1 shrink-0',
    remove: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center self-center rounded-full',
      'focus-ring [--mz-focus-ring-offset:-2px] after:absolute after:-inset-1 disabled:pointer-events-none data-disabled:cursor-default',
    ],
  },
  variants: {
    /** A check mark takes the icon's place when it is selected. */
    checkable: {
      true: { iconBox: 'opacity-[calc(1-var(--mz-checked,0))]' },
    },
    variant: {
      outlined: { root: 'border-outline-variant bg-surface text-on-surface shadow-elevation-1 hover:bg-surface-container-low selected:border-tone selected:bg-tone-tint selected:text-on-tone-container selected:hover:bg-tone/15' },
      tonal: { root: 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest selected:bg-tone selected:text-on-tone selected:[--mz-chip-icon:var(--mz-on-tone)] selected:hover:bg-tone/90' },
      elevated: { root: 'border-outline-variant bg-surface text-on-surface shadow-elevation-2 hover:bg-surface-container-low selected:border-tone selected:text-on-tone-container' },
      text: { root: 'text-on-surface hover:bg-row-hover selected:bg-tone-tint selected:text-on-tone-container selected:hover:bg-tone/15' },
    },
    size: {
      xs: {
        root: 'h-5 text-[0.6875rem]/4 [--mz-avatar-size:0.75rem] [--mz-chip-gap:0.25rem] [--mz-icon-size:0.75rem]',
        action: 'gap-(--mz-chip-gap) px-1.5',
        remove: 'me-0.5 size-3.5',
      },
      sm: {
        root: 'h-6 text-xs/4 [--mz-avatar-size:1rem] [--mz-chip-gap:0.25rem] [--mz-icon-size:0.875rem]',
        action: 'gap-(--mz-chip-gap) px-2',
        remove: 'me-1 size-4',
      },
      md: {
        root: 'h-7 text-sm/5 [--mz-avatar-size:1.25rem] [--mz-chip-gap:0.375rem] [--mz-icon-size:1rem]',
        action: 'gap-(--mz-chip-gap) px-2.5',
        remove: 'me-1 size-5',
      },
      lg: {
        root: 'h-9 text-sm/5 [--mz-avatar-size:1.5rem] [--mz-chip-gap:0.5rem] [--mz-icon-size:1.125rem]',
        action: 'gap-(--mz-chip-gap) px-3',
        remove: 'me-1 size-6',
      },
      xl: {
        root: 'h-11 text-base/6 [--mz-avatar-size:1.75rem] [--mz-chip-gap:0.5rem] [--mz-icon-size:1.25rem]',
        action: 'gap-(--mz-chip-gap) px-4',
        remove: 'me-1.5 size-7',
      },
    },
    leading: {
      icon: { leading: '-ms-0.5 size-(--mz-icon-size)' },
      avatar: { leading: '-ms-1 size-(--mz-avatar-size)' },
      // Only a check mark, which has no room until the chip is selected.
      check: {
        leading: [
          'w-[calc(var(--mz-checked,0)*var(--mz-icon-size))] overflow-hidden transition-[width,margin] motion-150 ease-standard',
          '-ms-[calc(var(--mz-checked,0)*0.125rem)] -me-[calc((1-var(--mz-checked,0))*var(--mz-chip-gap))]',
        ],
      },
    },
    removable: {
      true: { action: 'pe-1' },
    },
    colored: {
      true: {},
    },
    selectable: {
      true: {},
      false: {},
    },
  },
  // The colour someone asked for. A filter that is off stays grey, or it would look selected;
  // `tonal` is solid when selected, so a tint is different enough.
  compoundVariants: [
    {
      variant: 'tonal',
      colored: true,
      class: { root: 'bg-tone-tint text-on-tone-container hover:bg-tone/15' },
    },
    {
      variant: 'outlined',
      colored: true,
      selectable: false,
      class: { root: 'border-tone/40 text-on-tone-container' },
    },
    {
      variant: 'elevated',
      colored: true,
      selectable: false,
      class: { root: 'text-on-tone-container' },
    },
    {
      variant: 'text',
      colored: true,
      selectable: false,
      class: { root: 'text-on-tone-container hover:bg-tone/8' },
    },
  ],
  defaultVariants: {
    variant: 'outlined',
    size: 'md',
  },
})
