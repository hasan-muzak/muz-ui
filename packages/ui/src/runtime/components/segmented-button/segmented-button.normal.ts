import { tv } from '../../utils/tv'

/**
 * Normal theme segmented button: a filled track with the selected segment raised on it.
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const segmentedButtonNormal = tv({
  slots: {
    root: 'isolate inline-flex max-w-full gap-0.5 rounded-md bg-surface-container p-0.5',
    segment: [
      'relative inline-flex min-w-0 cursor-pointer items-center justify-center rounded-[inherit] font-medium whitespace-nowrap text-on-surface-variant select-none',
      'focus-ring focus-visible:z-10 hover:text-on-surface',
      'transition-[background-color,color,box-shadow] motion-150 ease-standard',
      'data-selected:bg-surface-bright data-selected:text-tone data-selected:shadow-elevation-1',
      'data-disabled:pointer-events-none data-disabled:opacity-50',
    ],
    check: 'relative shrink-0 transition-[opacity,scale] motion-150 ease-standard starting:scale-0 starting:opacity-0',
    icon: 'relative shrink-0',
    label: 'relative truncate',
  },
  variants: {
    variant: {
      outlined: {},
      tonal: {
        root: 'gap-1 bg-tone-container p-1',
        segment: 'rounded-[inherit] text-on-tone-container hover:text-on-tone-container data-selected:bg-tone data-selected:text-on-tone data-selected:shadow-none',
      },
    },
    size: {
      xs: { root: 'h-7 text-xs [--mz-icon-size:0.875rem]', segment: 'gap-1 px-2' },
      sm: { root: 'h-9 text-sm [--mz-icon-size:1rem]', segment: 'gap-1.5 px-2.5' },
      md: { root: 'h-10.5 text-sm [--mz-icon-size:1.125rem]', segment: 'gap-1.5 px-3.5' },
      lg: { root: 'h-12 text-sm [--mz-icon-size:1.25rem]', segment: 'gap-2 px-4' },
      xl: { root: 'h-14 text-base [--mz-icon-size:1.5rem]', segment: 'gap-2 px-5' },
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
