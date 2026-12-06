import type { AuthLogoArt } from '../components/auth/logos'
import type { LandingLook } from '../utils/landing'
import type { LabelColor } from '../utils/tone'
import type { ClassValue } from '../utils/tv'
import { Comment, Fragment, isVNode } from 'vue'

/** Whether what a slot gave has anything in it, so a slot for some items only leaves no empty box. */
export function hasContent(nodes: unknown): boolean {
  if (!Array.isArray(nodes))
    return nodes != null && nodes !== false && nodes !== ''
  return nodes.some(node => !isVNode(node)
    ? hasContent(node)
    : node.type === Comment
      ? false
      : node.type === Fragment
        ? hasContent(node.children)
        : true)
}

/** The level of a heading. */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

/** A link in a block: a footer column, a legal row, "Read the story". */
export interface LandingLink {
  label: string
  /** A route of the app. */
  to?: string | object
  /** An address outside the app. */
  href?: string
  /** Opens in a new tab, with `rel="noopener"`. */
  external?: boolean
}

/**
 * A logo: the name of one we ship (`github`, `x`, `linkedin`, `discord`, `youtube`, `bluesky`
 * and the providers of `MAuth`), an SVG as markup, or `{ viewBox, body }`.
 */
export type LandingLogo = string | AuthLogoArt

/** Props every landing block has. */
export interface LandingBlockProps {
  /**
   * How the block looks: `lined` cells between frame lines, `plain` whitespace only, `cards`
   * floating cards, `contrast` a dark band, `soft` tinted cards and pills. Inherits from the
   * frame it is in, else `lined`.
   */
  look?: LandingLook
  /** Accent of icons, tints and pills. The frame's or section's around it, else the look's: `tertiary` in `soft`, `primary` in the others. */
  color?: LabelColor
  /** Heading above the block. Replace it with the `header` slot, or leave it to a section header. */
  title?: string
  /** A line or two below the title. */
  description?: string
  /** Level of the heading. @default 2 */
  level?: HeadingLevel
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
}

/** Logos that are not sign-in providers, for social links and posts. Same source and licence as `AUTH_LOGOS`. */
export const BRAND_LOGOS: Record<string, AuthLogoArt> = {
  youtube: { viewBox: '0 0 256 180', body: '<path fill="#ff0000" d="M250.346 28.075A32.18 32.18 0 0 0 227.69 5.418C207.824 0 127.87 0 127.87 0S47.912.164 28.046 5.582A32.18 32.18 0 0 0 5.39 28.24c-6.009 35.298-8.34 89.084.165 122.97a32.18 32.18 0 0 0 22.656 22.657c19.866 5.418 99.822 5.418 99.822 5.418s79.955 0 99.82-5.418a32.18 32.18 0 0 0 22.657-22.657c6.338-35.348 8.291-89.1-.164-123.134"/><path fill="#fff" d="m102.421 128.06l66.328-38.418l-66.328-38.418z"/>' },
  bluesky: { viewBox: '0 0 256 226', body: '<path fill="#1185fe" d="M55.491 15.172c29.35 22.035 60.917 66.712 72.509 90.686c11.592-23.974 43.159-68.651 72.509-90.686C221.686-.727 256-13.028 256 26.116c0 7.818-4.482 65.674-7.111 75.068c-9.138 32.654-42.436 40.983-72.057 35.942c51.775 8.812 64.946 38 36.501 67.187c-54.021 55.433-77.644-13.908-83.696-31.676c-1.11-3.257-1.63-4.78-1.637-3.485c-.008-1.296-.527.228-1.637 3.485c-6.052 17.768-29.675 87.11-83.696 31.676c-28.445-29.187-15.274-58.375 36.5-67.187c-29.62 5.041-62.918-3.288-72.056-35.942C4.482 91.79 0 33.934 0 26.116C0-13.028 34.314-.727 55.491 15.172"/>' },
}

/** The names of the platforms we have logos for, as people write them. */
export const BRAND_NAMES: Record<string, string> = {
  github: 'GitHub',
  x: 'X',
  linkedin: 'LinkedIn',
  discord: 'Discord',
  youtube: 'YouTube',
  bluesky: 'Bluesky',
  slack: 'Slack',
  facebook: 'Facebook',
  twitch: 'Twitch',
  gitlab: 'GitLab',
}

/** `rel` and `target` of a link that leaves for another site in a new tab. */
export function externalAttrs(link: { external?: boolean }): Record<string, string> | undefined {
  return link.external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : undefined
}

/** The display face of big headings and figures, with the sans face until a page sets one. */
export const DISPLAY_FONT = 'font-[family-name:var(--mz-font-display,var(--font-sans))]'

/** The number of columns a block asks for → classes. One column in a narrow container, two from 42rem, all from 56rem. */
export const GRID_COLUMNS: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 @2xl:grid-cols-2',
  3: 'grid-cols-1 @2xl:grid-cols-2 @4xl:grid-cols-3',
  4: 'grid-cols-1 @2xl:grid-cols-2 @4xl:grid-cols-4',
  5: 'grid-cols-2 @2xl:grid-cols-3 @4xl:grid-cols-5',
  6: 'grid-cols-2 @2xl:grid-cols-3 @4xl:grid-cols-6',
}

/** How many columns a cell spans, never more than there are. */
export const COL_SPAN: Record<number, string> = {
  1: '',
  2: '@2xl:col-span-2',
  3: '@2xl:col-span-2 @4xl:col-span-3',
  4: '@2xl:col-span-2 @4xl:col-span-4',
}

/** Columns of a grid of five or six whose cells hold text: one column, then two, then all. */
export const WIDE_COLUMNS: Record<number, string> = {
  5: 'grid-cols-1 @2xl:grid-cols-2 @4xl:grid-cols-5',
  6: 'grid-cols-1 @2xl:grid-cols-2 @4xl:grid-cols-6',
}

/** Spans in such a grid: a cell of two is one of the two columns until all six are there. */
export const WIDE_COL_SPAN: Record<number, string> = {
  1: '',
  2: '@4xl:col-span-2',
  3: '@2xl:col-span-2 @4xl:col-span-3',
  4: '@2xl:col-span-2 @4xl:col-span-4',
  5: '@2xl:col-span-2 @4xl:col-span-5',
  6: '@2xl:col-span-2 @4xl:col-span-6',
}

/** How many rows a cell spans, once there is more than one column. */
export const ROW_SPAN: Record<number, string> = {
  1: '',
  2: '@2xl:row-span-2',
  3: '@2xl:row-span-3',
}

/** Clamps a count to a map's keys. */
export function clampTo(map: Record<number, string>, value: number | undefined, max = Infinity): string {
  const keys = Object.keys(map).map(Number)
  const n = Math.max(Math.min(...keys), Math.min(Math.round(value ?? 1), max, Math.max(...keys)))
  return map[n] ?? ''
}
