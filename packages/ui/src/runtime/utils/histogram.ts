import type { HistogramRange, HistogramTime } from '../components/histogram/histogram'
import { readMoment } from './chart'
import { plainSpaces } from './date'
import { isHour12 } from './time'

/** Times of a bar, and between two labels. People count in these. */
const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const STEPS = [
  ...[1, 2, 5, 10, 20, 50, 100, 200, 500],
  ...[1, 2, 5, 10, 15, 30].map(count => count * SECOND),
  ...[1, 2, 5, 10, 15, 30].map(count => count * MINUTE),
  ...[1, 2, 3, 6, 12].map(count => count * HOUR),
  ...[1, 2, 7, 14, 28, 56, 84, 168, 364, 728].map(count => count * DAY),
]

/** The first round time that is long enough. Of counts that already have steps it is whole ones, and their own if that will do. */
export function pickStep(least: number, gap = 0): number {
  if (gap >= least)
    return gap
  return STEPS.find(step => step >= least && (!gap || step % gap === 0))
    ?? (gap
      ? Math.ceil(least / gap) * gap
      : Math.ceil(least / (7 * DAY)) * 7 * DAY)
}

export const barStep = (span: number, bars: number, gap = 0): number => pickStep(span / Math.max(1, bars) * 0.75, gap)

/**
 * Time of a bar in milliseconds for such a range. Where the events are counted on a server,
 * count them in these steps, beginning at whole ones: `Math.floor(time / step) * step`.
 */
export function histogramInterval([from, to]: HistogramRange, bars = 60): number {
  return barStep(readMoment(to, 'UTC')[0] - readMoment(from, 'UTC')[0], bars)
}

/** The shortest time between two rows. */
export function gapOf(times: number[]): number {
  const sorted = [
    ...new Set(times),
  ].sort((a, b) => a - b)
  const gap = sorted.slice(1).reduce((shortest, time, index) => Math.min(shortest, time - sorted[index]!), Infinity)
  return Number.isFinite(gap)
    ? gap
    : 0
}

/** Begins at a round time of the clocks, and weeks on a Monday, as 5 January 1970 was. */
export function floorTo(time: number, step: number, offset: number): number {
  const anchor = step % (7 * DAY)
    ? 0
    : 4 * DAY
  return Math.floor((time + offset - anchor) / step) * step + anchor - offset
}

export function startsBetween(from: number, to: number, step: number, offset: number): number[] {
  const starts: number[] = []
  for (let start = floorTo(from, step, offset); start < to; start += step)
    starts.push(start)
  return starts
}

/** Given back like it was given. */
export function writeLike(sample: HistogramTime | undefined, time: number): HistogramTime {
  if (typeof sample === 'number')
    return time
  if (sample instanceof Date)
    return new Date(time)
  const text = new Date(time).toISOString()
  return typeof sample === 'string' && !/(?:Z|[+-]\d{2}:?\d{2})$/i.test(sample)
    ? text.slice(0, text.endsWith('.000Z')
        ? 19
        : 23)
    : text
}

/** Writes what the clocks show. `wall` is that time as if it were in UTC. */
export function clockText(locale: string, options: {
  date?: boolean
  time?: 'minute' | 'second' | 'millisecond' | false
  hour12?: boolean
}): (wall: number) => string {
  const { time = 'minute' } = options
  const is12 = options.hour12 ?? isHour12(locale)
  const format = new Intl.DateTimeFormat(locale, {
    calendar: 'gregory',
    timeZone: 'UTC',
    ...(options.date && { month: 'short', day: 'numeric' }),
    ...(time && {
      hour: is12
        ? 'numeric'
        : '2-digit',
      minute: '2-digit',
      ...(is12
        ? { hour12: true }
        : { hourCycle: 'h23' }),
    }),
    ...((time === 'second' || time === 'millisecond') && { second: '2-digit' }),
    ...(time === 'millisecond' && { fractionalSecondDigits: 3 as const }),
  })
  return wall => plainSpaces(format.format(wall))
}

/** A label of the axis: the day where one begins, else the time. */
export function stepLabel(locale: string, step: number, hour12?: boolean): (wall: number) => string {
  const day = clockText(locale, { date: true, time: false })
  const time = clockText(locale, {
    hour12,
    time: step < SECOND
      ? 'millisecond'
      : step < MINUTE
        ? 'second'
        : 'minute',
  })
  return wall => wall % DAY === 0
    ? day(wall)
    : time(wall)
}
