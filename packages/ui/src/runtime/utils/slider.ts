import { decimalsOf, roundTo } from './number'

export interface Scale {
  min: number
  max: number
  step: number
  /** The only values there are, in order. */
  values?: number[]
}

/** The nearest value that is possible. */
export function snap(value: number, { min, max, step, values }: Scale): number {
  if (values?.length) {
    return values.reduce((best, other) => Math.abs(other - value) < Math.abs(best - value)
      ? other
      : best)
  }
  const clamped = Math.min(max, Math.max(min, value))
  const decimals = Math.max(decimalsOf(step), decimalsOf(min))
  const last = Math.floor(roundTo((max - min) / step, 9))
  const near = roundTo(min + Math.min(last, Math.round((clamped - min) / step)) * step, decimals)
  // The end is possible as well when the steps do not lead there.
  return max - clamped < Math.abs(clamped - near)
    ? max
    : near
}

/** The value so many steps away. */
export function moveBy(value: number, steps: number, scale: Scale): number {
  const { values, min, max, step } = scale
  if (values?.length) {
    const index = values.indexOf(snap(value, scale))
    return values[Math.min(values.length - 1, Math.max(0, index + steps))]!
  }
  // From the end, which can be between two steps, back to a step.
  const position = roundTo((value - min) / step, 9)
  const from = steps > 0
    ? Math.floor(position)
    : Math.ceil(position)
  return Math.min(max, Math.max(min, roundTo(min + (from + steps) * step, Math.max(decimalsOf(step), decimalsOf(min)))))
}

export function fractionOf(value: number, { min, max }: Scale): number {
  return max > min
    ? Math.min(1, Math.max(0, (value - min) / (max - min)))
    : 0
}

export interface Segment {
  from: number
  to: number
  isFilled: boolean
  /** There is a thumb at this end, and the thumb can want some room. */
  thumbBefore: boolean
  thumbAfter: boolean
}

/** The line in pieces: from the start to the thumbs and to the end. All from 0 to 1. */
export function segmentsOf(thumbs: number[], origin: number): Segment[] {
  const filled: [number, number] = thumbs.length > 1
    ? [
        thumbs[0]!,
        thumbs.at(-1)!,
      ]
    : [
        Math.min(thumbs[0]!, origin),
        Math.max(thumbs[0]!, origin),
      ]
  // Both ends stay, also when a thumb is there: a piece of no length then has only its round end.
  const cuts = [
    0,
    ...new Set([
      ...filled,
      ...thumbs,
    ].filter(cut => cut > 0 && cut < 1)),
    1,
  ].sort((a, b) => a - b)
  return cuts.slice(1).map((to, index) => {
    const from = cuts[index]!
    return {
      from,
      to,
      isFilled: from >= filled[0] && to <= filled[1],
      thumbBefore: thumbs.includes(from),
      thumbAfter: thumbs.includes(to),
    }
  })
}
