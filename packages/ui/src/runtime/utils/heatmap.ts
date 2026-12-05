import type { ChartRow } from '../components/chart/chart'
import { readValue } from './chart'

/** What a column or a row of a heatmap is: a name, a number or a moment. */
export type HeatmapKey = string | number | Date

/** One tile: where it is, and its value, or `null` where there is none. */
export interface HeatmapCell {
  x: HeatmapKey
  y: HeatmapKey
  value: number | null
  /** The first row of `data` that is in it. */
  row?: ChartRow
}

export interface HeatmapGrid {
  columns: HeatmapKey[]
  rows: HeatmapKey[]
  /** Row by row, from the top start. */
  cells: HeatmapCell[]
}

/** The same moment twice is one column, though two `Date`s are never equal. */
function idOf(key: unknown): unknown {
  return key instanceof Date
    ? key.getTime()
    : key
}

/**
 * Rows of data as tiles: a column for each `x` and a row for each `y`, in the order they are
 * first seen, or of `xValues` and `yValues`, which also have those without data. Rows with the
 * same `x` and `y` add up, so raw events can be given as they are.
 */
export function heatmapGrid(data: ChartRow[], fields: { x: string, y: string, value: string, xValues?: HeatmapKey[], yValues?: HeatmapKey[] }): HeatmapGrid {
  const columns = fields.xValues
    ? [...fields.xValues]
    : []
  const rows = fields.yValues
    ? [...fields.yValues]
    : []
  const columnAt = new Map(columns.map((key, index) => [
    idOf(key),
    index,
  ]))
  const rowAt = new Map(rows.map((key, index) => [
    idOf(key),
    index,
  ]))
  const found: { column: number, row: number, value: number | null, source: ChartRow }[] = []
  for (const source of data) {
    const x = source[fields.x] as HeatmapKey
    const y = source[fields.y] as HeatmapKey
    if (x === undefined || x === null || y === undefined || y === null)
      continue
    if (!columnAt.has(idOf(x))) {
      // Given columns are all there are.
      if (fields.xValues)
        continue
      columnAt.set(idOf(x), columns.length)
      columns.push(x)
    }
    if (!rowAt.has(idOf(y))) {
      if (fields.yValues)
        continue
      rowAt.set(idOf(y), rows.length)
      rows.push(y)
    }
    found.push({
      column: columnAt.get(idOf(x))!,
      row: rowAt.get(idOf(y))!,
      value: readValue(source[fields.value]),
      source,
    })
  }
  const cells: HeatmapCell[] = rows.flatMap(y => columns.map(x => ({ x, y, value: null })))
  for (const { column, row, value, source } of found) {
    const cell = cells[row * columns.length + column]!
    cell.row ??= source
    if (value !== null)
      cell.value = (cell.value ?? 0) + value
  }
  return { columns, rows, cells }
}

export interface HeatmapScaleOptions {
  /** Where the colours begin. The smallest value, or 0 when none is below it. */
  min?: number
  /** Where they end. The largest value. */
  max?: number
  /** A value in the middle, such as no change: below it is another colour. */
  center?: number
  /** Colours in this many steps, in place of a smooth scale. */
  steps?: number
}

/**
 * How strong the colour of a value is, from 0 to 1, and whether it is below `center`. With a
 * center both sides go as far as the one that goes furthest, so the same distance is the same
 * colour. Rounded to four places, as server and browser can differ in the last digits.
 */
export function heatmapScale(values: number[], options: HeatmapScaleOptions = {}): (value: number) => { heat: number, below: boolean } {
  const low = options.min ?? Math.min(0, ...values)
  const high = options.max ?? Math.max(low, ...values)
  const { center, steps } = options
  const span = center === undefined
    ? high - low
    : Math.max(high - center, center - low)
  const step = (heat: number): number => {
    const clamped = Math.max(0, Math.min(1, heat))
    const stepped = steps && steps > 0 && clamped > 0
      ? Math.ceil(clamped * steps) / steps
      : clamped
    return Math.round(stepped * 10_000) / 10_000
  }
  return (value) => {
    if (center === undefined) {
      return {
        heat: step(span > 0
          ? (value - low) / span
          : 1),
        below: false,
      }
    }
    return {
      heat: step(span > 0
        ? Math.abs(value - center) / span
        : 0),
      below: value < center,
    }
  }
}
