/** Which way a number should go. `none` when neither is good or bad, such as visits to a status page. */
export type MetricBetter = 'higher' | 'lower' | 'none'
/** How the change is written: by how much in percent, or the difference itself. */
export type MetricChangeMode = 'percent' | 'difference'
/** How values are written: options for `Intl.NumberFormat`, or a function. */
export type MetricFormat = Intl.NumberFormatOptions | ((value: number) => string)

export interface MetricChange {
  direction: 'up' | 'down' | 'same'
  /** Without a sign, as the arrow says which way. A share in `percent`, so `0.404` is 40.4%. */
  amount: number
  tone: 'good' | 'bad' | 'neutral'
}

/**
 * From `previous` to `value`. There is none without both numbers, and no percent of nothing:
 * from 0 to 5 is not a rise of some percent.
 */
export function metricChange(value: unknown, previous: unknown, options: { mode: MetricChangeMode, better: MetricBetter }): MetricChange | undefined {
  if (typeof value !== 'number' || typeof previous !== 'number' || !Number.isFinite(value) || !Number.isFinite(previous))
    return undefined
  // Nothing then and nothing now says nothing.
  if (value === 0 && previous === 0)
    return undefined
  const difference = value - previous
  if (options.mode === 'percent' && previous === 0 && difference !== 0)
    return undefined
  const amount = Math.abs(options.mode === 'percent' && difference !== 0
    ? difference / Math.abs(previous)
    : difference)
  const direction = difference > 0
    ? 'up'
    : difference < 0
      ? 'down'
      : 'same'
  const isGood = (direction === 'up') === (options.better === 'higher')
  return {
    direction,
    amount,
    tone: direction === 'same' || options.better === 'none'
      ? 'neutral'
      : isGood
        ? 'good'
        : 'bad',
  }
}

/** Short by default, as a metric is read at a glance: `1.01K`. */
export function metricText(format: MetricFormat | undefined, locale: string): (value: number) => string {
  if (typeof format === 'function')
    return format
  const intl = new Intl.NumberFormat(locale, format ?? { notation: 'compact', maximumFractionDigits: 2 })
  return value => intl.format(value)
}
