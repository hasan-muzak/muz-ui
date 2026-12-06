import { tv } from '../../utils/tv'

/**
 * Normal theme. PROVISIONAL until its references arrive; slots and variants match Material.
 * A fragment shader behind content. Until its first frame, and where WebGL is missing, a
 * gradient of the tone over the surface (or the poster) stands in; the canvas fades in over it.
 */
export const shaderNormal = tv({
  slots: {
    root: 'relative isolate overflow-hidden',
    fallback: [
      'pointer-events-none absolute inset-0 bg-surface bg-cover bg-center',
      'bg-[radial-gradient(80%_60%_at_20%_10%,color-mix(in_srgb,var(--mz-tone)_22%,transparent),transparent),radial-gradient(70%_60%_at_85%_85%,color-mix(in_srgb,var(--mz-tone)_14%,transparent),transparent)]',
    ],
    canvas: 'pointer-events-none absolute inset-0 block size-full opacity-0 transition-opacity motion-300 ease-standard data-ready:opacity-100',
    content: 'relative',
  },
  variants: {
    poster: {
      true: { fallback: 'bg-none' },
    },
  },
})
