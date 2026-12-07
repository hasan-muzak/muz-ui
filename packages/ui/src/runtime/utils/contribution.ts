import type { CalendarDate } from '@internationalized/date'
import type { ChartRow } from '../components/chart/chart'
import { readValue } from './chart'
import { readDate, startOfWeek } from './date'

/** A day of a contribution graph. */
export interface ContributionDay {
  /** `2026-12-07`. */
  date: string
  /** What the rows of the day add up to. 0 for a day without any. */
  value: number
  /** From 0, none, to `levels`, the most. */
  level: number
  /** The rows of `data` on that day. */
  rows: ChartRow[]
}

/** A tile: a day, or a place before the first or after the last that stays empty. */
export interface ContributionCell {
  /** Week by week, from the start: the column. */
  week: number
  /** Day of the week, from `firstDay`: the row. */
  weekday: number
  day?: ContributionDay
}

export interface ContributionGrid {
  /** First and last day shown. */
  from: string
  to: string
  weeks: number
  /** Row by row, from the first day of the week: `weekday * weeks + week`. */
  cells: ContributionCell[]
  /** Where a month begins: the column, and the first day of it in that column. */
  months: { week: number, date: string }[]
  /** All values together. */
  total: number
  /** The least value of each level from 1. */
  bounds: number[]
}

export interface ContributionOptions {
  /** Field with the day. */
  x: string
  /** Field with the value. */
  value: string
  /** The first day shown. A year before `to` when not set. */
  from?: string
  /** The last day shown. The last day of the data when not set. */
  to?: string
  /** 0 is Sunday. */
  firstDay: number
  /** Colours above none. */
  levels: number
  /** The least value of each level from 1, in place of the data's quantiles. As many levels as there are. */
  thresholds?: number[]
}

/** The day of a value: text such as `2026-12-07` or `2026-12-07T10:00`, or a `Date`, by its UTC day. */
export function dayOf(value: unknown): string | undefined {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime())
      ? undefined
      : value.toISOString().slice(0, 10)
  }
  return typeof value === 'string'
    ? readDate(value)?.toString()
    : undefined
}

/**
 * The least value of each level from 1: the smallest value above none, and then each that has
 * as many values below it, so the colours are used alike, as GitHub's are. Without values
 * above none, every level begins at 1.
 */
export function contributionBounds(values: number[], levels: number): number[] {
  const above = values.filter(value => value > 0).sort((a, b) => a - b)
  if (!above.length)
    return Array.from<number>({ length: levels }).fill(1)
  return Array.from({ length: levels }, (_, level) => above[Math.floor(level * above.length / levels)]!)
}

/** The level of a value: how many bounds it reaches. */
export function contributionLevel(value: number, bounds: number[]): number {
  return value > 0
    ? Math.max(1, bounds.filter(bound => value >= bound).length)
    : 0
}

/**
 * Rows of data as weeks of days, as GitHub shows contributions: a column for each week, a row
 * for each day of it. Rows on the same day add up, so raw events can be given as they are.
 * Nothing without a last day.
 */
export function contributionGrid(data: ChartRow[], options: ContributionOptions): ContributionGrid | undefined {
  const byDay = new Map<string, { value: number, rows: ChartRow[] }>()
  let last: string | undefined
  for (const row of data) {
    const date = dayOf(row[options.x])
    if (!date)
      continue
    const day = byDay.get(date) ?? { value: 0, rows: [] }
    day.value += readValue(row[options.value]) ?? 0
    day.rows.push(row)
    byDay.set(date, day)
    if (!last || date > last)
      last = date
  }
  const to = readDate(options.to ?? last)
  if (!to)
    return undefined
  const from = readDate(options.from) ?? to.subtract({ years: 1 }).add({ days: 1 })
  if (from.compare(to) > 0)
    return undefined

  const start = startOfWeek(from, options.firstDay)
  const weeks = Math.floor(to.compare(start) / 7) + 1
  const inRange: CalendarDate[] = []
  for (let date = from; date.compare(to) <= 0; date = date.add({ days: 1 }))
    inRange.push(date)
  const values = inRange.map(date => byDay.get(date.toString())?.value ?? 0)
  const bounds = options.thresholds?.length
    ? [...options.thresholds].sort((a, b) => a - b)
    : contributionBounds(values, options.levels)

  const cells: ContributionCell[] = Array.from({ length: weeks * 7 }, (_, index) => ({
    week: index % weeks,
    weekday: Math.floor(index / weeks),
  }))
  inRange.forEach((date, index) => {
    const offset = date.compare(start)
    const found = byDay.get(date.toString())
    cells[(offset % 7) * weeks + Math.floor(offset / 7)]!.day = {
      date: date.toString(),
      value: values[index]!,
      level: contributionLevel(values[index]!, bounds),
      rows: found?.rows ?? [],
    }
  })

  // A month is named at the first column with its first day, and the one cut off at the start only with room before the next.
  const months: ContributionGrid['months'] = []
  for (const date of inRange) {
    if (date.day === 1 || date === from) {
      months.push({
        week: Math.floor(date.compare(start) / 7),
        date: date.set({ day: 1 }).toString(),
      })
    }
  }
  if (months.length > 1 && from.day !== 1 && months[1]!.week - months[0]!.week < 4)
    months.shift()

  return {
    from: from.toString(),
    to: to.toString(),
    weeks,
    cells,
    months,
    total: values.reduce((sum, value) => sum + value, 0),
    bounds,
  }
}

/** The names of the days of the week, from `firstDay`, by a week whose days are known. */
export function weekdayDates(firstDay: number): string[] {
  // 4 January 2026 is a Sunday.
  const sunday = readDate('2026-01-04')!
  return Array.from({ length: 7 }, (_, row) => sunday.add({ days: (firstDay + row) % 7 }).toString())
}
