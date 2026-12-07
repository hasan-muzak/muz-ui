import { tv } from '../../utils/tv'
import { fieldNormal } from './field.normal'

/**
 * Fab field (fabkit `InputContainer` in a `FormField`). A 5% wash with a 1px line at 35% that goes
 * to 65% on hover; focus is a 2px outline 2px outside the box, as on every fabkit control. The
 * label sits above in the secondary text colour. Heights 28 / 32 / 40 / 48 / 56 with fabkit's
 * corner for each height.
 */
export const fieldFab = tv({
  extend: fieldNormal,
  slots: {
    label: 'font-normal text-on-surface-variant group-data-invalid/field:text-tone',
    input: 'tracking-[0.02em] placeholder:text-on-surface-variant',
    placeholder: 'text-on-surface-variant',
    container: 'transition-[background-color,border-color] motion-75',
    outline: 'transition-[border-color] motion-75',
  },
  variants: {
    variant: {
      outlined: {
        container: 'bg-on-surface/5',
        outline: [
          'border-outline shadow-none group-hover/box:border-on-surface/65 group-data-invalid/field:border-tone',
          'group-has-[[data-mz-input]:focus]/box:border-outline group-has-[[data-mz-input]:focus]/box:ring-0 group-has-[[data-mz-input]:focus]/box:outline-2 group-has-[[data-mz-input]:focus]/box:outline-offset-2 group-has-[[data-mz-input]:focus]/box:outline-on-surface group-has-[[data-mz-input]:focus]/box:outline-solid',
          'group-data-disabled/field:border-outline group-data-disabled/field:opacity-50',
        ],
      },
      filled: {
        container: 'bg-on-surface/10 group-not-data-disabled/field:hover:bg-on-surface/15',
        outline: 'group-has-[[data-mz-input]:focus]/box:border-transparent group-has-[[data-mz-input]:focus]/box:ring-0 group-has-[[data-mz-input]:focus]/box:outline-2 group-has-[[data-mz-input]:focus]/box:outline-offset-2 group-has-[[data-mz-input]:focus]/box:outline-on-surface group-has-[[data-mz-input]:focus]/box:outline-solid',
      },
      underlined: {
        outline: 'border-outline group-hover/box:border-on-surface/65 after:bg-on-surface',
      },
      text: {
        container: 'group-not-data-disabled/field:hover:bg-on-surface/15',
        outline: 'group-has-[[data-mz-input]:focus]/box:border-transparent group-has-[[data-mz-input]:focus]/box:ring-0 group-has-[[data-mz-input]:focus]/box:outline-2 group-has-[[data-mz-input]:focus]/box:outline-offset-2 group-has-[[data-mz-input]:focus]/box:outline-on-surface group-has-[[data-mz-input]:focus]/box:outline-solid',
      },
    },
    size: {
      xs: { container: 'rounded-sm [--mz-field-h:1.75rem] [--mz-field-x:0.625rem]' },
      sm: { container: 'rounded-sm [--mz-field-h:2rem] [--mz-field-x:0.75rem]' },
      md: { container: 'rounded-md [--mz-field-h:2.5rem] [--mz-field-x:1rem]' },
      lg: { container: 'rounded-lg [--mz-field-h:3rem] [--mz-field-x:1.25rem]' },
      xl: { container: 'rounded-xl [--mz-field-h:3.5rem] [--mz-field-x:1.25rem]' },
    },
    placement: {
      top: { root: 'gap-2', label: 'text-sm/5' },
    },
  },
  compoundVariants: [
    // The corner of each size would round the line under it.
    {
      variant: 'underlined',
      class: { container: 'rounded-none' },
    },
  ],
})
