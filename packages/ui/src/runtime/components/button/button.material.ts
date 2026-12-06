import { tv } from '../../utils/tv'

/**
 * Material 3 button. Shape, state layers and elevation follow the spec; the
 * label is 14px at `md` and the heights match the fields (42px at `md`).
 */
export const buttonMaterial = tv({
  slots: {
    root: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-pill font-medium whitespace-nowrap select-none',
      'focus-ring transition-[background-color,border-color,color,box-shadow] motion-200 ease-standard',
      'data-disabled:pointer-events-none data-disabled:text-on-surface/38 data-disabled:shadow-none',
    ],
    label: 'relative',
    icon: 'relative',
  },
  variants: {
    variant: {
      filled: { root: 'bg-tone text-on-tone hover:shadow-elevation-1 data-disabled:bg-on-surface/12' },
      tonal: { root: 'bg-tone-tint text-tone data-disabled:bg-on-surface/12' },
      elevated: { root: 'bg-surface-container-low text-tone shadow-elevation-1 hover:shadow-elevation-2 data-disabled:bg-on-surface/12' },
      outlined: { root: 'border border-outline-variant text-tone data-disabled:border-on-surface/12' },
      text: { root: 'text-tone' },
    },
    size: {
      xs: { root: 'h-7 gap-1 px-2.5 text-xs [--mz-icon-size:0.875rem]' },
      sm: { root: 'h-9 gap-1.5 px-3 text-xs [--mz-icon-size:1rem]' },
      md: { root: 'h-10.5 gap-2 px-4 text-sm [--mz-icon-size:1.125rem]' },
      lg: { root: 'h-12 gap-2 px-6 text-sm [--mz-icon-size:1.25rem]' },
      xl: { root: 'h-14 gap-2.5 px-8 text-base [--mz-icon-size:1.5rem]' },
    },
    /** An icon and no label. */
    iconOnly: {
      true: { root: 'aspect-square px-0' },
    },
    block: {
      true: { root: 'flex w-full' },
    },
    loading: {
      true: { root: 'pointer-events-none' },
    },
  },
  compoundVariants: [
    // At the end of a card's header the icon lines up with the edge, and not the button around it.
    {
      iconOnly: true,
      variant: 'text',
      class: { root: 'last:me-(--mz-button-bleed,0px)' },
    },
  ],
  defaultVariants: {
    variant: 'filled',
    size: 'md',
  },
})
