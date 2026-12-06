import { tv } from '../../utils/tv'

/** PROVISIONAL styling until the reference screenshots for this theme arrive. */
export const avatarNormal = tv({
  slots: {
    // Everything inside is a share of the size, so a class such as `size-16` is enough to change it.
    root: [
      'relative inline-flex size-(--mz-avatar) shrink-0 rounded-full align-middle font-medium select-none',
      'text-[length:var(--mz-avatar-font,calc(var(--mz-avatar)*0.38))] leading-none',
    ],
    // The line is above the picture. Forced colours show it when it is transparent too.
    box: [
      'relative flex min-w-0 grow items-center justify-center overflow-hidden rounded-[inherit] mask-(image:--mz-avatar-cut)',
      'after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-transparent',
    ],
    // The alternative text of a picture that has not arrived would not fit.
    image: 'size-full object-cover text-transparent',
    // In the middle of what a group leaves to see.
    // A line of text has its middle above that of capitals, so the line is cut to them. Firefox cannot yet.
    initials: [
      'me-[calc(var(--mz-avatar-hidden,0)*100cqw)] text-[length:var(--mz-avatar-font,42cqw)] whitespace-nowrap',
      '[text-box:trim-both_cap_alphabetic] not-supports-[text-box:trim-both_cap_alphabetic]:pt-[0.1em]',
    ],
    icon: 'me-[calc(var(--mz-avatar-hidden,0)*100cqw)] [--mz-icon-size:var(--mz-avatar-font,62cqw)]',
    badge: '',
    // The second letter goes where two would be too small to read.
    secondInitial: '@max-[1.375rem]:hidden',
    ripple: 'mask-(image:--mz-avatar-cut)',
  },
  variants: {
    variant: {
      tonal: { root: 'text-on-tone-container', box: 'bg-tone-tint' },
      outlined: { root: 'text-on-surface', box: 'bg-surface after:border-outline-variant' },
      filled: { root: 'text-on-tone', box: 'bg-tone' },
    },
    size: {
      xs: { root: '[--mz-avatar:1.25rem]' },
      sm: { root: '[--mz-avatar:1.5rem]' },
      md: { root: '[--mz-avatar:2.25rem]' },
      lg: { root: '[--mz-avatar:2.5rem]' },
      xl: { root: '[--mz-avatar:3.5rem]' },
    },
    content: {
      // Seen through a picture that is partly transparent, and at its edge.
      image: { box: 'bg-tone-tint' },
      letters: { box: '@container' },
      icon: { box: '@container' },
      // The size follows what is in it.
      slot: { box: '[&>img]:size-full [&>img]:object-cover' },
    },
    pressable: {
      true: { root: 'cursor-pointer focus-ring' },
    },
    // What is at the corner. It sits in a hole, which fits on every background. In a group
    // the next avatar is at the end, so `--mz-avatar-side` moves it to the start.
    badge: {
      // Painted like its hole. A box this small is rounded to whole pixels, which shows.
      dot: {
        box: [
          'mask-[radial-gradient(19%_19%_at_var(--mz-avatar-side,var(--mz-avatar-at))_var(--mz-avatar-at),transparent_calc(100%-0.5px),black_100%),var(--mz-avatar-cut,linear-gradient(black,black))] mask-intersect',
          'rtl:mask-[radial-gradient(19%_19%_at_calc(100%-var(--mz-avatar-side,var(--mz-avatar-at)))_var(--mz-avatar-at),transparent_calc(100%-0.5px),black_100%),var(--mz-avatar-cut,linear-gradient(black,black))]',
        ],
        badge: [
          // A quarter larger on every side: a dot at the corner of a square sticks out of the box, and a gradient is cut at its own.
          'pointer-events-none absolute -inset-1/4 forced-color-adjust-none forced-colors:[--mz-tone:CanvasText]',
          'bg-[radial-gradient(calc(13%/1.5)_calc(13%/1.5)_at_calc((var(--mz-avatar-side,var(--mz-avatar-at))_+_25%)/1.5)_calc((var(--mz-avatar-at)_+_25%)/1.5),var(--mz-tone)_calc(100%-0.5px),transparent_100%)]',
          'rtl:bg-[radial-gradient(calc(13%/1.5)_calc(13%/1.5)_at_calc((125%_-_var(--mz-avatar-side,var(--mz-avatar-at)))/1.5)_calc((var(--mz-avatar-at)_+_25%)/1.5),var(--mz-tone)_calc(100%-0.5px),transparent_100%)]',
        ],
      },
      slot: {
        box: [
          'mask-[radial-gradient(28%_28%_at_var(--mz-avatar-side,var(--mz-avatar-at))_var(--mz-avatar-at),transparent_calc(100%-0.5px),black_100%),var(--mz-avatar-cut,linear-gradient(black,black))] mask-intersect',
          'rtl:mask-[radial-gradient(28%_28%_at_calc(100%-var(--mz-avatar-side,var(--mz-avatar-at)))_var(--mz-avatar-at),transparent_calc(100%-0.5px),black_100%),var(--mz-avatar-cut,linear-gradient(black,black))]',
        ],
        badge: [
          'absolute start-[calc(var(--mz-avatar-side,var(--mz-avatar-at))-23%)] top-[calc(var(--mz-avatar-at)-23%)] flex size-[46%] items-center justify-center',
          'text-on-surface [--mz-icon-size:calc(var(--mz-avatar)*0.46)] *:size-full *:[--mz-avatar-cut:initial] *:[--mz-avatar-font:initial] *:[--mz-avatar-hidden:0]',
        ],
      },
    },
    // The corner of a circle is further in.
    round: {
      true: { root: '[--mz-avatar-at:85.4%]' },
      false: { root: '[--mz-avatar-at:94%]' },
    },
  },
  defaultVariants: {
    variant: 'tonal',
    size: 'md',
  },
})

/** Each avatar ends where the next begins. Cut out and not covered with a line, which would need the colour behind it. */
export const avatarGroupNormal = tv({
  slots: {
    root: 'isolate inline-flex max-w-full items-center align-middle *:focus-visible:z-1',
    more: 'w-auto min-w-(--mz-avatar)',
    count: '[text-box:trim-both_cap_alphabetic] not-supports-[text-box:trim-both_cap_alphabetic]:pt-[0.1em]',
    popover: '',
    list: 'm-0 flex list-none flex-col gap-2 p-0',
    listItem: 'flex min-w-0 items-center gap-2',
    name: 'truncate',
    rest: 'text-on-surface-variant',
  },
  variants: {
    overlap: {
      none: { root: 'flex-wrap gap-1' },
      sm: { root: '[--mz-avatar-overlap:0.15]' },
      md: { root: '[--mz-avatar-overlap:0.25]' },
      lg: { root: '[--mz-avatar-overlap:0.4]' },
    },
    round: {
      true: {},
      false: {},
    },
  },
  // Not on the avatar itself: a mask also cuts off what is outside its corners, such as a dot.
  // The one with focus is whole.
  compoundVariants: [
    {
      overlap: ['sm', 'md', 'lg'],
      class: { root: '[--mz-avatar-side:14.6%] *:not-last:not-focus-visible:[--mz-avatar-hidden:var(--mz-avatar-overlap)] *:not-first:-ms-[calc(var(--mz-avatar,2rem)*var(--mz-avatar-overlap))]' },
    },
    {
      overlap: ['sm', 'md', 'lg'],
      round: true,
      class: {
        root: [
          'ltr:*:not-last:not-focus-visible:[--mz-avatar-cut:radial-gradient(55%_55%_at_calc(150%-var(--mz-avatar-overlap)*100%)_50%,transparent_calc(100%-0.5px),black_100%)]',
          'rtl:*:not-last:not-focus-visible:[--mz-avatar-cut:radial-gradient(55%_55%_at_calc(var(--mz-avatar-overlap)*100%-50%)_50%,transparent_calc(100%-0.5px),black_100%)]',
        ],
      },
    },
    {
      overlap: ['sm', 'md', 'lg'],
      round: false,
      class: {
        root: [
          'ltr:*:not-last:not-focus-visible:[--mz-avatar-cut:linear-gradient(to_right,black_calc(95%-var(--mz-avatar-overlap)*100%),transparent_0)]',
          'rtl:*:not-last:not-focus-visible:[--mz-avatar-cut:linear-gradient(to_left,black_calc(95%-var(--mz-avatar-overlap)*100%),transparent_0)]',
        ],
      },
    },
  ],
  defaultVariants: {
    overlap: 'md',
  },
})
