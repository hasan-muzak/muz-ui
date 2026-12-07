import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const progressCircleNormal = tv({
  slots: {
    root: 'relative inline-flex size-(--mz-circle) shrink-0 items-center justify-center align-middle',
    svg: 'absolute inset-0 size-full',
    track: 'fill-none stroke-tone opacity-20',
    bar: 'fill-none stroke-tone [stroke-linecap:round] forced-colors:stroke-[Highlight]',
    content: 'relative flex items-center justify-center text-[length:calc(var(--mz-circle)*0.25)] leading-none font-medium text-on-surface tabular-nums',
    /** The hourglass that stands for it while animations are off. */
    icon: 'relative text-tone',
  },
  variants: {
    unknown: {
      true: { svg: 'animate-spinner-turn', bar: 'animate-spinner-dash' },
      false: {
        svg: '-rotate-90',
        // A dash of no length would still have its round ends.
        bar: '[stroke-dasharray:calc(var(--mz-progress)*var(--mz-c)*1px)_calc(var(--mz-c)*2px)] [stroke-opacity:clamp(0,var(--mz-progress)*1000,1)] transition-[stroke-dasharray] motion-300 ease-standard',
        track: '',
      },
    },
  },
})
