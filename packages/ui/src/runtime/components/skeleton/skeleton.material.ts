import { tv } from '../../utils/tv'

/** Material has no skeleton. A tint of the text colour, so it fits on every background. */
export const skeletonMaterial = tv({
  slots: {
    root: 'block max-w-full',
    content: 'invisible block',
    // Forced colours have no tints.
    bar: 'block bg-current/10 forced-colors:border forced-colors:border-[GrayText]',
  },
  variants: {
    shape: {
      // The line is as tall as the text, and the bar as its letters.
      text: { root: 'w-full', bar: 'my-[calc((1lh-0.75em)/2)] h-[0.75em] rounded-xs not-first:last:w-3/5' },
      box: { root: 'h-24 w-full rounded-sm' },
      circle: { root: 'size-9 shrink-0 rounded-full' },
    },
    /** As large as what is in it. */
    covers: {
      true: { root: 'relative h-auto w-fit', bar: 'absolute inset-0' },
    },
    animation: {
      pulse: { bar: 'animate-skeleton-pulse motion-reduce:animate-none' },
      wave: { bar: 'relative overflow-hidden before:absolute before:inset-0 before:animate-skeleton-wave before:bg-linear-to-r before:from-transparent before:via-current/10 before:to-transparent motion-reduce:before:animate-none' },
      none: {},
    },
  },
  compoundVariants: [
    {
      covers: true,
      animation: 'wave',
      class: { bar: 'absolute' },
    },
    {
      shape: ['box', 'circle'],
      class: { bar: 'size-full rounded-[inherit]' },
    },
  ],
  defaultVariants: {
    shape: 'text',
    animation: 'pulse',
  },
})
