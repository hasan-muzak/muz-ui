import type { LandingLink, SiteFooterColumn, SiteFooterSocial } from '@muz/ui'

/** The site of a made-up product, Acme. */
export const acmeLogo = '<svg viewBox="0 0 28 28"><rect width="28" height="28" rx="7" fill="currentColor"/><path d="M8 20l6-12 6 12M10.5 15.5h7" stroke="var(--mz-color-surface)" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'

export const columns: SiteFooterColumn[] = [
  {
    title: 'Product',
    links: [
      { label: 'Deploy', href: '#footer' },
      { label: 'Observe', href: '#footer' },
      { label: 'Databases', href: '#footer' },
      { label: 'Pricing', href: '#footer' },
      { label: 'Changelog', href: '#footer' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'Documentation', href: '#footer' },
      { label: 'API reference', href: '#footer' },
      { label: 'CLI', href: '#footer' },
      { label: 'Status', href: '#footer' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#footer' },
      { label: 'Customers', href: '#footer' },
      { label: 'Careers', href: '#footer' },
      { label: 'Contact', href: '#footer' },
    ],
  },
]

export const social: SiteFooterSocial[] = [
  { platform: 'github', href: 'https://example.com/github' },
  { platform: 'x', href: 'https://example.com/x' },
  { platform: 'linkedin', href: 'https://example.com/linkedin' },
  { platform: 'discord', href: 'https://example.com/discord' },
  { platform: 'youtube', href: 'https://example.com/youtube' },
]

export const legal: LandingLink[] = [
  { label: 'Terms', href: '#footer' },
  { label: 'Privacy', href: '#footer' },
  { label: 'Cookies', href: '#footer' },
]
