import type { CohortRelative, CohortRow, CohortScale } from '../components/cohort-table/cohort-table'

const isNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value)

/** The values of a cohort as they are shown: as they are, or a share of its size or of its first value. */
export function cohortShown(row: CohortRow, relative: CohortRelative): (number | null)[] {
  const base = relative === 'size'
    ? row.size
    : relative === 'first'
      ? row.values[0]
      : 1
  return row.values.map((value) => {
    if (!isNumber(value))
      return null
    if (!relative)
      return value
    return isNumber(base) && base !== 0
      ? value / base
      : null
  })
}

/**
 * The mean of each period over the cohorts that have it. Weighted by size when all have one,
 * so a cohort of ten does not count as much as one of ten thousand.
 */
export function cohortMeans(shown: (number | null)[][], sizes: (number | undefined)[], periods: number): (number | null)[] {
  const weighted = sizes.length > 0 && sizes.every(size => isNumber(size) && size > 0)
  return Array.from({ length: periods }, (_, period) => {
    let sum = 0
    let weight = 0
    shown.forEach((values, row) => {
      const value = values[period]
      if (value === null || value === undefined)
        return
      const of = weighted
        ? sizes[row]!
        : 1
      sum += value * of
      weight += of
    })
    return weight
      ? sum / weight
      : null
  })
}

/**
 * Where each value is between the lowest and the highest, from 0 to 1: of the whole table,
 * or of its period. Where all are the same, they are all high. Rounded to four places: the
 * server and the browser can differ in the last digits of a division, and a colour cannot.
 */
export function cohortHeat(shown: (number | null)[][], scale: CohortScale, periods: number): (number | null)[][] {
  const range = (values: number[]) => values.length
    ? [
        Math.min(...values),
        Math.max(...values),
      ] as const
    : [0, 0] as const
  const all = range(shown.flat().filter(isNumber))
  const columns = Array.from({ length: periods }, (_, period) => range(shown.map(values => values[period]).filter(isNumber)))
  return shown.map(values => values.map((value, period) => {
    if (value === null)
      return null
    const [low, high] = scale === 'table'
      ? all
      : columns[period]!
    return high === low
      ? 1
      : Math.round((value - low) / (high - low) * 10_000) / 10_000
  }))
}
