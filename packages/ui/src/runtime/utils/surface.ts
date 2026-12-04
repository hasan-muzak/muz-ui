/** Shadow depths a component's `elevation` prop accepts. */
export type Elevation = 0 | 1 | 2 | 3 | 4 | 5

/** How a component's container stands out from what is behind it. */
export interface SurfaceProps {
  /** Shadow depth, from the theme's scale. `0` removes the shadow. The theme decides when not set. */
  elevation?: Elevation
  /** Draw a thin line around it, or remove the theme's with `false`. Goes well with `:elevation="0"`. The theme decides when not set. */
  bordered?: boolean
}

// Written out in full so Tailwind's scanner finds every class name.
const ELEVATION_CLASS: Record<Elevation, string> = {
  0: 'shadow-none',
  1: 'shadow-elevation-1',
  2: 'shadow-elevation-2',
  3: 'shadow-elevation-3',
  4: 'shadow-elevation-4',
  5: 'shadow-elevation-5',
}

/** `elevation` and `bordered` props → classes. Nothing for a prop that is not set, so the recipe's stay. */
export function surfaceClass(props: SurfaceProps, line = 'border border-outline-variant', noLine = 'border-0'): (string | false)[] {
  return [
    props.elevation !== undefined && ELEVATION_CLASS[props.elevation],
    props.bordered === true && line,
    props.bordered === false && noLine,
  ]
}
