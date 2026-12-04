import { tv } from '../../utils/tv'

/**
 * Material 3 button. Shape, state layers and elevation follow the spec; the
 * size scale is tighter (12px label by default) to suit dense SaaS screens.
 */
export const buttonMaterial = tv({
  slots: {
    root: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-pill font-medium whitespace-nowrap select-none',
      'focus-ring transition-[background-color,border-color,color,box-shadow] duration-200 ease-standard',
      'data-disabled:pointer-events-none data-disabled:text-on-surface/38 data-disabled:shadow-none',
    ],
    label: 'relative',
    icon: 'relative',
  },
  variants: {
    variant: {
      filled: { root: 'bg-tone text-on-tone hover:shadow-elevation-1 data-disabled:bg-on-surface/12' },
      tonal: { root: 'bg-tone-container text-on-tone-container hover:shadow-elevation-1 data-disabled:bg-on-surface/12' },
      elevated: { root: 'bg-surface-container-low text-tone shadow-elevation-1 hover:shadow-elevation-2 data-disabled:bg-on-surface/12' },
      outlined: { root: 'border border-outline-variant text-tone data-disabled:border-on-surface/12' },
      text: { root: 'text-tone' },
    },
    size: {
      sm: { root: 'h-7 gap-1.5 px-3 text-xs [--mz-icon-size:1rem]' },
      md: { root: 'h-8 gap-2 px-4 text-xs [--mz-icon-size:1.125rem]' },
      lg: { root: 'h-10 gap-2 px-6 text-sm [--mz-icon-size:1.25rem]' },
    },
    block: {
      true: { root: 'flex w-full' },
    },
    loading: {
      true: { root: 'pointer-events-none' },
    },
  },
  defaultVariants: {
    variant: 'filled',
    size: 'md',
  },
})
