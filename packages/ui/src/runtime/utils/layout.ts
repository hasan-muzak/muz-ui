/** Where the navigation of a layout leaves for a drawer: under 768, 1024 or 1280px of the layout's own width. */
export type LayoutBreakpoint = 'md' | 'lg' | 'xl'

/** The width in `rem`, for measuring. Container queries count in the root's `rem` too. */
export const LAYOUT_BREAKPOINT_REM: Record<LayoutBreakpoint, number> = { md: 48, lg: 64, xl: 80 }

/**
 * Container queries on the layout, so a layout in a box behaves as on a screen of its width.
 * Complete strings, for Tailwind to find.
 */
export const LAYOUT_NARROW_ONLY: Record<LayoutBreakpoint, string> = {
  md: '@3xl/app:hidden',
  lg: '@5xl/app:hidden',
  xl: '@7xl/app:hidden',
}
export const LAYOUT_WIDE_ONLY: Record<LayoutBreakpoint, string> = {
  md: 'hidden @3xl/app:flex',
  lg: 'hidden @5xl/app:flex',
  xl: 'hidden @7xl/app:flex',
}
