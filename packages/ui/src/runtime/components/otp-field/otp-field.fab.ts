import { tv } from '../../utils/tv'
import { otpFieldNormal } from './otp-field.normal'

/**
 * Fab code field. Each cell is a fabkit input: the 5% wash, a 1px line at 35% that goes to 65%
 * on hover, and fabkit's corner for the height (8px at 40px). The cell being typed in has the
 * 2px outline 2px outside it, as a focused fabkit field. The label sits above in the secondary
 * text colour.
 */
export const otpFieldFab = tv({
  extend: otpFieldNormal,
  slots: {
    root: 'gap-2',
    label: 'font-normal text-on-surface-variant group-data-disabled/field:opacity-50 group-data-disabled/field:text-on-surface-variant',
    cell: 'transition-[border-color,background-color,outline-color] motion-75 data-active:outline-2 data-active:outline-offset-2 data-active:outline-on-surface data-active:outline-solid data-disabled:opacity-50 data-disabled:text-on-surface',
    caret: 'bg-on-surface',
    placeholder: 'text-on-surface-variant',
  },
  variants: {
    variant: {
      outlined: { cell: 'border-outline bg-on-surface/5 not-data-disabled:group-hover/otp:border-on-surface/65 data-active:border-outline data-active:ring-0' },
      filled: { cell: 'border-transparent bg-on-surface/10 not-data-disabled:group-hover/otp:bg-on-surface/15 data-active:border-transparent data-active:ring-0' },
      underlined: { cell: 'border-outline not-data-disabled:group-hover/otp:border-on-surface/65 data-active:border-on-surface data-active:shadow-none data-active:outline-0' },
    },
    surface: {
      true: { cell: 'bg-on-surface/5 data-active:bg-on-surface/5' },
    },
    size: {
      xs: { cell: 'rounded-sm' },
      sm: { cell: 'rounded-sm' },
      md: { cell: 'rounded-md' },
      lg: { cell: 'rounded-lg' },
      xl: { cell: 'rounded-xl' },
    },
  },
  compoundVariants: [
    // Joined cells round only the ends; after the corner of the size, which would win otherwise.
    {
      joined: true,
      class: { cell: 'not-first:rounded-s-none not-last:rounded-e-none' },
    },
    // A line under each, without corners.
    {
      variant: 'underlined',
      class: { cell: 'rounded-none' },
    },
  ],
})
