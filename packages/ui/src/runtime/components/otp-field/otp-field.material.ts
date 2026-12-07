import { RICH_TEXT } from '../../utils/rich-text'
import { tv } from '../../utils/tv'

/** Not a Material component. Each box is a text field without a label. */
export const otpFieldMaterial = tv({
  slots: {
    root: 'group/field inline-flex max-w-full min-w-0 flex-col items-start gap-1.5 text-start text-on-surface',
    label: 'text-sm/5 font-medium text-on-surface-variant select-none group-data-disabled/field:text-on-surface/38 group-data-invalid/field:text-tone',
    // The mark of a required code after the label.
    required: 'text-error',
    // The boxes and the spinner after them.
    row: 'flex max-w-full items-center',
    /** A code is written from left to right in every language. */
    cells: 'group/otp relative flex max-w-full min-w-0 items-center [direction:ltr]',
    group: 'flex min-w-0',
    cell: [
      'relative flex h-(--mz-cell) w-[calc(var(--mz-cell)*0.9)] min-w-0 shrink items-center justify-center font-medium tabular-nums select-none',
      'transition-[border-color,background-color,box-shadow] motion-150 ease-standard group-data-invalid/field:border-tone',
      'data-active:z-1 data-disabled:text-on-surface/38 forced-colors:data-active:border-2 forced-colors:data-active:border-[Highlight]',
    ],
    /** The browser's own cursor is in the invisible input. */
    caret: 'h-[1.25em] w-px animate-caret bg-tone forced-colors:bg-[Highlight]',
    placeholder: 'text-muted',
    separator: 'flex shrink-0 items-center text-on-surface-variant before:h-px before:w-2 before:bg-outline forced-colors:before:bg-[CanvasText] empty:before:block not-empty:before:hidden',
    // Over the boxes and see-through, so that every press, paste and code from a text message arrives in one field.
    input: 'absolute inset-0 z-2 size-full cursor-text appearance-none border-0 bg-transparent p-0 text-base text-transparent caret-transparent outline-none selection:bg-transparent selection:text-transparent disabled:cursor-not-allowed autofill:[-webkit-text-fill-color:transparent] autofill:[transition:background-color_0s_99999s] [&::-ms-reveal]:hidden',
    busy: 'ms-3 flex shrink-0 text-on-surface-variant',
    spinner: '',
    support: 'text-sm/5 empty:hidden',
    description: ['text-on-surface-variant group-data-disabled/field:text-on-surface/38', ...RICH_TEXT, '[&_a]:text-tone'],
    error: 'flex min-w-0 animate-fade-in items-start gap-1 text-tone [--mz-icon-size:1rem]',
    errorIcon: '',
    errorText: '',
  },
  variants: {
    variant: {
      outlined: { cell: 'rounded-xs border border-outline/50 not-data-disabled:group-hover/otp:border-outline data-disabled:border-on-surface/12 data-active:border-tone data-active:shadow-[inset_0_0_0_1px_var(--mz-tone)]' },
      filled: { cell: 'rounded-t-xs border-b border-outline/50 bg-surface-container-highest data-active:border-tone data-active:shadow-[inset_0_-1px_0_0_var(--mz-tone)] data-disabled:bg-on-surface/4' },
      underlined: { cell: 'border-b border-outline/50 not-data-disabled:group-hover/otp:border-outline data-active:border-tone data-active:shadow-[inset_0_-1px_0_0_var(--mz-tone)]' },
    },
    surface: {
      true: { cell: 'bg-on-surface/5 data-active:bg-on-surface/3' },
    },
    joined: {
      true: { cell: 'not-first:-ms-px not-first:rounded-s-none not-last:rounded-e-none' },
      false: {},
    },
    size: {
      xs: { cells: 'gap-1 text-xs [--mz-cell:1.75rem] [--mz-icon-size:0.875rem]' },
      sm: { cells: 'gap-1.5 text-sm [--mz-cell:2.25rem] [--mz-icon-size:1rem]' },
      md: { cells: 'gap-2 text-base [--mz-cell:2.5rem] [--mz-icon-size:1.25rem]' },
      lg: { cells: 'gap-2.5 text-xl [--mz-cell:3rem] [--mz-icon-size:1.5rem]' },
      xl: { cells: 'gap-3 text-2xl [--mz-cell:3.5rem] [--mz-icon-size:1.75rem]' },
    },
  },
  compoundVariants: [
    {
      joined: false,
      size: 'xs',
      class: { group: 'gap-1' },
    },
    {
      joined: false,
      size: 'sm',
      class: { group: 'gap-1.5' },
    },
    {
      joined: false,
      size: 'md',
      class: { group: 'gap-2' },
    },
    {
      joined: false,
      size: 'lg',
      class: { group: 'gap-2.5' },
    },
    {
      joined: false,
      size: 'xl',
      class: { group: 'gap-3' },
    },
  ],
  defaultVariants: {
    variant: 'outlined',
    size: 'md',
  },
})
