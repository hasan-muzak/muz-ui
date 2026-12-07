import { tv } from '../../utils/tv'

/** Material has none. Everything is mixed from the colour of the text, so it fits on a button and in a tooltip. */
export const kbdMaterial = tv({
  slots: {
    root: 'inline-flex shrink-0 items-center align-middle font-sans font-medium whitespace-nowrap select-none',
    // The border is always there: every variant has the same size, and forced colours show it.
    key: 'inline-flex items-center justify-center rounded-xs border border-transparent font-sans',
    icon: 'shrink-0',
    separator: 'opacity-70',
    /** A symbol that stands for the key, such as ⌘. */
    text: '',
    /** The key's name: what is shown when there is no symbol, else only read out. */
    name: '',
  },
  variants: {
    variant: {
      tonal: {},
      outlined: {},
      text: {},
    },
    size: {
      xs: { root: 'gap-0.5 text-[0.5625rem]/none [--mz-icon-size:0.625rem]', key: 'h-3.5 min-w-3.5 px-0.5' },
      sm: { root: 'gap-0.5 text-[0.625rem]/none [--mz-icon-size:0.75rem]', key: 'h-4 min-w-4 px-0.75' },
      md: { root: 'gap-1 text-[0.6875rem]/none [--mz-icon-size:0.875rem]', key: 'h-5 min-w-5 px-1' },
      lg: { root: 'gap-1 text-xs/none [--mz-icon-size:1rem]', key: 'h-6 min-w-6 px-1.5' },
      xl: { root: 'gap-1.5 text-sm/none [--mz-icon-size:1.125rem]', key: 'h-7 min-w-7 px-2' },
    },
    joined: {
      true: { root: 'gap-0.5 rounded-xs border border-transparent', key: 'h-auto min-w-0 border-0 p-0' },
    },
  },
  compoundVariants: [
    {
      variant: 'tonal',
      joined: false,
      class: { key: 'bg-current/10' },
    },
    {
      variant: 'tonal',
      joined: true,
      class: { root: 'bg-current/10' },
    },
    {
      variant: 'outlined',
      joined: false,
      class: { key: 'border-current/25' },
    },
    {
      variant: 'outlined',
      joined: true,
      class: { root: 'border-current/25' },
    },
    {
      variant: 'text',
      class: { root: 'gap-0.5 border-0 px-0', key: 'min-w-0 border-0 px-0' },
    },
    {
      size: 'xs',
      joined: true,
      class: { root: 'h-3.5 min-w-3.5 justify-center px-0.5' },
    },
    {
      size: 'sm',
      joined: true,
      class: { root: 'h-4 min-w-4 justify-center px-0.75' },
    },
    {
      size: 'md',
      joined: true,
      class: { root: 'h-5 min-w-5 justify-center px-1' },
    },
    {
      size: 'lg',
      joined: true,
      class: { root: 'h-6 min-w-6 justify-center px-1.5' },
    },
    {
      size: 'xl',
      joined: true,
      class: { root: 'h-7 min-w-7 justify-center px-2' },
    },
  ],
  defaultVariants: {
    variant: 'tonal',
    size: 'md',
    joined: false,
  },
})
