import { tv } from '../../utils/tv'

/** Material 3 linear progress: round ends, a gap between what is done and what is not, and a dot where it ends. */
export const progressBarMaterial = tv({
  slots: {
    root: 'flex w-full min-w-0 flex-col gap-1.5 text-sm/5',
    header: 'flex min-w-0 items-baseline justify-between gap-3',
    label: 'min-w-0 truncate font-medium text-on-surface',
    value: 'ms-auto shrink-0 text-on-surface-variant tabular-nums',
    track: 'relative w-full shrink-0 overflow-hidden rounded-pill [--mz-progress-gap:0.25rem] forced-colors:outline',
    /** Moves both parts at once, with a transform only. */
    mover: 'absolute inset-0 rounded-[inherit] translate-x-[calc((var(--mz-progress)-1)*100%)] transition-[translate] motion-300 ease-standard rtl:translate-x-[calc((1-var(--mz-progress))*100%)]',
    bar: 'absolute inset-0 rounded-[inherit] bg-tone forced-colors:bg-[Highlight]',
    // The gap is not there before there is something to be apart from.
    rest: 'absolute inset-y-0 start-[calc(100%+min(var(--mz-progress-gap),var(--mz-progress)*100%))] rounded-[inherit] w-full bg-tone/20',
    buffer: 'absolute inset-y-0 start-[calc(var(--mz-progress)*100%+var(--mz-progress-gap,0px))] end-[calc((1-var(--mz-buffer))*100%)] rounded-[inherit] bg-tone/25 transition-[inset-inline-start,inset-inline-end] motion-300 ease-standard',
    stop: 'absolute end-0 top-1/2 aspect-square h-full max-h-1 -translate-y-1/2 rounded-[inherit] bg-tone',
    /** The long one of the two bars that run while nobody knows how long it takes. */
    longBar: 'animate-progress-long',
    /** The short one, after it. */
    shortBar: 'animate-progress-short motion-reduce:hidden',
  },
  variants: {
    size: {
      xs: { track: 'h-0.5' },
      sm: { track: 'h-1' },
      md: { track: 'h-1.5' },
      lg: { track: 'h-2.5' },
      xl: { track: 'h-4' },
    },
    /** Nobody knows how far it is. */
    unknown: {
      true: { track: 'bg-tone/20' },
    },
    /** Animations are off, and a bar that stands still would look like a value. */
    still: {
      true: { bar: 'bg-transparent bg-[repeating-linear-gradient(-45deg,var(--mz-tone)_0_4px,transparent_4px_8px)] opacity-60 forced-colors:forced-color-adjust-none' },
    },
  },
  compoundVariants: [
    // With less motion it fades in place.
    {
      unknown: true,
      still: false,
      class: { bar: 'motion-reduce:inset-0 motion-reduce:animate-skeleton-pulse' },
    },
  ],
  defaultVariants: {
    size: 'sm',
  },
})
