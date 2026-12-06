import { tv } from '../../utils/tv'

/**
 * Normal theme button: flat, bordered, small radius, hover by colour change.
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const buttonNormal = tv({
  slots: {
    root: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent font-medium whitespace-nowrap select-none',
      'focus-ring transition-[background-color,border-color,color,box-shadow] motion-150 ease-standard',
      'data-disabled:pointer-events-none data-disabled:opacity-50 data-disabled:shadow-none',
    ],
    label: 'relative',
    icon: 'relative',
  },
  variants: {
    variant: {
      filled: { root: 'bg-tone text-on-tone shadow-elevation-1 hover:bg-tone/90 active:bg-tone/80' },
      tonal: { root: 'bg-tone-tint text-on-tone-container hover:bg-tone/15 active:bg-tone/20' },
      elevated: { root: 'border-outline-variant bg-surface text-on-surface shadow-elevation-2 hover:bg-surface-container-low active:bg-surface-container' },
      outlined: { root: 'border-outline-variant bg-surface text-on-surface hover:bg-surface-container-low active:bg-surface-container' },
      text: { root: 'text-tone hover:bg-tone/8 active:bg-tone/12' },
    },
    size: {
      xs: { root: 'h-7 gap-1 px-2 text-xs [--mz-icon-size:0.875rem]' },
      sm: { root: 'h-9 gap-1.5 px-2.5 text-xs [--mz-icon-size:1rem]' },
      md: { root: 'h-10.5 gap-1.5 px-3.5 text-sm [--mz-icon-size:1.125rem]' },
      lg: { root: 'h-12 gap-2 px-4 text-sm [--mz-icon-size:1.25rem]' },
      xl: { root: 'h-14 gap-2 px-5 text-base [--mz-icon-size:1.5rem]' },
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
