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
