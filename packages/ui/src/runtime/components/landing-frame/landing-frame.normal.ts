import { tv } from '../../utils/tv'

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
  },
})
