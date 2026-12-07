import { tv } from '../../utils/tv'

/**
 * PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const gaugeNormal = tv({
  slots: {
    root: 'relative inline-flex w-(--mz-gauge) max-w-full shrink-0 flex-col align-middle text-on-surface',
    dial: 'relative',
    svg: 'block h-auto w-full overflow-visible',
    track: 'fill-none stroke-surface-container-high [stroke-linecap:round]',
    band: 'fill-none stroke-(--mz-band) opacity-30 forced-color-adjust-none [print-color-adjust:exact]',
    // The dash grows along the arc, whose length is 1. One of no length would still have its round ends.
    bar: [
      'fill-none stroke-(--mz-series) [stroke-linecap:round] forced-color-adjust-none [print-color-adjust:exact] forced-colors:stroke-[Highlight]',
      '[stroke-dasharray:calc(var(--mz-progress)*1px)_2px] [stroke-opacity:clamp(0,var(--mz-progress)*1000,1)]',
      'transition-[stroke-dasharray,stroke] motion-500 ease-standard',
    ],
    target: 'fill-none stroke-on-surface [stroke-linecap:round] forced-colors:stroke-[CanvasText]',
    content: 'pointer-events-none absolute inset-x-0 flex flex-col items-center px-[12%] text-center',
    value: 'max-w-full truncate text-[length:calc(var(--mz-gauge)*0.17)] leading-none font-semibold tracking-tight tabular-nums',
    label: 'mt-[0.25em] max-w-full truncate text-[length:max(0.6875rem,calc(var(--mz-gauge)*0.075))] leading-tight text-on-surface-variant',
    limits: 'flex justify-between text-[length:max(0.6875rem,calc(var(--mz-gauge)*0.065))] leading-tight text-on-surface-variant tabular-nums',
    limit: 'min-w-0 truncate',
    skeleton: 'h-[1em] w-[2.5em] text-[length:calc(var(--mz-gauge)*0.17)]',
  },
  variants: {
    open: {
      // A half circle or less: the value sits on the line between its ends.
      true: { content: 'justify-end' },
      // Past a half: in the middle of the circle.
      false: { content: '-translate-y-1/2 justify-center' },
    },
  },
})
