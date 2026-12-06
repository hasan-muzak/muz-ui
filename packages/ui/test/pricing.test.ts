import type { PricingCalculatorField, PricingPlan, PricingTableSection, PricingTier } from '../src/runtime'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, DEFAULT_PERIODS, formatMoney, MFaq, MPricingCalculator, MPricingPlans, MPricingTable, priceFor, resolvePrice, tieredCost } from '../src/runtime'
import { faqStructuredData } from '../src/runtime/components/faq/faq'
import { LANDING_LOOK } from '../src/runtime/utils/landing'
import { cellFor, highlightedPlan, meterCost, moneyParts } from '../src/runtime/utils/pricing'
import { settle, withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const plans: PricingPlan[] = [
  {
    id: 'hobby',
    name: 'Hobby',
    price: 0,
    cta: { label: 'Start' },
    features: [
      '1 project',
      { label: 'Domains', included: false },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 25,
    highlight: true,
    cta: { label: 'Try Pro' },
    features: [
      { label: 'Roles', info: 'Who may do what.' },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    priceText: 'Custom',
    cta: { label: 'Talk to us' },
  },
]
const tiers: PricingTier[] = [
  { upTo: 1_000_000, rate: 0.4 },
  { upTo: 5_000_000, rate: 0.3 },
  { upTo: null, rate: 0.2 },
]
const month = DEFAULT_PERIODS[0]!
const year = DEFAULT_PERIODS[1]!

describe('pricing maths', () => {
  it('takes the yearly discount off a single price, and a price per period as given', () => {
    expect(priceFor(25, month)).toBe(25)
    expect(priceFor(25, year)).toBe(20)
    expect(priceFor(24, year)).toBe(19.2)
    expect(priceFor({ month: 9, year: 7.5 }, year)).toBe(7.5)
    expect(resolvePrice(plans[1]!, year)).toMatchObject({ amount: 20, total: 240 })
    expect(resolvePrice(plans[2]!, year).amount).toBeUndefined()
  })

  it('prices a plan by the tier that reaches the use, and highlights the first plan that fits', () => {
    const usage: PricingPlan[] = [
      {
        id: 'a',
        name: 'A',
        tiers: [
          { upTo: 10_000, price: 0 },
        ],
      },
      {
        id: 'b',
        name: 'B',
        tiers: [
          { upTo: 50_000, price: 20 },
          { upTo: 100_000, price: 40 },
        ],
      },
      {
        id: 'c',
        name: 'C',
        priceText: 'Custom',
        highlight: true,
      },
    ]
    expect(resolvePrice(usage[1]!, month, 60_000)).toMatchObject({ amount: 40, short: false })
    expect(resolvePrice(usage[0]!, month, 60_000).short).toBe(true)
    expect(highlightedPlan(usage, 5000)).toBe('a')
    expect(highlightedPlan(usage, 60_000)).toBe('b')
    expect(highlightedPlan(usage, Infinity)).toBe('c')
    expect(highlightedPlan(usage)).toBe('c')
  })

  it('writes money in the given language, never the browser\'s', () => {
    expect(formatMoney(19.2, { currency: 'USD', locale: 'en' })).toBe('$19.20')
    expect(formatMoney(20, { currency: 'USD', locale: 'en' })).toBe('$20')
    expect(formatMoney(0.0025, { currency: 'USD', locale: 'en' })).toBe('$0.0025')
    expect(formatMoney(1234.5, { currency: 'EUR', locale: 'de' }).replace(/\s/g, ' ')).toBe('1.234,50 €')
    expect(moneyParts(19.2, { currency: 'USD', locale: 'en' })).toEqual({ before: '$', number: '19.20', after: '' })
    expect(moneyParts(19.2, { currency: 'EUR', locale: 'de' })).toEqual({ before: '', number: '19,20', after: '€' })
  })

  it('prices graduated tiers per tier, and volume tiers all at the rate reached', () => {
    // 1M at 0.40 per 1K, then 0.25M at 0.30.
    expect(tieredCost(1_250_000, tiers, { per: 1000 })).toEqual({ cost: 475, tier: 1 })
    expect(tieredCost(1_250_000, tiers, { per: 1000, mode: 'volume' })).toEqual({ cost: 375, tier: 1 })
    // Beyond every bound the last tier goes on.
    expect(tieredCost(6_000_000, tiers, { per: 1000 }).cost).toBe(400 + 1200 + 200)
    expect(tieredCost(0, tiers)).toEqual({ cost: 0, tier: 0 })
    expect(tieredCost(10, [
      { upTo: 5, rate: 1, flat: 3 },
      { upTo: null, rate: 2 },
    ])).toEqual({ cost: 3 + 5 + 10, tier: 1 })
  })

  it('bills a meter for what is above its included amount', () => {
    expect(meterCost({
      key: 's',
      label: 'Storage',
      rate: 0.02,
      included: 10,
    }, 120)).toBe(2.2)
    expect(meterCost({
      key: 's',
      label: 'Storage',
      rate: 0.02,
      included: 10,
    }, 5)).toBe(0)
    expect(meterCost({
      key: 'r',
      label: 'Requests',
      tiers,
      per: 1000,
      included: 250_000,
    }, 1_500_000)).toBe(475)
    expect(meterCost({ key: 'n', label: 'Seats' }, 3)).toBeUndefined()
  })

  it('reads a table cell by plan id or by place, with numbers in the language', () => {
    expect(cellFor({ pro: true }, 'pro', 1, 'en').kind).toBe('check')
    expect(cellFor({ pro: true }, 'hobby', 0, 'en').kind).toBe('minus')
    expect(cellFor([1, 25_000], 'pro', 1, 'de')).toMatchObject({ kind: 'text', text: '25.000' })
    expect(cellFor({
      pro: { value: '7 days', note: 'then archived', info: 'Logs only.' },
    }, 'pro', 0, 'en'))
      .toEqual({
        kind: 'text',
        text: '7 days',
        note: 'then archived',
        info: 'Logs only.',
      })
  })
})

describe('mPricingPlans', () => {
  const amounts = (wrapper: ReturnType<typeof mount>) => wrapper.findAll('article p span.sr-only').map(span => span.text())

  it('switches every price with the period, and says what a year costs', async () => {
    const wrapper = mount(MPricingPlans, {
      props: { plans },
      ...withMuz(),
    })
    expect(amounts(wrapper)).toEqual(['$0 /month', '$25 /month'])
    const radios = wrapper.findAll('input[type="radio"]')
    expect(radios).toHaveLength(2)
    expect(wrapper.text()).toContain('Save 20%')

    await radios[1]!.setValue(true)
    await settle()
    expect(amounts(wrapper)).toEqual(['$0 /month', '$20 /month'])
    expect(wrapper.text()).toContain('$240 billed yearly')
    expect(wrapper.emitted('update:period')?.at(-1)).toEqual(['year'])
    expect(wrapper.text()).toContain('Custom')
  })

  it('marks the highlighted plan, a missing feature and an info button', () => {
    const wrapper = mount(MPricingPlans, {
      props: { plans, disableAnimation: true },
      ...withMuz(),
    })
    const pro = wrapper.findAll('article')[1]!
    expect(pro.attributes('data-highlighted')).toBeDefined()
    expect(pro.text()).toContain('Recommended')
    expect(wrapper.findAll('article')[0]!.text()).toContain('Not included')
    expect(pro.find('button[aria-label]').exists()).toBe(true)
    expect(pro.find('h3').text()).toBe('Pro')
  })

  it('prices plans by the use chosen on its meter, and highlights the plan that fits', async () => {
    const usagePlans: PricingPlan[] = [
      {
        id: 'a',
        name: 'A',
        tiers: [
          { upTo: 10_000, price: 0 },
        ],
      },
      {
        id: 'b',
        name: 'B',
        tiers: [
          { upTo: 50_000, price: 20 },
          { upTo: 100_000, price: 40 },
        ],
      },
      { id: 'c', name: 'C', priceText: 'Custom' },
    ]
    const wrapper = mount(MPricingPlans, {
      props: {
        plans: usagePlans,
        periods: [DEFAULT_PERIODS[0]!],
        meter: {
          label: 'Requests',
          steps: [10_000, 100_000],
          custom: true,
        },
        usage: 100_000,
      },
      ...withMuz(),
    })
    const highlighted = () => wrapper.find('article[data-highlighted]').attributes('data-plan')
    expect(highlighted()).toBe('b')
    expect(wrapper.find('article[data-plan="b"]').text()).toContain('Fits your use')
    expect(amounts(wrapper)).toContain('$40 /month')
    await wrapper.setProps({ usage: Infinity })
    expect(highlighted()).toBe('c')
    await wrapper.setProps({ usage: 10_000 })
    expect(highlighted()).toBe('a')
  })

  it('takes the look from a frame around it, and its own over that', () => {
    const frame = (own?: string) => mount({
      provide: {
        [LANDING_LOOK as symbol]: { value: 'soft' },
      },
      render: () => h(MPricingPlans, { plans, look: own as 'cards' | undefined }),
    }, withMuz())
    expect(frame().find('[data-look]').attributes('data-look')).toBe('soft')
    expect(frame('cards').find('[data-look]').attributes('data-look')).toBe('cards')
    expect(mount(MPricingPlans, {
      props: { plans },
      ...withMuz(),
    }).attributes('data-look')).toBe('lined')
  })

  it('renders the same on the server, in the provider\'s language and with either theme', async () => {
    for (const theme of ['material', 'normal'] as const) {
      const app = createSSRApp({
        render: () => h(MPricingPlans, { plans, currency: 'EUR', period: 'year' }),
      })
      app.use(createMuz({ syncRoot: false, theme, locale: 'de' }))
      const html = await renderToString(app)
      // German puts the sign after the number, behind a no-break space.
      expect(html).toMatch(/>20\s€ \/month</)
      expect(html).toMatch(/240\s€ billed yearly/)
    }
  })
})

describe('mPricingTable', () => {
  const sections: PricingTableSection[] = [
    {
      title: 'Platform',
      rows: [
        {
          label: 'Domains',
          values: { hobby: false, pro: 10, enterprise: 'Unlimited' },
        },
      ],
    },
    {
      title: 'Security',
      rows: [
        {
          label: 'Audit log',
          info: 'Who changed what.',
          values: [false, true, true],
        },
      ],
    },
  ]

  it('is a table with plans as column headers and words for checks and minuses', () => {
    const wrapper = mount(MPricingTable, {
      props: { plans, sections },
      ...withMuz(),
    })
    expect(wrapper.findAll('thead th[scope="col"]')).toHaveLength(4)
    expect(wrapper.findAll('th[scope="colgroup"]').map(th => th.text())).toEqual(['Platform', 'Security'])
    const audit = wrapper.findAll('tbody tr').find(tr => tr.text().includes('Audit log'))!
    expect(audit.find('th[scope="row"]').exists()).toBe(true)
    expect(audit.text()).toContain('Not included')
    expect(audit.text()).toContain('Included')
  })

  it('shows one plan on a phone, the highlighted one first, and lets a switch choose', async () => {
    const wrapper = mount(MPricingTable, {
      props: { plans, sections },
      ...withMuz(),
    })
    const off = () => wrapper.findAll('thead th[data-off]').length
    expect(off()).toBe(2)
    expect(wrapper.find('thead th:not([data-off]) + th').exists()).toBe(true)
    const radios = wrapper.findAll('input[type="radio"]')
    expect((radios[1]!.element as HTMLInputElement).checked).toBe(true)
    await radios[2]!.setValue(true)
    await settle()
    expect(wrapper.emitted('update:shownPlan')?.at(-1)).toEqual(['enterprise'])
  })

  it('renders on the server', async () => {
    const app = createSSRApp({
      render: () => h(MPricingTable, { plans, sections, collapsible: true }),
    })
    app.use(createMuz({ syncRoot: false }))
    expect(await renderToString(app)).toContain('aria-expanded="true"')
  })
})

describe('mPricingCalculator', () => {
  const fields: PricingCalculatorField[] = [
    {
      key: 'requests',
      label: 'Requests',
      min: 0,
      max: 10_000_000,
      default: 1_500_000,
      tiers,
      per: 1000,
      included: 250_000,
      rateUnit: 'per 1K',
      format: { notation: 'compact' },
    },
    {
      key: 'storage',
      label: 'Storage',
      min: 0,
      max: 1000,
      default: 120,
      rate: 0.02,
      included: 10,
      unit: 'GB',
      rateUnit: 'per GB',
    },
  ]

  it('adds a base fee and the meters into a live total, with details that add up', () => {
    const wrapper = mount(MPricingCalculator, {
      props: { fields, base: 24, yearly: true },
      ...withMuz(),
    })
    const total = wrapper.find('[aria-live="polite"]')
    expect(total.text().replace(/\s/g, '')).toContain('$501.20')
    expect(wrapper.text()).toContain('1.3M over 250K included, down to $0.30 per 1K')
    expect(wrapper.text()).toContain('110 GB over 10 GB included × $0.02 per GB')
    expect(wrapper.text()).toContain('$6,014.40')
  })

  it('follows its model, and takes a formula of its own', async () => {
    const wrapper = mount(MPricingCalculator, {
      props: {
        'fields': [
          {
            key: 'gpus',
            label: 'GPUs',
            min: 1,
            max: 8,
            default: 2,
          },
        ],
        'estimate': (values: Record<string, unknown>) => ({ total: Number(values.gpus) * 100 }),
        'modelValue': undefined as Record<string, number | string> | undefined,
        'onUpdate:modelValue': (value: Record<string, number | string> | undefined) => wrapper.setProps({ modelValue: value }),
      },
      ...withMuz(),
    })
    expect(wrapper.find('[aria-live="polite"]').text().replace(/\s/g, '')).toContain('$200')
    await wrapper.setProps({
      modelValue: { gpus: 5 },
    })
    await settle()
    expect(wrapper.find('[aria-live="polite"]').text().replace(/\s/g, '')).toContain('$500')
  })
})

describe('mFaq', () => {
  const items = [
    { question: 'Is it free?', answer: 'Yes, <for> a while.' },
    { question: 'Can I leave?', answer: 'Any time.' },
  ]

  it('writes JSON-LD that cannot close its script', () => {
    const text = faqStructuredData(items)
    expect(text).not.toContain('<')
    expect(JSON.parse(text)).toMatchObject({
      '@type': 'FAQPage',
      'mainEntity': [
        {
          name: 'Is it free?',
          acceptedAnswer: { text: 'Yes, <for> a while.' },
        },
        {},
      ],
    })
  })

  it('renders the questions and their structured data on the server', async () => {
    const app = createSSRApp({
      render: () => h(MFaq, {
        items,
        title: 'Questions',
        structuredData: true,
        layout: 'columns',
      }),
    })
    app.use(createMuz({ syncRoot: false }))
    const html = await renderToString(app)
    expect(html).toContain('application/ld+json')
    expect(html).toContain('Can I leave?')
    expect(html).toContain('<h2')
  })
})
