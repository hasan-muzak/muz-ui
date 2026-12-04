import type { ComputedRef } from 'vue'
import { computed } from 'vue'
import { useMuzContext } from '../composables/useMuz'

export interface ProgressSettings {
  value?: number | null
  max?: number
  valueText?: string
}

export interface Progress {
  /** From 0 to 1. Nothing when it is not known. */
  fraction: ComputedRef<number | undefined>
  /** What is shown for the value. */
  text: ComputedRef<string | undefined>
  /** For the element that is the progress bar. */
  aria: ComputedRef<Record<string, unknown>>
  toFraction: (value: number) => number
}

/** What a bar and a circle have in common: numbers in, parts and words out. */
export function useProgress(props: ProgressSettings): Progress {
  const { locale } = useMuzContext()
  const max = computed(() => props.max && props.max > 0
    ? props.max
    : 100)
  const toFraction = (value: number): number => Math.min(1, Math.max(0, value / max.value || 0))
  const fraction = computed(() => typeof props.value === 'number'
    ? toFraction(props.value)
    : undefined)

  return {
    fraction,
    toFraction,
    text: computed(() => props.valueText ?? (fraction.value === undefined
      ? undefined
      // 99.6% is not done.
      : new Intl.NumberFormat(locale.value, { style: 'percent' }).format(Math.floor(fraction.value * 100 + 1e-9) / 100))),
    aria: computed(() => ({
      'role': 'progressbar',
      'aria-valuemin': 0,
      'aria-valuemax': max.value,
      'aria-valuenow': fraction.value === undefined
        ? undefined
        : fraction.value * max.value,
      'aria-valuetext': props.valueText,
    })),
  }
}
