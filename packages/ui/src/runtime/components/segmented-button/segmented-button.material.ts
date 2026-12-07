import { tv } from '../../utils/tv'

/**
 * Material 3 segmented button: one outlined container (in outline-variant, as outlined buttons), segments split by it, a
 * selected segment in the secondary container colour with a check mark before its text.
 * The heights match buttons and fields (42px at `md`).
 */
export const segmentedButtonMaterial = tv({
  slots: {
    root: 'isolate inline-flex max-w-full rounded-pill border border-outline-variant data-disabled:border-on-surface/12',
    segment: [
      'relative inline-flex min-w-0 cursor-pointer items-center justify-center border-s border-outline-variant font-medium whitespace-nowrap text-on-surface select-none first:border-s-0',
      'first:rounded-s-[inherit] last:rounded-e-[inherit] focus-ring focus-visible:z-10',
      'transition-[background-color,color] motion-200 ease-standard',
      'data-selected:bg-tone-container data-selected:text-on-tone-container',
      'data-disabled:pointer-events-none data-disabled:border-on-surface/12 data-disabled:text-on-surface/38 data-disabled:data-selected:bg-on-surface/12',
    ],
    check: 'relative shrink-0 transition-[opacity,scale] motion-200 ease-standard starting:scale-0 starting:opacity-0',
    icon: 'relative shrink-0',
    label: 'relative truncate',
  },
  variants: {
    variant: {
      outlined: {},
      tonal: {
        root: 'border-0 gap-1 bg-tone-container p-1',
        segment: 'border-s-0 rounded-[inherit] text-on-tone-container data-selected:bg-tone data-selected:text-on-tone',
      },
    },
    size: {
      xs: { root: 'h-7 text-xs [--mz-icon-size:0.875rem]', segment: 'gap-1 px-2.5' },
      sm: { root: 'h-9 text-sm [--mz-icon-size:1rem]', segment: 'gap-1.5 px-3' },
      md: { root: 'h-10.5 text-sm [--mz-icon-size:1.125rem]', segment: 'gap-2 px-4' },
      lg: { root: 'h-12 text-sm [--mz-icon-size:1.25rem]', segment: 'gap-2 px-5' },
      xl: { root: 'h-14 text-base [--mz-icon-size:1.5rem]', segment: 'gap-2.5 px-6' },
    },
    block: {
      true: { root: 'flex w-full', segment: 'flex-1 basis-0' },
    },
  },
  defaultVariants: {
    variant: 'outlined',
    size: 'md',
  },
})
