import type { AccentFamily } from '../../color/roles'
import type { LandingLook } from '../../utils/landing'
import type { ClassValue } from '../../utils/tv'

export type FaqLayout = 'stack' | 'columns' | 'side'

/** One question. Extra fields are passed on to the slots. */
export interface FaqItem {
  question: string
  /** Plain text: it is also what search engines get with `structuredData`. Use the `answer` slot for markup. */
  answer: string
  /** Identifies it in `v-model`. Its position when not set. */
  value?: string
  [key: string]: unknown
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface FaqSlots {
  root?: string
  /** The grid of the heading and the questions. */
  frame?: string
  /** The title, the description and the `aside` slot. */
  header?: string
  title?: string
  description?: string
  aside?: string
  /** What holds the accordions. */
  body?: string
  /** The root of each accordion. */
  accordion?: string
}

export interface FaqProps {
  items: FaqItem[]
  /** Heading of the block. */
  title?: string
  description?: string
  /** `stack` one column under the heading, `columns` two, `side` the heading beside one. @default 'side' */
  layout?: FaqLayout
  /** How the block looks. Inherits from the landing frame around it, else `lined`. */
  look?: LandingLook
  /** Several answers open at once. */
  multiple?: boolean
  /** Level of the title; the questions are one below. @default 2 */
  headingLevel?: 2 | 3 | 4 | 5
  /**
   * Adds the questions as schema.org `FAQPage` in JSON-LD, which search engines read. Only for
   * questions the page itself answers, as their guidelines ask.
   */
  structuredData?: boolean
  /** Accent family of the open item. The frame's or section's around it, else the look's: `tertiary` in `soft`, `primary` in the others. */
  color?: AccentFamily
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: FaqSlots
}

/** The JSON-LD of `FAQPage`, safe inside a `<script>`: a `<` cannot end it. */
export function faqStructuredData(items: FaqItem[]): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': items.map(item => ({
      '@type': 'Question',
      'name': item.question,
      'acceptedAnswer': { '@type': 'Answer', 'text': item.answer },
    })),
  }).replace(/</g, '\\u003c')
}
