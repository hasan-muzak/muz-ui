import { tv } from '../../utils/tv'

const EDGE_STRIP = 'before:absolute before:inset-y-0 before:right-full before:w-16 after:absolute after:inset-y-0 after:left-full after:w-16 before:[mask-composite:intersect] after:[mask-composite:intersect] before:[mask-image:linear-gradient(to_left,black_25%,transparent),repeating-linear-gradient(black_0,rgb(0_0_0/0.3)_16rem,black_32rem)] after:[mask-image:linear-gradient(to_right,black_25%,transparent),repeating-linear-gradient(rgb(0_0_0/0.3)_0,black_16rem,rgb(0_0_0/0.3)_32rem)]'

/**
 * Normal theme. PROVISIONAL until its references arrive; slots and variants match Material.
 * The page of a landing site: its background and the two rails at the edges of the column,
 * behind the sections. The look decides the page's colour and the lines' strength; the
 * sections draw their own lines, marks and bands.
 */
export const landingFrameNormal = tv({
  slots: {
    root: 'relative isolate flex min-w-0 flex-col font-sans text-on-surface',
    // The same box as every section's column: as wide as the page plus the two rails.
    rails: 'pointer-events-none absolute inset-y-0 inset-x-0 mx-auto w-[calc(100%_-_2*var(--mz-page-margin))] max-w-[calc(var(--mz-page-width)_+_2px)] border-x border-transparent',
  },
  variants: {
    look: {
      lined: { root: 'bg-background' },
      plain: { root: 'bg-background [--mz-section-pad:8rem] max-sm:[--mz-section-pad:5rem]' },
      // `surface-container-low` is white in light, as the cards are: the page is one step darker.
      cards: { root: 'bg-surface-container py-2 [--mz-frame-bg:var(--mz-color-surface-container)] [--mz-section-pad:4.5rem] max-sm:[--mz-section-pad:3rem]' },
      contrast: { root: 'bg-background [--mz-frame-line:var(--mz-color-outline)] [--mz-frame-mark:var(--mz-color-on-surface)]' },
      soft: { root: 'bg-background' },
    },
    rails: {
      true: { rails: 'border-(--mz-frame-line)' },
    },
    // A strip outside each rail. Two masks: it fades to the window's edge, and it is denser
    // and thinner in turn down the page, out of step on the two sides.
    edge: {
      none: {},
      dots: {
        root: 'overflow-x-clip',
        rails: `${EDGE_STRIP} before:bg-[radial-gradient(circle,var(--mz-edge-ink)_1.5px,transparent_2px)] before:bg-size-[0.4375rem_0.4375rem] after:bg-[radial-gradient(circle,var(--mz-edge-ink)_1.5px,transparent_2px)] after:bg-size-[0.4375rem_0.4375rem] [--mz-edge-ink:color-mix(in_srgb,var(--mz-tone)_60%,transparent)]`,
      },
      hatch: {
        root: 'overflow-x-clip',
        rails: `${EDGE_STRIP} before:bg-[repeating-linear-gradient(135deg,var(--mz-edge-ink)_0_1px,transparent_1px_6px)] after:bg-[repeating-linear-gradient(135deg,var(--mz-edge-ink)_0_1px,transparent_1px_6px)] [--mz-edge-ink:color-mix(in_srgb,var(--mz-tone)_45%,transparent)]`,
      },
    },
  },
})
