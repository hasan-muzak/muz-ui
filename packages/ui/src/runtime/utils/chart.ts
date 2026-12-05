import type { ChartColor, ChartCurve, ChartFormat, ChartRow, ChartSeries, ChartStack, ChartXType } from '../components/chart/chart'
import { fromAbsolute } from '@internationalized/date'
import { nice, ticks as ticksOf, tickStep } from 'd3-array'
import { area, curveLinear, curveMonotoneX, curveStep, line } from 'd3-shape'
import { plainSpaces } from './date'
import { decimalsOf, roundTo } from './number'
import { isHour12 } from './time'
import { TONE_CLASS } from './tone'

/*
 * Everything a chart computes, without a page. Positions are from 0 to 100, percent
 * of the plot, so the server draws what the browser does and a new width needs no script.
 */

export type Value = number | null

export function readValue(value: unknown): Value {
  // Databases send decimals as text.
  const number = typeof value === 'string' && value.trim()
    ? Number(value)
    : value
  return typeof number === 'number' && Number.isFinite(number)
    ? number
    : null
}

/* ── Colours ── */

export const CHART_COLORS = 8
/** Colours of the theme that charts have their own version of. */
const OWN = [
  'success',
  'info',
  'warning',
  'error',
  'neutral',
]

/** `index` is where the series is written, so nothing changes colour when another one is hidden. */
export function chartColor(color: ChartColor | undefined, index: number, isAlone: boolean): string {
  if (typeof color === 'number' || (color && OWN.includes(color)))
    return `var(--mz-chart-${color})`
  if (color) {
    return color in TONE_CLASS
      ? `var(--mz-color-${color})`
      : color
  }
  if (isAlone)
    return 'var(--mz-color-primary)'
  // A ninth colour could not be told from the others.
  return index < CHART_COLORS
    ? `var(--mz-chart-${index + 1})`
    : 'var(--mz-chart-neutral)'
}

export interface Series extends ChartSeries {
  name: string
  css: string
}
export function readSeries(series: string | (string | ChartSeries)[] | undefined): Series[] {
  const list = [series ?? []].flat().map(entry => typeof entry === 'string'
    ? { key: entry }
    : entry)
  return list.map((entry, index) => ({
    ...entry,
    name: entry.name ?? entry.key.charAt(0).toUpperCase() + entry.key.slice(1),
    css: chartColor(entry.color, index, list.length === 1),
  }))
}

/* ── The axis of what is measured ── */

/** From where to where each value goes. */
export type Span = [from: number, to: number] | null

/** `values` is by series, then by row. */
export function layOut(values: Value[][], stacked: ChartStack | undefined, base = 0): Span[][] {
  if (!stacked) {
    return values.map(list => list.map(value => value === null
      ? null
      : [base, value]))
  }
  const rows = values[0]?.length ?? 0
  const above = Array.from<number>({ length: rows }).fill(0)
  const below = Array.from<number>({ length: rows }).fill(0)
  const sums = Array.from({ length: rows }, (_, row) => values.reduce((sum, list) => sum + Math.abs(list[row] ?? 0), 0))
  return values.map(list => list.map((given, row) => {
    const value = stacked === 'percent'
      ? (given ?? 0) / (sums[row] || 1)
      : given ?? 0
    const side = value < 0
      ? below
      : above
    const from = side[row]!
    side[row] = from + value
    return [from, from + value]
  }))
}

export interface Scale {
  min: number
  max: number
  ticks: number[]
  step: number
  /** 0 to 100. */
  at: (value: number) => number
}
export function createScale(spans: Span[][], options: {
  min?: number | 'auto'
  max?: number | 'auto'
  count: number
  /** Values that have to be on it as well. */
  also?: number[]
  stacked?: boolean
  percent?: boolean
}): Scale {
  const ends = [
    // Where a value starts only counts in a stack. Alone it starts wherever the axis does.
    ...spans.flatMap(list => list.flatMap(span => span
      ? options.stacked
        ? span
        : [span[1]]
      : [])),
    ...(options.also ?? []),
  ]
  // `Math.min(...)` has a limit, and a chart can have more points than that.
  let low = ends.reduce((a, b) => Math.min(a, b), Infinity)
  let high = ends.reduce((a, b) => Math.max(a, b), -Infinity)
  if (!ends.length)
    [low, high] = [0, 1]
  const areWhole = ends.every(Number.isInteger)
  if (options.min !== 'auto')
    low = options.min ?? Math.min(low, 0)
  if (options.max !== 'auto')
    high = options.max ?? Math.max(high, 0)
  if (low >= high)
    high = low + (Math.abs(low) || 1)
  if (options.percent)
    high = Math.min(high, 1)
  const [from, to] = [low, high]
  let count = options.count
  let step: number
  let ticks: number[]
  do {
    step = tickStep(from, to, count)
    // There is no half visitor.
    if (areWhole && !options.percent && step < 1)
      step = 1
    const fitting = Math.max(1, Math.min(count, (to - from) / step))
    const ends = nice(from, to, fitting)
    low = typeof options.min === 'number'
      ? from
      : ends[0]
    high = typeof options.max === 'number'
      ? to
      : ends[1]
    ticks = ticksOf(low, high, fitting)
    // Steps are 1, 2 or 5, so there can be more lines than were asked for.
  } while (ticks.length > options.count + 1 && --count > 0)
  return {
    min: low,
    max: high,
    ticks,
    step,
    at: value => (value - low) / (high - low) * 100,
  }
}

/* ── The axis of the rows ── */

const ISO = /^\d{4}-\d\d(?:-\d\d(?:[T ]\d\d:\d\d.*)?)?$/
const HAS_ZONE = /[T ].*(?:Z|[+-]\d\d:?\d\d)$/
const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

export interface Rows {
  type: ChartXType
  raw: unknown[]
  /** What decides the position: a moment, a number, or which one it is. */
  values: number[]
  /** What the clocks showed then, as if it were UTC. */
  walls: number[]
  /** 0 to 100. */
  at: number[]
  /** The shortest time between two rows. */
  gap: number
}

const isMoment = (value: unknown): boolean => value instanceof Date || (typeof value === 'string' && ISO.test(value))

export function offsetOf(time: number, zone: string): number {
  if (zone === 'UTC' || !Number.isFinite(time))
    return 0
  try {
    return fromAbsolute(time, zone).offset
  }
  catch {
    return 0
  }
}
/** Text without a zone says what the clocks showed, so none is applied to it. */
export function readMoment(value: unknown, zone: string): [time: number, wall: number] {
  if (typeof value === 'string' && !HAS_ZONE.test(value)) {
    const text = value.replace(' ', 'T')
    const time = Date.parse(text.length > 10
      ? `${text}Z`
      : text)
    return [time, time]
  }
  const time = value instanceof Date
    ? value.getTime()
    : typeof value === 'number'
      ? value
      : Date.parse(String(value).replace(' ', 'T'))
  return [time, time + offsetOf(time, zone)]
}

/** With `bands` each row has the same room, and its position is the middle of it. */
export function readRows(data: ChartRow[], key: string, options: { type?: ChartXType, zone: string, bands: boolean }): Rows {
  const raw: unknown[] = data.map(row => row[key])
  const given = raw.filter(value => value !== null && value !== undefined)
  const type = options.type ?? (given.length && given.every(isMoment)
    ? 'time'
    : given.length && given.every(value => typeof value === 'number')
      ? 'number'
      : 'category')
  const moments = type === 'time'
    ? raw.map(value => readMoment(value, options.zone))
    : []
  const values = type === 'time'
    ? moments.map(([time]) => time)
    : type === 'number'
      ? raw.map(Number)
      : raw.map((_, index) => index)
  const walls = moments.map(([, wall]) => wall)
  const low = values.reduce((a, b) => Math.min(a, b), Infinity)
  const high = values.reduce((a, b) => Math.max(a, b), -Infinity)
  return {
    type,
    raw,
    values,
    walls,
    at: values.map((value, index) => options.bands
      ? (index + 0.5) / values.length * 100
      : high > low
        ? (value - low) / (high - low) * 100
        : 50),
    gap: walls.slice(1).reduce((shortest, wall, index) => wall > walls[index]!
      ? Math.min(shortest, wall - walls[index]!)
      : shortest, Infinity),
  }
}

/** Where something else is on that axis, such as an event between two rows. */
export function placeOf(rows: Rows, value: unknown, zone: string, bands: boolean): number | undefined {
  const index = rows.raw.findIndex(raw => raw === value || (raw instanceof Date && value instanceof Date && raw.getTime() === value.getTime()))
  if (index >= 0)
    return rows.at[index]
  if (rows.type === 'category' || rows.values.length < 2)
    return undefined
  const position = rows.type === 'time'
    ? readMoment(value, zone)[0]
    : Number(value)
  if (bands) {
    const before = rows.values.findLastIndex(other => other <= position)
    return position > rows.values.at(-1)! + rows.gap
      ? undefined
      : rows.at[before]
  }
  const low = rows.values.reduce((a, b) => Math.min(a, b), Infinity)
  const high = rows.values.reduce((a, b) => Math.max(a, b), -Infinity)
  const at = (position - low) / (high - low) * 100
  return at >= 0 && at <= 100
    ? at
    : undefined
}

export function nearest(at: number[], position: number): number {
  let best = 0
  for (let index = 1; index < at.length; index++) {
    if (Math.abs(at[index]! - position) < Math.abs(at[best]! - position))
      best = index
  }
  return best
}

/* ── Text ── */

interface TimeStep {
  unit: 'minute' | 'hour' | 'day' | 'month' | 'year'
  every: number
  length: number
}
const step = (unit: TimeStep['unit'], length: number, ...every: number[]): TimeStep[] => every.map(count => ({ unit, every: count, length: length * count }))
/** Times people count in. */
const TIME_STEPS: TimeStep[] = [
  ...step('minute', MINUTE, 1, 5, 15, 30),
  ...step('hour', HOUR, 1, 3, 6, 12),
  ...step('day', DAY, 1, 2, 3, 7, 14),
  ...step('month', 28 * DAY, 1, 3, 6),
  ...step('year', 365 * DAY, 1, 2, 5, 10, 20),
]

/** Rows that begin such a step. Rows a day apart need not be at midnight, nor months at the first. */
function startsOf({ unit, every }: TimeStep, { walls, gap }: Rows): number[] {
  const isMidnight = (date: Date): boolean => gap >= 20 * HOUR || (date.getUTCHours() === 0 && date.getUTCMinutes() === 0)
  const isFirst = (date: Date): boolean => gap >= 27 * DAY || (date.getUTCDate() === 1 && isMidnight(date))
  let anchor: number | undefined
  return walls.flatMap((wall, index) => {
    const date = new Date(wall)
    let starts = false
    if (unit === 'minute') {
      starts = date.getUTCSeconds() === 0 && date.getUTCMinutes() % every === 0
    }
    else if (unit === 'hour') {
      starts = date.getUTCMinutes() === 0 && date.getUTCHours() % every === 0
    }
    else if (unit === 'day' && isMidnight(date)) {
      const day = Math.floor(wall / DAY)
      // Weeks begin on a Monday, as 5 January 1970 was. The others with the first day there is.
      anchor ??= every % 7
        ? day
        : 4
      starts = (day - anchor) % every === 0
    }
    else if (unit === 'month' && isFirst(date)) {
      starts = date.getUTCMonth() % every === 0
    }
    else if (unit === 'year' && isFirst(date)) {
      starts = (gap >= 360 * DAY || date.getUTCMonth() === 0) && date.getUTCFullYear() % every === 0
    }
    return starts
      ? [index]
      : []
  })
}

type DateText = (wall: number) => string
function dateText(locale: string, options: Intl.DateTimeFormatOptions): DateText {
  const format = new Intl.DateTimeFormat(locale, { calendar: 'gregory', ...options, timeZone: 'UTC' })
  return wall => Number.isFinite(wall)
    ? plainSpaces(format.format(wall))
    : ''
}
function clock(locale: string, withMinutes: boolean): Intl.DateTimeFormatOptions {
  return isHour12(locale)
    ? {
        hour: 'numeric',
        hour12: true,
        ...(withMinutes && { minute: '2-digit' }),
      }
    : { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }
}

function stepText({ unit }: TimeStep, locale: string): DateText {
  const year = dateText(locale, { year: 'numeric' })
  const month = dateText(locale, { month: 'short' })
  const day = dateText(locale, { month: 'short', day: 'numeric' })
  const time = dateText(locale, clock(locale, unit === 'minute'))
  if (unit === 'year')
    return year
  if (unit === 'month') {
    return wall => new Date(wall).getUTCMonth() === 0
      ? year(wall)
      : month(wall)
  }
  if (unit === 'day')
    return day
  return wall => wall % DAY === 0
    ? day(wall)
    : time(wall)
}

/** The whole of it, for the tooltip. */
export function titleText(rows: Rows, locale: string): (index: number) => string {
  if (rows.type === 'number') {
    const format = new Intl.NumberFormat(locale)
    return index => format.format(rows.values[index]!)
  }
  if (rows.type === 'category')
    return index => String(rows.raw[index] ?? '')
  const text = dateText(locale, rows.gap >= 360 * DAY && Number.isFinite(rows.gap)
    ? { year: 'numeric' }
    : rows.gap >= 27 * DAY && Number.isFinite(rows.gap)
      ? { month: 'long', year: 'numeric' }
      : rows.gap >= 20 * HOUR && rows.walls.every(wall => wall % DAY === rows.walls[0]! % DAY)
        ? {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }
        : {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            ...clock(locale, true),
          })
  return index => text(rows.walls[index]!)
}

export interface RowLabel {
  at: number
  text: string
  /** Room for it in percent, where a longer one is cut. */
  room?: number
}
/** Width of a character of an axis label, and the space to the next one. */
const CHARACTER = 6.2
const SPACE = 16

/** As many labels as fit beside each other, at rows that mean something. */
export function rowLabels(rows: Rows, options: {
  width: number
  locale: string
  bands: boolean
  text?: (index: number) => string
  /** For numbers, whose axis also has labels between the rows. */
  number?: (value: number) => string
}): RowLabel[] {
  const { width, locale, bands } = options
  const count = rows.raw.length
  if (!count)
    return []
  const longest = (texts: string[]): number => texts.reduce((most, text) => Math.max(most, text.length), 0) * CHARACTER
  const fits = (texts: string[]): boolean => texts.length * (longest(texts) + SPACE) <= width

  if (rows.type === 'number' && !bands) {
    const low = Math.min(...rows.values)
    const high = Math.max(...rows.values)
    const areWhole = rows.values.every(Number.isInteger)
    const format = new Intl.NumberFormat(locale)
    for (let wanted = 10; wanted > 1; wanted--) {
      // Nothing is between the first and the second week.
      const places = ticksOf(low, high, wanted).filter(place => !areWhole || Number.isInteger(place))
      const texts = places.map(options.number ?? (place => format.format(place)))
      if (fits(texts) || wanted === 2)
        return places.map((place, index) => ({ at: (place - low) / (high - low || 1) * 100, text: texts[index]! }))
    }
  }

  let text = options.text ?? titleText(rows, locale)
  if (rows.type === 'time') {
    // A single row has no time to the next one. The day is enough.
    const gap = Number.isFinite(rows.gap)
      ? rows.gap
      : DAY
    const steps = TIME_STEPS.filter(({ length }) => length >= gap * 0.9)
    for (const step of steps) {
      const starts = startsOf(step, rows)
      const own = options.text ?? (index => stepText(step, locale)(rows.walls[index]!))
      // One is not enough to read the others from.
      if (starts.length < Math.min(2, count) || starts.length > 60)
        continue
      const texts = starts.map(own)
      if (fits(texts) || count === 1)
        return starts.map((index, which) => ({ at: rows.at[index]!, text: texts[which]! }))
    }
    if (!options.text && steps[0]) {
      const own = stepText(steps[0], locale)
      text = index => own(rows.walls[index]!)
    }
  }

  const texts = rows.raw.map((_, index) => text(index))
  let every = 1
  // Names can be cut as long as something of them is left.
  if (!(bands && rows.type === 'category' && width / count >= 56)) {
    const needed = longest(texts) + SPACE
    every = Math.max(1, Math.ceil(count * needed / Math.max(width, needed)))
  }
  return texts.flatMap((text, index) => index % every
    ? []
    : [
        {
          at: rows.at[index]!,
          text,
          ...(bands && { room: every * 100 / count }),
        },
      ])
}

export interface ValueText {
  axis: (value: number) => string
  full: (value: number) => string
}
export function valueText(format: ChartFormat | undefined, locale: string, scale: Scale): ValueText {
  if (typeof format === 'function') {
    return {
      axis: value => format(value, 'axis'),
      full: value => format(value, 'tooltip'),
    }
  }
  const isLarge = Math.max(Math.abs(scale.min), Math.abs(scale.max)) >= 10_000
  const decimals = Math.min(6, decimalsOf(roundTo(format?.style === 'percent'
    ? scale.step * 100
    : scale.step, 9)))
  const axis = new Intl.NumberFormat(locale, {
    ...format,
    minimumFractionDigits: 0,
    maximumFractionDigits: isLarge
      ? 2
      : decimals,
    ...(isLarge && { notation: 'compact' }),
  })
  const full = new Intl.NumberFormat(locale, format)
  return {
    axis: value => plainSpaces(axis.format(value)),
    full: value => plainSpaces(full.format(value)),
  }
}

/* ── Shapes ── */

const CURVES = { linear: curveLinear, smooth: curveMonotoneX, step: curveStep }

/** One `d` for the line, and one for what is below it. Drawn in a box of 100 by 100. */
export function drawSeries(at: number[], spans: Span[], scale: Scale, options: { curve: ChartCurve, connect: boolean }): { line: string, area: string } {
  const inside = (value: number): number => Math.max(scale.min, Math.min(scale.max, value))
  type Point = [x: number, from: number, to: number] | null
  let points: Point[] = spans.map((span, index) => span && [at[index]!, 100 - scale.at(inside(span[0])), 100 - scale.at(span[1])])
  if (options.connect)
    points = points.filter(point => point !== null)
  const curve = CURVES[options.curve]
  const isDefined = (point: Point): boolean => point !== null
  return {
    line: line<Point>(point => point![0], point => point![2]).defined(isDefined).curve(curve).digits(2)(points) ?? '',
    area: area<Point>(point => point![0], point => point![1], point => point![2]).defined(isDefined).curve(curve).digits(2)(points) ?? '',
  }
}

/** Rows that have no neighbour to draw a line to. */
export function alone(spans: Span[]): number[] {
  return spans.flatMap((span, index) => span && !spans[index - 1] && !spans[index + 1]
    ? [index]
    : [])
}

/**
 * A made-up line for a chart without values, in a box of 100 by 100. It looks like real
 * traffic: it wanders, comes back and now and then jumps. Each `seed` has its own, so charts
 * beside each other differ, and the server and the browser draw the same one: there is
 * nothing but adding and multiplying, and the numbers are rounded.
 */
export function ghostLine(seed: string, points = 36): string {
  // FNV-1a, then a small generator from it.
  let state = 2166136261
  for (let index = 0; index < seed.length; index++)
    state = Math.imul(state ^ seed.charCodeAt(index), 16777619)
  const next = (): number => {
    state = (state + 0x6D2B79F5) | 0
    let value = Math.imul(state ^ (state >>> 15), 1 | state)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
  let level = 0.3 + next() * 0.4
  const path: string[] = []
  for (let index = 0; index < points; index++) {
    level += (next() - 0.5) * 0.22 + (0.45 - level) * 0.15
    level = Math.min(0.85, Math.max(0.08, level))
    const spike = next() < 0.08
      ? 0.2 + next() * 0.3
      : 0
    const height = Math.min(0.95, level + spike)
    const x = Math.round(index / (points - 1) * 1000) / 10
    const y = Math.round((92 - height * 70) * 10) / 10
    path.push(`${index ? 'L' : 'M'}${x} ${y}`)
  }
  return path.join('')
}
