import type { LocationQuery, LocationQueryRaw } from 'vue-router'
import type { Control, PropMeta } from '~~/shared/meta'
import meta from 'virtual:muz-docs-meta'
import { attribute, kebab, parseDefault, resolveProps } from '../utils/playground'
import { announcement, cta, hero } from './content'

/**
 * The landing studio's model: which blocks the page has, in which order, the props of each,
 * and the presets. Everything is plain data, so the whole page is one query string.
 *
 * The query holds only what differs from `BASE` (the "Lined" preset): `look=soft`,
 * `hero.layout=split`, `pricing.section.pad=sm`, `pricing.heading.title=…`, `order=…` and
 * `hide=…`. An empty value means "not set", so a preset's value can be cleared.
 */

export type SectionId
  = | 'header'
    | 'hero'
    | 'logos'
    | 'stats'
    | 'bento'
    | 'rows'
    | 'grid'
    | 'testimonials'
    | 'pricing'
    | 'calculator'
    | 'compare'
    | 'faq'
    | 'cta'
    | 'footer'

/** The three sets of props a block has in the studio. */
export type Part = 'block' | 'heading' | 'section'

export interface SectionDef {
  id: SectionId
  label: string
  icon: string
  /** Tag of the block. */
  component: string
  /** In an `MLandingSection` of its own (all but the header and the hero, which is a section). */
  wrapped: boolean
  /** An `MSectionHeader` in a section before the block. */
  heading: boolean
  /** Stays at the top or the bottom of the page. */
  pinned?: boolean
  /** More props without a control here, besides `HIDDEN`. */
  hide?: string[]
  /** Controls in place of the inferred ones. */
  controls?: Record<string, Control>
  /** Props the copied code binds to data, by name: `items: 'bento'`. */
  data?: Record<string, string>
}

/** Props that make no sense to edit on a page: parts, ids, levels and words for other languages. */
const HIDDEN = [
  'class',
  'ui',
  'as',
  'level',
  'headingLevel',
  'itemLevel',
  'disableAnimation',
  'locale',
  'currency',
]

/** Props whose empty value comes from the frame or the section around the block. */
export const INHERITED = [
  'look',
  'color',
  'mark',
  'lines',
  'rails',
  'guides',
  'scheme',
]

export const SECTIONS: SectionDef[] = [
  {
    id: 'header',
    label: 'Header',
    icon: 'web_asset',
    component: 'MSiteHeader',
    wrapped: false,
    heading: false,
    pinned: true,
    hide: [
      'brandTo',
      'logo',
      'scrollTarget',
      'label',
      'menuLabel',
      'announcementCloseLabel',
      'value',
      'menuOpen',
      'announcementOpen',
      'openDelay',
      'skipDelay',
    ],
    controls: {
      announcement: {
        kind: 'choice',
        options: [
          { label: 'Launch notes, with a link', value: announcement },
          { label: 'Text only', value: 'Acme Flow 2.0 is out. Replays are here.' },
          { label: 'None', value: undefined },
        ],
      },
    },
    data: { items: 'nav' },
  },
  {
    id: 'hero',
    label: 'Hero',
    icon: 'featured_video',
    component: 'MHero',
    wrapped: false,
    heading: false,
    hide: ['announcementTo', 'announcementHref'],
    controls: {
      shader: {
        kind: 'select',
        options: [
          'mesh',
          'aurora',
          'grain',
          'dots',
          'lines',
          'plasma',
          'halftone',
        ],
      },
    },
  },
  {
    id: 'logos',
    label: 'Logos',
    icon: 'workspaces',
    component: 'MLogoCloud',
    wrapped: true,
    heading: false,
    data: { items: 'brands' },
  },
  {
    id: 'stats',
    label: 'Stats',
    icon: 'monitoring',
    component: 'MStats',
    wrapped: true,
    heading: false,
    data: { items: 'stats' },
  },
  {
    id: 'bento',
    label: 'Features: bento',
    icon: 'dashboard',
    component: 'MFeatureGrid',
    wrapped: true,
    heading: true,
    data: { items: 'bento' },
  },
  {
    id: 'rows',
    label: 'Features: rows',
    icon: 'view_agenda',
    component: 'MFeatureGrid',
    wrapped: true,
    heading: true,
    data: { items: 'rows' },
  },
  {
    id: 'grid',
    label: 'Features: grid',
    icon: 'grid_view',
    component: 'MFeatureGrid',
    wrapped: true,
    heading: true,
    data: { items: 'grid' },
  },
  {
    id: 'testimonials',
    label: 'Testimonials',
    icon: 'format_quote',
    component: 'MTestimonials',
    wrapped: true,
    heading: true,
    hide: ['current'],
    data: { items: 'testimonials' },
  },
  {
    id: 'pricing',
    label: 'Pricing',
    icon: 'sell',
    component: 'MPricingPlans',
    wrapped: true,
    heading: true,
    hide: ['period', 'usage', 'columns'],
    data: { plans: 'plans' },
  },
  {
    id: 'calculator',
    label: 'Calculator',
    icon: 'calculate',
    component: 'MPricingCalculator',
    wrapped: true,
    heading: true,
    hide: ['unit'],
    data: { fields: 'meters' },
  },
  {
    id: 'compare',
    label: 'Comparison',
    icon: 'table_chart',
    component: 'MPricingTable',
    wrapped: true,
    heading: true,
    hide: ['period', 'shownPlan'],
    data: { plans: 'plans', sections: 'compare' },
  },
  {
    id: 'faq',
    label: 'FAQ',
    icon: 'quiz',
    component: 'MFaq',
    wrapped: true,
    heading: true,
    hide: ['structuredData'],
    data: { items: 'faq' },
  },
  {
    id: 'cta',
    label: 'Call to action',
    icon: 'campaign',
    component: 'MCta',
    wrapped: true,
    heading: false,
    hide: ['inputType', 'placeholder'],
    data: { actions: 'cta.actions' },
  },
  {
    id: 'footer',
    label: 'Footer',
    icon: 'bottom_navigation',
    component: 'MSiteFooter',
    wrapped: true,
    heading: false,
    pinned: true,
    hide: ['brandTo', 'logo', 'logoSrc'],
    data: {
      logo: 'acmeMark',
      columns: 'footer.columns',
      social: 'footer.social',
      legal: 'footer.legal',
      status: 'footer.status',
    },
  },
]

export const SECTION_BY_ID = Object.fromEntries(SECTIONS.map(section => [section.id, section])) as Record<SectionId, SectionDef>

// ── Fields ──────────────────────────────────────────────────────────────────────────────

/** A field of the page that is not a prop of a component. */
function own(name: string, options: (string | number | boolean)[], fallback: string, description: string): PropMeta {
  return {
    name,
    type: options.map(option => `'${option}'`).join(' | '),
    required: false,
    default: `'${fallback}'`,
    description,
    control: { kind: 'select', options },
  }
}

const FRAME_FIELDS = [
  'look',
  'color',
  'width',
  'mark',
  'lines',
  'rails',
  'guides',
  'edge',
]

/** The page: theme and scheme (a provider), the display font, and the frame's props. */
export const PAGE_FIELDS: PropMeta[] = [
  own('theme', ['material', 'normal'], 'material', 'The theme of the page.'),
  own('scheme', ['light', 'dark'], 'light', 'The colour scheme of the page.'),
  own('font', ['sans', 'serif', 'mono'], 'sans', 'The display font of the headlines: `--mz-font-display`.'),
  own('palette', ['default', 'paper'], 'default', 'The page\'s own colours, as `tokens` of the provider: `paper` is warm paper, ink and a copper accent.'),
  own('shape', ['rounded', 'sharp'], 'rounded', 'The corners of everything on the page: the provider\'s `shape`.'),
  own('density', ['default', 'compact'], 'default', 'The room above and below a section: `--mz-section-pad`.'),
  ...FRAME_FIELDS.map((name) => {
    const prop = meta.MLandingFrame!.props.find(candidate => candidate.name === name)!
    if (name === 'width') {
      return {
        ...prop,
        control: {
          kind: 'select',
          options: [
            '60rem',
            '68rem',
            '75rem',
            '84rem',
            '96rem',
          ],
        },
      } as PropMeta
    }
    if (name === 'guides') {
      return {
        ...prop,
        control: {
          kind: 'select',
          options: [2, 3, 4, 5, 6],
        },
      } as PropMeta
    }
    return prop
  }),
]

/** The editable props of one part of a section. */
export function fieldsOf(id: SectionId, part: Part): PropMeta[] {
  const section = SECTION_BY_ID[id]
  if (part === 'heading') {
    return meta.MSectionHeader!.props.filter(prop => [
      'eyebrow',
      'title',
      'highlight',
      'description',
      'align',
      'layout',
      'size',
    ].includes(prop.name))
  }
  if (part === 'section') {
    return meta.MLandingSection!.props.filter(prop => [
      'pad',
      'divider',
      'background',
      'backgroundSpan',
      'band',
      'flush',
      'panel',
      'scheme',
      'lines',
      'mark',
      'rails',
      'guides',
    ].includes(prop.name))
  }
  return meta[section.component]!.props
    .filter(prop => !HIDDEN.includes(prop.name) && !section.hide?.includes(prop.name))
    .map(prop => ({ ...prop, control: section.controls?.[prop.name] ?? prop.control }))
    .filter(prop => prop.control.kind !== 'none')
}

// ── State ───────────────────────────────────────────────────────────────────────────────

export type Values = Record<string, unknown>

export interface StudioState {
  page: Values
  order: SectionId[]
  hidden: SectionId[]
  props: Record<SectionId, Record<Part, Values>>
}

/** Partial values for a preset: what it changes from `BASE`. */
export interface Preset {
  name: string
  description: string
  /** The blocks in another order. */
  order?: SectionId[]
  page?: Values
  hidden?: SectionId[]
  props?: Partial<Record<SectionId, Partial<Record<Part, Values>>>>
}

/** The page with nothing chosen: the "Lined" preset, a developer tool's page. */
const BASE_PROPS: Record<SectionId, Partial<Record<Part, Values>>> = {
  header: {
    block: { brand: 'Acme Flow', layout: 'center', announcement },
  },
  hero: {
    block: {
      ...hero,
      layout: 'centered',
      size: 'md',
      shader: 'halftone',
    },
  },
  logos: {
    block: { marquee: true, label: 'Running in production at' },
    section: { pad: 'sm', flush: true, band: true },
  },
  stats: {
    section: { flush: true, band: true },
  },
  bento: {
    block: { layout: 'bento' },
    heading: {
      eyebrow: 'Platform',
      title: 'Everything a job needs, nothing to run',
      highlight: 'nothing to run',
      description: 'Retries, sleeps, limits and schedules are part of the function, not services next to it.',
      align: 'center',
    },
    section: { flush: true, pad: 'sm', divider: 'none' },
  },
  rows: {
    block: { layout: 'rows' },
    heading: {
      eyebrow: 'How it works',
      title: 'Write it, watch it, forget about it',
      highlight: 'forget about it',
      description: 'Three parts of Acme Flow that teams open every day.',
      layout: 'split',
    },
    section: { flush: true, pad: 'sm', divider: 'none' },
  },
  grid: {
    block: { layout: 'grid' },
    heading: {
      eyebrow: 'Security',
      title: 'Ready for the security review',
      highlight: 'security review',
      description: 'What your security team will ask, answered before the call.',
      align: 'center',
    },
    section: { flush: true, pad: 'sm', divider: 'none' },
  },
  testimonials: {
    block: { layout: 'grid' },
    heading: {
      eyebrow: 'Customers',
      title: 'Teams that stopped writing retry loops',
      highlight: 'retry loops',
      description: 'Eighteen thousand teams run their jobs on Acme Flow. Here is what some of them say.',
      align: 'center',
    },
    section: { flush: true, pad: 'sm', divider: 'none' },
  },
  pricing: {
    heading: {
      eyebrow: 'Pricing',
      title: 'Free until it runs your business',
      highlight: 'runs your business',
      description: 'Every plan has every feature that keeps a run alive. Pay for steps once you grow.',
      align: 'center',
    },
    section: { flush: true, pad: 'sm', divider: 'none' },
  },
  calculator: {
    block: { base: 29 },
    heading: {
      eyebrow: 'Calculator',
      title: 'Estimate your bill',
      highlight: 'your bill',
      description: 'Move the sliders to your use; the total follows.',
      align: 'center',
    },
    section: { pad: 'sm', divider: 'none' },
  },
  compare: {
    heading: {
      eyebrow: 'Compare',
      title: 'Every plan, side by side',
      highlight: 'side by side',
      align: 'center',
    },
    section: { pad: 'sm', divider: 'none' },
  },
  faq: {
    block: { layout: 'columns' },
    heading: {
      eyebrow: 'FAQ',
      title: 'Questions, answered',
      highlight: 'answered',
      description: 'About steps, regions and what happens when things fail.',
      align: 'center',
    },
    section: { pad: 'sm', divider: 'none' },
  },
  cta: {
    block: { title: cta.title, description: cta.description, note: cta.note },
    section: { band: true },
  },
  footer: {
    block: {
      brand: 'Acme Flow',
      description: 'Background jobs and workflows for TypeScript, run to the end.',
      copyright: '© 2026 Acme, Inc.',
      newsletter: true,
    },
    section: { pad: 'none', band: true },
  },
}

const BASE_PAGE: Values = {
  theme: 'material',
  scheme: 'light',
  look: 'lined',
  color: 'tertiary',
  width: '68rem',
  mark: 'plus',
}
const BASE_HIDDEN: SectionId[] = ['compare']

/** A section's starting values: its component's defaults under the studio's own. */
function defaultsOf(id: SectionId, part: Part): Values {
  return {
    ...Object.fromEntries(fieldsOf(id, part).map(prop => [
      prop.name,
      parseDefault(prop.default),
    ])),
    ...BASE_PROPS[id][part],
  }
}

/** The page before a preset: every block with the studio's starting values. */
function rawState(): StudioState {
  return {
    page: {
      ...Object.fromEntries(PAGE_FIELDS.map(prop => [
        prop.name,
        parseDefault(prop.default),
      ])),
      ...BASE_PAGE,
    },
    order: SECTIONS.map(section => section.id),
    hidden: [...BASE_HIDDEN],
    props: Object.fromEntries(SECTIONS.map(section => [
      section.id,
      {
        block: defaultsOf(section.id, 'block'),
        heading: defaultsOf(section.id, 'heading'),
        section: defaultsOf(section.id, 'section'),
      },
    ])) as StudioState['props'],
  }
}

/** A heading of the editorial page: no label above it, at the start, the accent in italics. */
const EDITORIAL_HEADING = { eyebrow: undefined, align: 'start', layout: 'stack' }

export const PRESETS: Preset[] = [
  {
    name: 'Editorial (paper, serif)',
    description: 'Paper and ink, a serif, square corners, a print screen at the edges, features as a showcase.',
    page: {
      look: 'lined',
      color: 'tertiary',
      width: '75rem',
      mark: 'diamond',
      edge: 'dots',
      font: 'serif',
      palette: 'paper',
      shape: 'sharp',
      density: 'compact',
    },
    order: [
      'header',
      'hero',
      'logos',
      'rows',
      'bento',
      'testimonials',
      'grid',
      'stats',
      'pricing',
      'calculator',
      'compare',
      'faq',
      'cta',
      'footer',
    ],
    hidden: ['stats', 'calculator', 'compare'],
    props: {
      header: {
        block: { layout: 'start', size: 'sm' },
      },
      hero: {
        block: {
          layout: 'split',
          size: 'md',
          shader: undefined,
          pad: 'sm',
          mediaFrame: false,
        },
      },
      logos: {
        block: { marquee: false, bordered: true, label: 'Trusted by the teams of tomorrow' },
        section: {
          pad: 'sm',
          flush: false,
          band: false,
          divider: 'none',
        },
      },
      rows: {
        block: { layout: 'showcase' },
        heading: EDITORIAL_HEADING,
        section: { flush: false, pad: 'sm', divider: 'none' },
      },
      bento: {
        block: {
          layout: 'bento',
          columns: 6,
          mediaPlacement: 'between',
          itemSize: 'lg',
          bordered: true,
        },
        heading: EDITORIAL_HEADING,
        section: { flush: false, pad: 'sm', divider: 'none' },
      },
      testimonials: {
        block: { layout: 'carousel' },
        heading: EDITORIAL_HEADING,
        section: { flush: false, pad: 'sm', divider: 'none' },
      },
      grid: {
        block: {
          layout: 'grid',
          columns: 3,
          itemSize: 'lg',
          bordered: true,
        },
        heading: EDITORIAL_HEADING,
        section: { flush: false, pad: 'sm', divider: 'none' },
      },
      pricing: {
        heading: EDITORIAL_HEADING,
      },
      faq: {
        block: { layout: 'columns' },
        heading: EDITORIAL_HEADING,
      },
      cta: {
        block: {
          look: 'contrast',
          layout: 'split',
          input: true,
          placeholder: 'What\'s your work email?',
        },
        section: { band: true, scheme: 'dark', pad: 'lg' },
      },
      footer: {
        block: { look: 'contrast' },
        section: { pad: 'none', band: true, scheme: 'dark' },
      },
    },
  },
  {
    name: 'Lined (dev tool)',
    description: 'Rails with marks, a centred hero over a halftone, an accent in every headline.',
  },
  {
    name: 'Bold (dark, serif)',
    description: 'Contrast on dark, a serif display face, an aurora and big quotes.',
    page: {
      look: 'contrast',
      scheme: 'dark',
      font: 'serif',
      color: 'tertiary',
      mark: 'plus',
    },
    props: {
      header: {
        block: { layout: 'center' },
      },
      hero: {
        block: {
          layout: 'centered',
          size: 'xl',
          shader: 'aurora',
          background: undefined,
          guides: undefined,
        },
      },
      testimonials: {
        block: { layout: 'carousel' },
      },
      faq: {
        block: { layout: 'columns' },
      },
      cta: {
        block: { layout: 'split' },
      },
      footer: {
        block: { wordmark: true },
      },
    },
  },
  {
    name: 'Soft (friendly SaaS)',
    description: 'Tinted surfaces and glows, a pill header, a mesh beside the hero.',
    page: {
      look: 'soft',
      font: 'sans',
      width: '68rem',
      mark: undefined,
    },
    props: {
      header: {
        block: { layout: 'pill' },
      },
      hero: {
        block: {
          layout: 'split',
          shader: 'mesh',
          background: undefined,
          guides: undefined,
        },
      },
      testimonials: {
        block: { layout: 'marquee' },
      },
      faq: {
        block: { layout: 'stack' },
      },
      cta: {
        block: { pattern: 'glow' },
      },
      footer: {
        block: { layout: 'centered', newsletter: false },
      },
    },
  },
  {
    name: 'Cards',
    description: 'Floating cards on a muted page, the hero overlapping its band.',
    page: {
      look: 'cards',
      font: 'sans',
      color: 'info',
      mark: undefined,
    },
    props: {
      header: {
        block: { layout: 'center' },
      },
      hero: {
        block: {
          layout: 'overlap',
          shader: undefined,
          background: undefined,
          guides: undefined,
        },
      },
      testimonials: {
        block: { layout: 'masonry' },
      },
      faq: {
        block: { layout: 'columns' },
      },
      cta: {
        block: { layout: 'split' },
      },
    },
  },
  {
    name: 'Plain (minimal)',
    description: 'No lines, more space, fewer blocks, a centred hero.',
    page: {
      look: 'plain',
      font: 'sans',
      mark: 'none',
      rails: false,
      width: '68rem',
    },
    hidden: ['compare', 'grid', 'calculator'],
    props: {
      header: {
        block: { layout: 'start', announcement: undefined },
      },
      hero: {
        block: {
          layout: 'centered',
          shader: undefined,
          background: undefined,
          guides: undefined,
        },
      },
      testimonials: {
        block: { layout: 'single' },
      },
      cta: {
        block: { layout: 'inline', note: undefined },
      },
      footer: {
        block: { layout: 'simple', newsletter: false },
      },
    },
  },
]

/** The state of a preset, keeping the theme that was chosen. */
export function presetState(preset: Preset, theme: unknown): StudioState {
  const state = rawState()
  Object.assign(state.page, preset.page, { theme })
  if (preset.order)
    state.order = [...preset.order]
  if (preset.hidden)
    state.hidden = [...preset.hidden]
  for (const [id, parts] of Object.entries(preset.props ?? {})) {
    for (const [part, values] of Object.entries(parts))
      Object.assign(state.props[id as SectionId][part as Part], values)
  }
  return state
}

/** The page the studio opens with, and what the address is the difference from: the first preset. */
export function baseState(): StudioState {
  return presetState(PRESETS[0]!, 'material')
}

// ── Query ───────────────────────────────────────────────────────────────────────────────

const same = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b)

function encodeValue(prop: PropMeta, value: unknown): string {
  if (value === undefined)
    return ''
  if (prop.control.kind === 'choice') {
    const index = prop.control.options.findIndex(option => same(option.value, value))
    return String(Math.max(0, index))
  }
  return String(value)
}

/** The value of a query entry, or `false` when it does not fit the prop. */
function decodeValue(prop: PropMeta, raw: string): { value: unknown } | false {
  if (raw === '')
    return { value: undefined }
  const control = prop.control
  switch (control.kind) {
    case 'select': {
      const option = control.options.find(candidate => String(candidate) === raw)
      return option === undefined
        ? false
        : { value: option }
    }
    case 'choice': {
      const option = control.options[Number(raw)]
      return option
        ? { value: option.value }
        : false
    }
    case 'boolean':
      return raw === 'true' || raw === 'false'
        ? { value: raw === 'true' }
        : false
    case 'number': {
      const number = Number(raw)
      return Number.isNaN(number)
        ? false
        : { value: number }
    }
    default:
      return { value: raw }
  }
}

function keyOf(id: SectionId, part: Part, name: string): string {
  return part === 'block'
    ? `${id}.${name}`
    : `${id}.${part}.${name}`
}

/** The query of a state: only what differs from the base, so a link stays short. */
export function toQuery(state: StudioState, extra: Record<string, string | undefined> = {}): LocationQueryRaw {
  const base = baseState()
  const query: Record<string, string> = {}
  for (const prop of PAGE_FIELDS) {
    if (!same(state.page[prop.name], base.page[prop.name]))
      query[prop.name] = encodeValue(prop, state.page[prop.name])
  }
  if (!same(state.order, base.order))
    query.order = state.order.join(',')
  if (!same([...state.hidden].sort(), [...base.hidden].sort()))
    query.hide = state.hidden.join(',')
  for (const section of SECTIONS) {
    for (const part of ['block', 'heading', 'section'] as const) {
      for (const prop of fieldsOf(section.id, part)) {
        const value = state.props[section.id][part][prop.name]
        if (!same(value, base.props[section.id][part][prop.name]))
          query[keyOf(section.id, part, prop.name)] = encodeValue(prop, value)
      }
    }
  }
  for (const [key, value] of Object.entries(extra)) {
    if (value !== undefined)
      query[key] = value
  }
  return query
}

/** The state a query describes. Entries that are not known, or do not fit, are ignored. */
export function fromQuery(query: LocationQuery): StudioState {
  const state = baseState()
  const read = (key: string): string | undefined => {
    const raw = query[key]
    const value = Array.isArray(raw)
      ? raw[0]
      : raw
    return value === null || value === undefined
      ? undefined
      : String(value)
  }
  for (const prop of PAGE_FIELDS) {
    const raw = read(prop.name)
    const decoded = raw === undefined
      ? false
      : decodeValue(prop, raw)
    if (decoded)
      state.page[prop.name] = decoded.value
  }
  const ids = SECTIONS.map(section => section.id)
  const order = read('order')?.split(',').filter((id): id is SectionId => ids.includes(id as SectionId))
  // An order that leaves a block out keeps it, at the end.
  if (order?.length) {
    state.order = [
      ...new Set([
        ...order,
        ...ids,
      ]),
    ]
  }
  const hide = read('hide')
  if (hide !== undefined)
    state.hidden = hide.split(',').filter((id): id is SectionId => ids.includes(id as SectionId))
  for (const section of SECTIONS) {
    for (const part of ['block', 'heading', 'section'] as const) {
      for (const prop of fieldsOf(section.id, part)) {
        const raw = read(keyOf(section.id, part, prop.name))
        const decoded = raw === undefined
          ? false
          : decodeValue(prop, raw)
        if (decoded)
          state.props[section.id][part][prop.name] = decoded.value
      }
    }
  }
  return state
}

/** The props a part of a section is rendered with. */
export function bound(state: StudioState, id: SectionId, part: Part): Values {
  return resolveProps(fieldsOf(id, part), state.props[id][part])
}

/** The frame's props from the page's values. */
export function frameProps(state: StudioState): Values {
  return resolveProps(PAGE_FIELDS.filter(prop => FRAME_FIELDS.includes(prop.name)), state.page)
}

/** `--mz-font-display` for the font chosen, as a class. */
export const FONT_CLASS: Record<string, string> = {
  sans: '',
  serif: '[--mz-font-display:Iowan_Old_Style,Palatino_Linotype,ui-serif,Georgia,serif]',
  mono: '[--mz-font-display:var(--font-mono)]',
}

/** The page's own colours, each a pair: light and dark. */
export const PALETTES: Record<string, Record<string, readonly [string, string]> | undefined> = {
  default: undefined,
  paper: {
    'color-background': ['#f9f8f6', '#12110f'],
    'color-surface': ['#fffdf9', '#1a1815'],
    'color-surface-container-low': ['#f4f1ea', '#1d1b17'],
    'color-surface-container': ['#efebe2', '#22201b'],
    'color-surface-container-high': ['#e7e2d6', '#2b2822'],
    'color-on-surface': ['#111111', '#f7f3ea'],
    'color-on-surface-variant': ['#4e4e4b', '#b5b0a4'],
    'color-outline-variant': ['#d8d2c4', '#33312b'],
    'color-primary': ['#111111', '#f7f3ea'],
    'color-on-primary': ['#f9f8f6', '#12110f'],
    'color-tertiary': ['#b0612d', '#e5b064'],
    'color-on-tertiary': ['#ffffff', '#1c1206'],
    'color-tertiary-container': ['#ecc98a', '#5a3d16'],
    'color-on-tertiary-container': ['#2b1a08', '#f5e3c2'],
  },
}

/** The provider's `tokens` for the page's palette and density. */
export function pageTokens(state: StudioState): Record<string, string | readonly [string, string]> | undefined {
  const tokens = {
    ...PALETTES[state.page.palette as string],
    ...(state.page.density === 'compact'
      ? { 'section-pad': '3.5rem' }
      : {}),
  }
  return Object.keys(tokens).length
    ? tokens
    : undefined
}

// ── Code ────────────────────────────────────────────────────────────────────────────────

const indent = (text: string, by: string): string => text.split('\n').map(line => line && by + line).join('\n')

/** An element with its attributes on one line, or one per line when they are many. */
function element(tag: string, attributes: string[], children?: string): string {
  const inline = [tag, ...attributes].join(' ')
  const open = inline.length <= 80
    ? `<${inline}`
    : `<${tag}\n${attributes.map(text => `  ${text}`).join('\n')}\n`
  if (children === undefined) {
    return `${open}${open.endsWith('\n')
      ? ''
      : ' '}/>`
  }
  return `${open}>\n${indent(children, '  ')}\n</${tag}>`
}

function attributesOf(id: SectionId, part: Part, state: StudioState, extra: string[] = []): string[] {
  const values = state.props[id][part]
  const fields = fieldsOf(id, part)
  return [
    ...extra,
    // A choice of data (the header's announcement) is named, as it is in the content.
    ...fields.flatMap(prop => prop.control.kind === 'choice' && values[prop.name] !== null && typeof values[prop.name] === 'object'
      ? `:${kebab(prop.name)}="${prop.name}"`
      : attribute(prop, values[prop.name]) ?? []),
  ]
}

/** Where the copied code names data instead of writing it out. */
function dataAttributes(section: SectionDef): string[] {
  return Object.entries(section.data ?? {}).map(([name, expression]) => `:${kebab(name)}="${expression}"`)
}

/** The main buttons are of the page's colour, when it has one. */
function colored(state: StudioState): string {
  // On paper the buttons are ink, as the studio's are.
  return state.page.color && state.page.palette !== 'paper'
    ? ` color="${String(state.page.color)}"`
    : ''
}

/** Template of the blocks' slots: the same buttons and pictures as the studio's page. */
function slotsOf(id: SectionId, state: StudioState): string | undefined {
  const halftone = state.props.hero.block.shader === 'halftone'
  switch (id) {
    case 'header':
      return `<template #actions>
  <MButton variant="text" size="sm" href="#signin">Sign in</MButton>
  <MButton size="sm"${colored(state)} href="#signup">Start for free</MButton>
</template>
<template #featured="{ featured }">
  <a :href="featured.href" class="group/featured relative flex min-h-44 w-60 shrink-0 flex-col justify-end gap-1.5 self-stretch overflow-hidden bg-surface-container p-4 text-start focus-ring">
    <MShader preset="halftone" class="absolute inset-0" />
    <span class="absolute inset-0 bg-linear-to-t from-surface-container from-35% to-transparent" aria-hidden="true" />
    <span class="relative text-sm/5 font-semibold text-balance text-on-surface">{{ featured.title }}</span>
    <span class="relative text-[0.6875rem]/4 text-on-surface-variant">{{ featured.description }}</span>
    <span class="relative mt-1 inline-flex items-center gap-1 text-xs font-medium text-tone">{{ featured.label }}</span>
  </a>
</template>`
    case 'hero':
      return `<template #actions>
  <MButton${colored(state)} trailing-icon="arrow_forward" href="#signup">Start for free</MButton>
  <MButton variant="outlined" href="#docs">Read the docs</MButton>
</template>
<template #media>
  <ProductShot />
</template>`
    case 'bento':
      return `<template #media="{ index }">
  <FeatureMedia :index="index" />
</template>`
    case 'rows':
      return `<template #media="{ index }">
  <RowMedia :index="index" />
</template>`
    case 'cta':
      return halftone
        ? `<template #pattern>
  <MShader preset="halftone" class="absolute inset-y-0 left-0 w-1/2 -scale-x-100" />
  <MShader preset="halftone" class="absolute inset-y-0 right-0 w-1/2" />
  <span class="absolute inset-0 bg-radial from-background from-25% to-transparent to-70%" />
</template>`
        : undefined
    default:
      return undefined
  }
}

/**
 * A block under a heading starts where the heading's section ends: the room between them is
 * the heading's, and the block's own would double it.
 */
export const HEADED = { body: 'pt-0' }
const HEADED_ATTRIBUTE = ':ui="{ body: \'pt-0\' }"'

/** The Vue file of the page as it is set up in the studio. */
export function generateStudioCode(state: StudioState): string {
  const blocks: string[] = []
  /** The names of the content the template uses, for the import. */
  const used = new Set<string>()
  for (const id of state.order) {
    if (state.hidden.includes(id))
      continue
    const section = SECTION_BY_ID[id]
    const extra = [
      ...dataAttributes(section),
      ...(id === 'pricing' || id === 'compare'
        ? [
            id === 'pricing'
              ? 'v-model:period="period"'
              : ':period="period"',
          ]
        : []),
    ]
    const block = element(section.component, attributesOf(id, 'block', state, extra), slotsOf(id, state))
    if (!section.wrapped) {
      blocks.push(block)
      continue
    }
    if (section.heading) {
      const band = state.props[id].section.band
        ? ['band']
        : []
      blocks.push(element('MLandingSection', ['pad="sm"', ...band], element('MSectionHeader', attributesOf(id, 'heading', state))))
    }
    blocks.push(element('MLandingSection', attributesOf(id, 'section', state, [
      `id="${id}"`,
      ...(section.heading
        ? [HEADED_ATTRIBUTE]
        : []),
    ]), block))
  }

  const frame = element(
    'MLandingFrame',
    [
      ...PAGE_FIELDS.filter(prop => FRAME_FIELDS.includes(prop.name)).flatMap(prop => attribute(prop, state.page[prop.name]) ?? []),
      ...(FONT_CLASS[state.page.font as string]
        ? [`class="${FONT_CLASS[state.page.font as string]}"`]
        : []),
    ],
    blocks.join('\n\n'),
  )
  for (const name of [
    'acmeMark',
    'announcement',
    'bento',
    'brands',
    'compare',
    'cta',
    'faq',
    'footer',
    'grid',
    'meters',
    'nav',
    'plans',
    'rows',
    'stats',
    'testimonials',
  ]) {
    if (new RegExp(`="${name}\\b`).test(frame))
      used.add(name)
  }
  // Theme and scheme are the app's settings; a provider sets them for this page alone.
  const tokens = pageTokens(state)
  const providerAttributes = [
    ...(state.page.theme !== 'material' || state.page.scheme !== 'light'
      ? [`theme="${String(state.page.theme)}"`, `scheme="${String(state.page.scheme)}"`]
      : []),
    ...(state.page.shape === 'sharp'
      ? ['shape="sharp"']
      : []),
    ...(tokens
      ? [':tokens="tokens"']
      : []),
  ]
  const provider = providerAttributes.length
    ? element('MProvider', providerAttributes, frame)
    : frame
  const tokensCode = tokens
    ? `\n// The page's own colours, light and dark, and the room between its sections.\nconst tokens = ${JSON.stringify(tokens, null, 2).replace(/"/g, '\'')}\n`
    : ''

  return `<script setup lang="ts">
// Acme Flow's content is in docs/app/studio/content.ts of @muz/ui's docs. ProductShot,
// FeatureMedia and RowMedia stand for the pictures of your own product.
import { ${[...used].sort().join(', ')} } from './content'

const period = ref('year')
${tokensCode}</script>

<template>
${indent(provider, '  ')}
</template>
`
}
