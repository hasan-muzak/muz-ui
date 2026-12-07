import type { CalendarDate } from '@internationalized/date'
import { dayOf } from './contribution'
import { readDate, startOfWeek } from './date'

export type GanttScale = 'day' | 'week' | 'month'

/** A task as the layout needs it. */
export interface GanttSpan {
  start: unknown
  end?: unknown
}

export interface GanttRange {
  /** The first and last day shown, both whole. */
  from: CalendarDate
  to: CalendarDate
  /** How many days that is. */
  days: number
  scale: GanttScale
}

/** Up to five weeks day by day, up to about seven months week by week, and longer month by month. */
export function ganttScale(days: number): GanttScale {
  return days <= 35
    ? 'day'
    : days <= 210
      ? 'week'
      : 'month'
}

/** The days of a task: its first, and its last, which is the first when it has none or an earlier one. */
export function ganttDays(span: GanttSpan): { start: CalendarDate, end: CalendarDate } | undefined {
  const start = readDate(dayOf(span.start))
  if (!start)
    return undefined
  const end = readDate(dayOf(span.end))
  return {
    start,
    end: end && end.compare(start) > 0
      ? end
      : start,
  }
}

/**
 * The days shown: from the first task to the last, or `from` and `to`, out to whole weeks or
 * months on those scales. Nothing without a day.
 */
export function ganttRange(spans: GanttSpan[], options: { from?: string, to?: string, scale?: GanttScale, firstDay: number }): GanttRange | undefined {
  let first = readDate(options.from)
  let last = readDate(options.to)
  for (const span of spans) {
    const days = ganttDays(span)
    if (!days)
      continue
    if (!options.from && (!first || days.start.compare(first) < 0))
      first = days.start
    if (!options.to && (!last || days.end.compare(last) > 0))
      last = days.end
  }
  if (!first || !last || first.compare(last) > 0)
    return undefined
  const scale = options.scale ?? ganttScale(last.compare(first) + 1)
  if (scale === 'week') {
    first = startOfWeek(first, options.firstDay)
    last = startOfWeek(last, options.firstDay).add({ days: 6 })
  }
  else if (scale === 'month') {
    first = first.set({ day: 1 })
    last = last.set({ day: 1 }).add({ months: 1 }).subtract({ days: 1 })
  }
  return {
    from: first,
    to: last,
    days: last.compare(first) + 1,
    scale,
  }
}

/** Where a day begins, from 0 at the start of the first to 1 at the end of the last. */
export function ganttAt(range: GanttRange, day: CalendarDate): number {
  return day.compare(range.from) / range.days
}

export interface GanttTick {
  /** The day it begins. */
  date: string
  /** Where it begins and how wide it is, as fractions of the whole. */
  at: number
  width: number
}

/** The steps of the scale (days, weeks or months), and the longer ones above them (months, or years). */
export function ganttTicks(range: GanttRange, firstDay: number): { ticks: GanttTick[], periods: GanttTick[] } {
  const ticks: GanttTick[] = []
  const periods: GanttTick[] = []
  const step = range.scale === 'month'
    ? { months: 1 }
    : range.scale === 'week'
      ? { weeks: 1 }
      : { days: 1 }
  const end = range.to.add({ days: 1 })
  function push(list: GanttTick[], from: CalendarDate, to: CalendarDate): void {
    const a = Math.max(0, ganttAt(range, from))
    const b = Math.min(1, ganttAt(range, to))
    if (b > a) {
      list.push({
        date: (from.compare(range.from) < 0
          ? range.from
          : from).toString(),
        at: a,
        width: b - a,
      })
    }
  }
  const first = range.scale === 'week'
    ? startOfWeek(range.from, firstDay)
    : range.scale === 'month'
      ? range.from.set({ day: 1 })
      : range.from
  for (let date = first; date.compare(end) < 0; date = date.add(step))
    push(ticks, date, date.add(step))
  const long = range.scale === 'month'
    ? { years: 1 }
    : { months: 1 }
  const firstPeriod = range.scale === 'month'
    ? range.from.set({ month: 1, day: 1 })
    : range.from.set({ day: 1 })
  for (let date = firstPeriod; date.compare(end) < 0; date = date.add(long))
    push(periods, date, date.add(long))
  return { ticks, periods }
}
