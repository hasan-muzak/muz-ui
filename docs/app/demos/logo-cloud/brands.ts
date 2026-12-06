import type { LogoCloudItem } from '@muz/ui'

/**
 * Made-up companies with made-up wordmarks for the demos: a shape of their own colour and the
 * name in the text's colour. None of them is a real brand.
 */
function mark(shape: string, name: string, width: number, weight = 650): { viewBox: string, body: string } {
  return {
    viewBox: `0 0 ${width + 34} 32`,
    body: `${shape}<text x="34" y="23" fill="currentColor" font-size="21" font-weight="${weight}" letter-spacing="-0.4" textLength="${width}" lengthAdjust="spacingAndGlyphs">${name}</text>`,
  }
}

export const brands: LogoCloudItem[] = [
  {
    name: 'Acme',
    logo: mark('<path fill="#e8590c" d="M14 4 26 27H2z"/>', 'acme', 54, 700),
  },
  {
    name: 'Globex',
    logo: mark('<circle cx="14" cy="16" r="11" fill="none" stroke="#1971c2" stroke-width="4"/><circle cx="14" cy="16" r="4" fill="#1971c2"/>', 'Globex', 72),
  },
  {
    name: 'Initech',
    logo: mark('<rect x="5" y="7" width="18" height="18" rx="3" fill="#2f9e44" transform="rotate(45 14 16)"/>', 'INITECH', 92, 700),
  },
  {
    name: 'Lumen',
    logo: mark('<circle cx="14" cy="16" r="6" fill="#f59f00"/><g stroke="#f59f00" stroke-width="2.5" stroke-linecap="round"><path d="M14 2v4M14 26v4M0 16h4M24 16h4M4 6l3 3M21 23l3 3M4 26l3-3M21 9l3-3"/></g>', 'lumen', 66),
  },
  {
    name: 'Kestrel',
    logo: mark('<path fill="#7048e8" d="M2 22C8 8 18 4 27 5c-5 3-8 7-9 12 4-1 7 0 9 2-8 0-15 2-25 3z"/>', 'Kestrel', 80),
  },
  {
    name: 'Parallax',
    logo: mark('<path fill="#0c8599" d="M8 6h10l-6 20H2z"/><path fill="#0c8599" opacity=".5" d="M18 6h10l-6 20H12z"/>', 'parallax', 92),
  },
  {
    name: 'Meridian',
    logo: mark('<path fill="#d6336c" d="M2 24a12 12 0 0 1 24 0z"/><rect x="2" y="26" width="24" height="3" rx="1.5" fill="#d6336c"/>', 'Meridian', 98),
  },
  {
    name: 'Quanta',
    logo: mark('<path fill="currentColor" d="M14 3l11 6.5v13L14 29 3 22.5v-13z"/><circle cx="14" cy="16" r="4" fill="#fab005"/>', 'quanta', 74),
  },
]

/** The same with a line about what they did and a link, for case studies. */
export const stories: LogoCloudItem[] = brands.slice(0, 6).map((brand, i) => ({
  ...brand,
  description: [
    'Cut build times from 14 minutes to 3 across 40 services.',
    'Moved 2 billion requests a day without a single page.',
    'Shipped a customer portal in two weeks instead of a quarter.',
    'Answers support tickets in seconds with the search API.',
    'Lowered their cloud bill by 38% in the first month.',
    'Runs every preview deployment of their 120 engineers.',
  ][i],
  link: { label: 'Read the story', href: 'https://example.com/stories' },
}))
