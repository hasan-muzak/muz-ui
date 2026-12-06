import type { LandingLink, LandingLogo } from '../../internal/landing'
import type { LandingLook } from '../../utils/landing'
import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'

/** `columns` the brand beside columns of links, `simple` everything in one quiet row, `centered` everything in the middle. */
export type SiteFooterLayout = 'columns' | 'simple' | 'centered'

/** A column of links, under its title. */
export interface SiteFooterColumn {
  title: string
  links: LandingLink[]
}

/** A profile on another site, shown as its logo. */
export interface SiteFooterSocial {
  /** `github`, `x`, `linkedin`, `discord`, `youtube`, `bluesky`, or any provider of `MAuth`: its logo and its name. */
  platform?: string
  href: string
  /** Its name for screen readers. The platform's name when not set. */
  label?: string
  /** A logo of the app's own: an SVG as markup, or `{ viewBox, body }`. */
  logo?: LandingLogo
  /** A Material Symbols icon instead of a logo, such as `rss_feed` or `mail`. */
  icon?: string
}

/** How the systems are, from a status page. */
export type SiteFooterState = 'operational' | 'degraded' | 'outage' | 'maintenance'

export interface SiteFooterStatus {
  /** @default 'operational' */
  state?: SiteFooterState
  /** Its own words. Each state has a text in `messages` when not set. */
  label?: string
  /** The status page. */
  href?: string
}

/** Every text of the footer, for other languages. */
export interface SiteFooterMessages {
  newsletterTitle: string
  newsletterLabel: string
  subscribe: string
  subscribed: string
  error: string
  /** Name of the links to profiles. */
  social: string
  operational: string
  degraded: string
  outage: string
  maintenance: string
  /** The scheme switch and its three buttons. */
  scheme: string
  light: string
  system: string
  dark: string
}

export const SITE_FOOTER_MESSAGES: SiteFooterMessages = {
  newsletterTitle: 'Stay in the loop',
  newsletterLabel: 'Email',
  subscribe: 'Subscribe',
  subscribed: 'Thanks. Look for a confirmation in your inbox.',
  error: 'That did not work. Please try again.',
  social: 'Follow us',
  operational: 'All systems normal',
  degraded: 'Some systems are slow',
  outage: 'Some systems are down',
  maintenance: 'Maintenance in progress',
  scheme: 'Colour scheme',
  light: 'Light',
  system: 'System',
  dark: 'Dark',
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface SiteFooterSlots {
  root?: string
  top?: string
  brand?: string
  logo?: string
  name?: string
  description?: string
  newsletter?: string
  columns?: string
  column?: string
  columnTitle?: string
  links?: string
  link?: string
  social?: string
  bottom?: string
  status?: string
  copyright?: string
  legal?: string
  wordmark?: string
}

export interface SiteFooterProps {
  /**
   * How the footer looks: `lined` lines between its parts, `plain` whitespace only, `cards` a
   * floating card, `contrast` a dark band, `soft` a tinted band. Inherits from the frame it is
   * in, else `lined`.
   */
  look?: LandingLook
  /** @default 'columns' */
  layout?: SiteFooterLayout
  /** Accent of the soft look and the newsletter button. The frame's or section's around it, else the look's: `tertiary` in `soft`, `primary` in the others. */
  color?: LabelColor
  /** The product's name, beside its logo. */
  brand?: string
  /** The product's logo: an SVG as markup, `{ viewBox, body }`, or a logo we ship by name. */
  logo?: LandingLogo
  /** A picture of the logo instead. */
  logoSrc?: string
  /** Where the brand leads. @default '/' */
  brandTo?: string | object
  /** A line or two about the product, below the brand. */
  description?: string
  columns?: SiteFooterColumn[]
  social?: SiteFooterSocial[]
  /** A field to subscribe, below the brand. The footer calls `onSubscribe` with the email. */
  newsletter?: boolean
  /** Called with the email. Busy until a promise is done; return a text to show it, throw to show the error. */
  onSubscribe?: (email: string) => unknown
  /** A pill with how the systems are, such as "All systems normal", leading to the status page. */
  status?: SiteFooterStatus
  /** Links on the last row: terms, privacy, cookies. */
  legal?: LandingLink[]
  /** "© 2026 Acme, Inc." */
  copyright?: string
  /** Light, system and dark buttons on the last row, for the page's scheme (`useColorScheme`). */
  schemeSwitch?: boolean
  /** The brand in giant letters at the very bottom, or other words. */
  wordmark?: boolean | string
  /** Every text, over the English ones. */
  messages?: Partial<SiteFooterMessages>
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: SiteFooterSlots
}
