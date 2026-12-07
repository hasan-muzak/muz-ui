import { tv } from '../../utils/tv'

/** Not a Material component. A sheet of paper with the format in the colour of its kind. */
export const fileIconMaterial = tv({
  slots: {
    root: 'relative inline-flex size-(--mz-file) shrink-0 select-none',
    paper: 'size-full fill-surface stroke-outline stroke-[1.5]',
    logo: 'size-full p-[8%]',
    format: 'absolute bottom-[15%] left-0 rounded-[calc(var(--mz-file)*0.08)] bg-tone px-[calc(var(--mz-file)*0.08)] py-[calc(var(--mz-file)*0.04)] text-[length:calc(var(--mz-file)*0.25)] leading-none font-semibold text-on-tone forced-colors:border',
  },
  variants: {
    size: {
      xs: { root: '[--mz-file:1.25rem]' },
      sm: { root: '[--mz-file:1.5rem]' },
      md: { root: '[--mz-file:2rem]' },
      lg: { root: '[--mz-file:2.5rem]' },
      xl: { root: '[--mz-file:3rem]' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
