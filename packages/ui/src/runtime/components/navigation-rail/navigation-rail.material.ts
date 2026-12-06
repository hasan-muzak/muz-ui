import { tv } from '../../utils/tv'

/**
 * Material 3 navigation rail: 80dp wide, a 56×32dp pill behind the icon of the current
 * destination and a 12sp label below. The state layer is on the pill, as in the spec, but
 * reacts to the whole destination, which is the target.
 */
export const navigationRailMaterial = tv({
  slots: {
    root: 'flex h-full w-20 shrink-0 flex-col items-center gap-2 py-3 text-on-surface-variant',
    header: 'flex shrink-0 flex-col items-center gap-2 pb-3',
    items: 'm-0 flex w-full list-none flex-col items-center gap-3 p-0',
    /** Places at the bottom, such as settings. */
    end: 'm-0 flex w-full list-none flex-col items-center gap-3 p-0',
    place: 'flex w-full justify-center',
    item: [
      'group/rail relative flex w-full cursor-pointer flex-col items-center gap-1 rounded-sm px-1 pb-0.5 text-center outline-none select-none',
      'data-disabled:pointer-events-none data-disabled:text-on-surface/38 forced-colors:data-disabled:text-[GrayText]',
    ],
    indicator: [
      'relative flex h-[calc(var(--mz-icon-size)+0.5rem)] w-[calc(var(--mz-icon-size)+2rem)] items-center justify-center rounded-pill transition-[background-color,color] motion-200 ease-standard [--mz-icon-size:1.5rem]',
      'before:absolute before:inset-0 before:rounded-[inherit] before:bg-current before:opacity-0 before:transition-opacity before:motion-100',
      'group-hover/rail:before:opacity-hover group-active/rail:before:opacity-pressed',
      // The ring is around the pill, where the eye is, not the whole target.
      'outline-[length:var(--mz-focus-ring-width)] outline-offset-2 outline-transparent outline-solid group-focus-visible/rail:outline-(--mz-focus-ring-color) forced-colors:outline-[Canvas]',
      'group-current/rail:bg-tone-container group-current/rail:text-on-tone-container',
      'forced-colors:group-current/rail:bg-[Highlight] forced-colors:group-current/rail:text-[HighlightText] forced-colors:group-current/rail:forced-color-adjust-none',
    ],
    icon: 'relative',
    // Regular, as the rows beside it; the spec's medium weight looked a size larger. The current one stands out.
    label: 'max-w-full truncate text-sm/5 transition-colors motion-200 group-current/rail:font-medium group-current/rail:text-on-surface group-data-disabled/rail:text-inherit',
    badge: 'absolute start-[calc(50%+0.375rem)] top-0.5',
    footer: 'mt-auto flex w-full shrink-0 flex-col items-center gap-3 pt-3',
    /** Who is signed in, at the very bottom. */
    account: '',
  },
  variants: {
    align: {
      start: {},
      center: { items: 'my-auto' },
    },
  },
})

export type NavigationRailUi = ReturnType<typeof navigationRailMaterial>
