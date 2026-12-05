import type { ChartColor, ChartRow } from '../components/chart/chart'
import { arc } from 'd3-shape'
import { chartColor, readValue } from './chart'

export interface Slice {
  key: string
  name: string
  value: number
  css: string
  /** Its row. What is together in the last slice has none. */
  row?: ChartRow
}

/** Rows with the same name are one slice. Colours stay with the order of the rows, or with the name. */
export function readSlices(data: ChartRow[], options: {
  x: string
  series: string
  max: number
  othersLabel: string
  colors?: ChartColor[] | Record<string, ChartColor>
}): Slice[] {
  const byName = new Map<string, { value: number, row: ChartRow }>()
  for (const row of data) {
    const name = String(row[options.x] ?? '')
    const known = byName.get(name)
    // Less than nothing has no place in a circle.
    const value = Math.max(0, readValue(row[options.series]) ?? 0)
    byName.set(name, { value: value + (known?.value ?? 0), row: known?.row ?? row })
  }
  const all = [...byName].map(([name, entry]) => ({ key: name, name, ...entry }))
  const limit = Math.max(2, options.max)
  const large = new Set(all.length > limit
    ? [...all].sort((a, b) => b.value - a.value).slice(0, limit - 1)
    : all)
  const own = (name: string, index: number): ChartColor | undefined => Array.isArray(options.colors)
    ? options.colors[index]
    : options.colors?.[name]
  const slices: Slice[] = all.filter(entry => large.has(entry)).map((entry, index) => ({
    ...entry,
    css: chartColor(own(entry.name, index), index, false),
  }))
  if (large.size < all.length) {
    slices.push({
      key: options.othersLabel,
      name: options.othersLabel,
      value: all.reduce((sum, entry) => large.has(entry)
        ? sum
        : sum + entry.value, 0),
      css: chartColor(own(options.othersLabel, slices.length) ?? 'neutral', 0, false),
    })
  }
  return slices
}

/** A slice that is almost nothing is still a line to see and to point at. The others give it the room. */
export function visibleShares(shares: number[], least: number): number[] {
  const isSmall = (share: number): boolean => share > 0 && share < least
  const small = shares.filter(isSmall)
  const rest = shares.reduce((sum, share) => isSmall(share)
    ? sum
    : sum + share, 0)
  // So many that there is no room to give.
  if (!small.length || small.length * least > 0.5)
    return shares
  return shares.map(share => isSmall(share)
    ? least
    : share / rest * (1 - small.length * least))
}

/** Half the width of the box of 100. The rest is for the slice that is pointed at, which grows. */
export const DONUT_RADIUS = 48

/** The `d` of each slice in a box of 100 by 100. `shares` are the parts of the whole, which a hidden slice has none of. */
export function drawSlices(shares: number[], options: {
  /** From 0 to 100: how much of the radius. */
  thickness: number
  half: boolean
  gap: number
  corner: number
}): { d: string, from: number, to: number }[] {
  const full = options.half
    ? Math.PI
    : 2 * Math.PI
  const begin = options.half
    ? -Math.PI / 2
    : 0
  const draw = arc<{ from: number, to: number }>()
    .innerRadius(DONUT_RADIUS * (1 - Math.min(100, options.thickness) / 100))
    .outerRadius(DONUT_RADIUS)
    .cornerRadius(options.corner)
    .startAngle(({ from }) => begin + from * full)
    .endAngle(({ to }) => begin + to * full)
    // A gap that is as wide outside as inside.
    .padRadius(DONUT_RADIUS)
    .padAngle(shares.filter(share => share > 0.0001).length > 1
      ? options.gap / DONUT_RADIUS
      : 0)
  draw.digits(2)
  let sum = 0
  return shares.map((share) => {
    const from = sum
    sum += share
    return {
      from,
      to: sum,
      d: share > 0.0001
        ? draw({ from, to: sum })!
        : '',
    }
  })
}
