/** Where the drawing of a gauge goes: its box, its middle and the arc's radius. */
export interface GaugeGeometry {
  width: number
  height: number
  cx: number
  cy: number
  r: number
  /** Degrees from the top, clockwise, where the arc begins and ends. */
  start: number
  end: number
}

/** An arc this wide or less leaves no room in it: the text goes below its middle. */
export const OPEN_ARC = 200

/** How wide an arc is, from a third of a circle to nearly all of it. */
export function gaugeAngle(angle: number | undefined): number {
  return Math.min(340, Math.max(30, angle ?? 180))
}

/** The box of an arc of `angle` degrees, open at the bottom, with a line `thickness` thick. */
export function gaugeGeometry(size: number, thickness: number, angle: number): GaugeGeometry {
  const r = (size - thickness) / 2
  const half = angle / 2
  const cy = r + thickness / 2
  // The lowest point is an end of the arc, with its round cap below it. A narrow arc keeps
  // the top half of its circle, so the value has room below it.
  const bottom = Math.max(cy, cy - r * Math.cos(half * Math.PI / 180))
  return {
    width: size,
    height: bottom + thickness / 2,
    cx: size / 2,
    cy,
    r,
    start: -half,
    end: half,
  }
}

/** A point on a circle, at `degrees` from the top, clockwise. */
export function gaugePoint(geometry: Pick<GaugeGeometry, 'cx' | 'cy'>, radius: number, degrees: number): { x: number, y: number } {
  const angle = degrees * Math.PI / 180
  return {
    x: round(geometry.cx + radius * Math.sin(angle)),
    y: round(geometry.cy - radius * Math.cos(angle)),
  }
}

/** The path of the arc from one angle to another. */
export function gaugeArc(geometry: GaugeGeometry, from: number, to: number): string {
  const a = gaugePoint(geometry, geometry.r, from)
  const b = gaugePoint(geometry, geometry.r, to)
  const large = to - from > 180
    ? 1
    : 0
  return `M${a.x} ${a.y}A${round(geometry.r)} ${round(geometry.r)} 0 ${large} 1 ${b.x} ${b.y}`
}

function round(value: number): number {
  return Math.round(value * 1000) / 1000
}
