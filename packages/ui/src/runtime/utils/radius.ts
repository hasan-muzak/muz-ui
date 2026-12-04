/** Corner sizes a component's `radius` prop accepts. */
export type Radius = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'

/**
 * `radius` prop → class. These are the theme's shape tokens, so `md` is the
 * theme's medium corner and everything is square in `sharp` mode. Written out
 * in full so Tailwind's scanner finds every class name.
 */
export const RADIUS_CLASS: Record<Radius, string> = {
  none: 'rounded-none',
  xs: 'rounded-xs',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  full: 'rounded-pill',
}

/** The two corners at the top only, for something that stands on a line. */
export const RADIUS_TOP_CLASS: Record<Radius, string> = {
  none: 'rounded-t-none',
  xs: 'rounded-t-xs',
  sm: 'rounded-t-sm',
  md: 'rounded-t-md',
  lg: 'rounded-t-lg',
  xl: 'rounded-t-xl',
  full: 'rounded-t-pill',
}

/** The two corners at the start only, for something beside a line. */
export const RADIUS_START_CLASS: Record<Radius, string> = {
  none: 'rounded-s-none',
  xs: 'rounded-s-xs',
  sm: 'rounded-s-sm',
  md: 'rounded-s-md',
  lg: 'rounded-s-lg',
  xl: 'rounded-s-xl',
  full: 'rounded-s-pill',
}
