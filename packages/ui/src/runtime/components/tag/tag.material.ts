import { tv } from '../../utils/tv'

/** Material has no tag. Square corners set it apart from a badge, and it is smaller and quieter than a chip. */
export const tagMaterial = tv({
  slots: {
    // The border is always there: every variant has the same size, and forced colours show it.
    root: [
      'relative inline-flex max-w-full shrink-0 items-stretch rounded-xs border border-transparent align-middle font-medium whitespace-nowrap',
      'focus-ring transition-[background-color,border-color,color] motion-150 ease-standard has-[[data-mz-action]:focus-visible]:outline-(--mz-focus-ring-color)',
      'data-disabled:border-transparent data-disabled:bg-on-surface/12 data-disabled:text-on-surface/38',
    ],
    action: 'flex min-w-0 grow items-center rounded-[inherit] outline-none',
    /** Around the name and the label: what the remove button is labelled by. Takes no box of its own. */
    text: 'contents',
    dot: 'size-[0.6em] shrink-0 rounded-full bg-tone forced-color-adjust-none',
    icon: 'shrink-0',
    avatar: '-ms-0.5 [--mz-avatar:var(--mz-avatar-size)]',
    // A short, faint line: it parts the name from the value without boxing them in.
    name: 'relative flex items-center self-stretch font-normal after:absolute after:inset-y-[28%] after:end-0 after:w-px after:bg-current/15',
    label: 'truncate',
    // Larger to press than it looks.
    remove: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center self-center rounded-full opacity-80 transition-opacity motion-150 hover:opacity-100 focus-visible:opacity-100',
      'focus-ring [--mz-focus-ring-offset:-2px] after:absolute after:-inset-1 disabled:pointer-events-none data-disabled:cursor-default',
    ],
  },
  variants: {
    variant: {
      tonal: { root: 'bg-tone-tint text-on-tone-container' },
      outlined: { root: 'border-tone/40 text-on-tone-container data-disabled:border-on-surface/12 data-disabled:bg-transparent' },
      filled: { root: 'bg-tone text-on-tone', dot: 'bg-current' },
    },
    size: {
      xs: {
        root: 'h-4.5 text-[0.6875rem]/4 [--mz-avatar-size:0.625rem] [--mz-icon-size:0.625rem]',
        action: 'gap-0.5 px-1',
        name: 'pe-0.5',
        remove: 'me-0.5 size-3',
      },
      sm: {
        root: 'h-5 text-[0.6875rem]/4 [--mz-avatar-size:0.75rem] [--mz-icon-size:0.75rem]',
        action: 'gap-1 px-1.5',
        name: 'pe-1',
        remove: 'me-0.5 size-3.5',
      },
      md: {
        root: 'h-6 text-sm/5 [--mz-avatar-size:1rem] [--mz-icon-size:0.875rem]',
        action: 'gap-1.5 px-2',
        name: 'pe-1.5',
        remove: 'me-1 size-4',
      },
      lg: {
        root: 'h-7 text-sm/5 [--mz-avatar-size:1.25rem] [--mz-icon-size:1rem]',
        action: 'gap-1.5 px-2.5',
        name: 'pe-2',
        remove: 'me-1 size-5',
      },
      xl: {
        root: 'h-8 text-base/6 [--mz-avatar-size:1.5rem] [--mz-icon-size:1.125rem]',
        action: 'gap-2 px-3',
        name: 'pe-2.5',
        remove: 'me-1.5 size-6',
      },
    },
    pressable: {
      true: { action: 'cursor-pointer data-disabled:cursor-default' },
    },
    removable: {
      true: { action: 'pe-1' },
    },
  },
  defaultVariants: {
    variant: 'tonal',
    size: 'md',
  },
})

export const tagGroupMaterial = tv({
  slots: {
    root: 'relative m-0 flex min-w-0 list-none flex-wrap items-center p-0',
    /** One tag's place in the list. */
    item: 'flex max-w-full min-w-0',
    /** The place of the tag that says how many more there are. */
    countItem: 'flex',
    more: '',
    popover: '',
    /** The list of the rest, in the popover, after the root's classes. */
    hiddenList: '',
  },
  variants: {
    size: {
      xs: { root: 'gap-0.5' },
      sm: { root: 'gap-1' },
      md: { root: 'gap-1.5' },
      lg: { root: 'gap-2' },
      xl: { root: 'gap-2.5' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
