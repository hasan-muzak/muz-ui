const STEPS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['second', 60],
  ['minute', 60],
  ['hour', 24],
  ['day', 7],
  ['week', 4.345],
  ['month', 12],
  ['year', Number.POSITIVE_INFINITY],
]

/**
 * How long ago, or how soon, in words: `2 minutes ago`, `yesterday`, `in 3 days`. Under a
 * minute it is `now`. It depends on the clock, so it is only shown after mounting: the
 * server and the browser would write different things.
 */
export function relativeTime(when: Date | number, now: Date | number, locale = 'en'): string {
  const words = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  let amount = (+when - +now) / 1000
  if (Math.abs(amount) < 45)
    return words.format(0, 'second')
  for (const [unit, size] of STEPS) {
    if (Math.abs(amount) < size)
      return words.format(Math.round(amount), unit)
    amount /= size
  }
  return ''
}
