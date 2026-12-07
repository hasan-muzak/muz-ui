import { tv } from '../../utils/tv'

/** Material 3 circular progress, with the same gap as the bar. */
export const progressCircleMaterial = tv({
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
        track: '[stroke-linecap:round] transition-[stroke-dasharray,stroke-dashoffset] motion-300 ease-standard [--mz-gap:min(var(--mz-w)+var(--mz-w)*0.5+1.5,var(--mz-progress)*var(--mz-c))] [--mz-rest:calc((1-var(--mz-progress))*var(--mz-c)-2*var(--mz-gap))] [stroke-dasharray:max(0px,var(--mz-rest)*1px)_calc(var(--mz-c)*2px)] [stroke-dashoffset:calc((var(--mz-progress)*var(--mz-c)+var(--mz-gap))*-1px)] [stroke-opacity:clamp(0,var(--mz-rest),1)]',
      },
    },
  },
})
