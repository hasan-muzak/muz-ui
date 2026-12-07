import type { CohortRow } from '@badelellc/ui'

/** Days after the install that are columns. */
export const DAYS = [0, 1, 3, 7, 14, 30, 60, 90]
export const periods = DAYS.map(day => `Day ${day}`)

/** How many of a hundred come back on a day: a steep fall, then slow. */
function curve(day: number) {
  return day === 0
    ? 1
    : 0.34 * (day + 1) ** -0.52
}

/**
 * Weeks of installs and how many came back, the same on the server and in the browser.
 * A cohort has only the days it is old enough for, so the young ones end early.
 */
export function cohorts(weeks = 13, today = Date.UTC(2026, 11, 5)): CohortRow[] {
  const names = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', timeZone: 'UTC' })
  return Array.from({ length: weeks }, (_, index) => {
    const noise = (seed: number) => Math.abs(Math.sin((index + 1) * seed) * 43758.5453) % 1
    const start = today - (weeks - index) * 7 * 86_400_000
    const age = Math.floor((today - start) / 86_400_000)
    const size = Math.round(12_000 + noise(1.7) * 9_000)
    // Some weeks keep people better than others.
    const mood = 0.9 + noise(4.3) * 0.2
    const values = DAYS.filter(day => day <= age - 6).map(day => Math.round(size * Math.min(1, curve(day) * (day === 0
      ? 1
      : mood))))
    return {
      key: start,
      label: `Week of ${names.format(start)}`,
      size,
      values,
    }
  })
}
