import type { FaqItem, PricingCalculatorField, PricingPlan, PricingTableSection } from '@muz/ui'

/** Plans of Acme, an invented host for apps. Every name and price here is made up. */
export const plans: PricingPlan[] = [
  {
    id: 'hobby',
    name: 'Hobby',
    description: 'For side projects and trying things out.',
    price: 0,
    includes: '10K requests / month',
    cta: { label: 'Start for free', to: '#hobby' },
    features: [
      '1 project',
      'Preview deployments',
      { label: 'Community support', info: 'Answers from other builders in the forum, usually within a day.' },
      { label: 'Custom domains', included: false },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For production apps and small teams.',
    price: 24,
    highlight: true,
    includes: '250K requests / month',
    cta: { label: 'Start a trial', to: '#pro' },
    featuresTitle: 'Everything in Hobby, plus',
    features: [
      'Unlimited projects',
      { label: 'Custom domains', info: 'Up to 50 per project, with certificates renewed for you.' },
      '$0.40 per 1K extra requests',
      'Email support',
    ],
  },
  {
    id: 'scale',
    name: 'Scale',
    description: 'For growing products with more traffic.',
    price: 96,
    includes: '2M requests / month',
    cta: { label: 'Start a trial', to: '#scale' },
    featuresTitle: 'Everything in Pro, plus',
    features: [
      'Team roles',
      'Audit log',
      { label: 'Edge regions', badge: 'Beta' },
      'Priority support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For teams with custom volume and compliance.',
    priceText: 'Custom',
    note: 'Billed yearly',
    cta: { label: 'Contact sales', to: '#sales' },
    featuresTitle: 'Everything in Scale, plus',
    features: [
      'Single sign-on',
      '99.99% uptime SLA',
      'Volume discounts',
      'A named engineer',
    ],
  },
]

/** The same plans, priced by use: a slider above them picks the tier and the plan that fits. */
export const usagePlans: PricingPlan[] = [
  {
    ...plans[0]!,
    includes: undefined,
    tiers: [
      { upTo: 10_000, price: 0, includes: '10K requests / month' },
    ],
  },
  {
    ...plans[1]!,
    includes: undefined,
    tiers: [
      { upTo: 50_000, price: 24, includes: '50K requests / month' },
      { upTo: 100_000, price: 45, includes: '100K requests / month' },
    ],
  },
  {
    ...plans[2]!,
    includes: undefined,
    tiers: [
      { upTo: 250_000, price: 96, includes: '250K requests / month' },
      { upTo: 500_000, price: 180, includes: '500K requests / month' },
      { upTo: 1_000_000, price: 320, includes: '1M requests / month' },
    ],
  },
  { ...plans[3]!, includes: 'Beyond 1M requests / month' },
]

export const sections: PricingTableSection[] = [
  {
    title: 'Usage',
    icon: 'speed',
    rows: [
      {
        label: 'Requests per month',
        values: {
          hobby: '10K',
          pro: '250K',
          scale: '2M',
          enterprise: 'Custom',
        },
      },
      {
        label: 'Projects',
        values: {
          hobby: 1,
          pro: 'Unlimited',
          scale: 'Unlimited',
          enterprise: 'Unlimited',
        },
      },
      {
        label: 'Team members',
        info: 'People who can deploy. Viewers are free on every plan.',
        values: {
          hobby: 1,
          pro: 5,
          scale: 25,
          enterprise: 'Unlimited',
        },
      },
      {
        label: 'Extra requests',
        values: {
          hobby: false,
          pro: { value: '$0.40', note: 'per 1K' },
          scale: { value: '$0.30', note: 'per 1K' },
          enterprise: 'Volume pricing',
        },
      },
    ],
  },
  {
    title: 'Platform',
    icon: 'deployed_code',
    rows: [
      {
        label: 'Preview deployments',
        values: [true, true, true, true],
      },
      {
        label: 'Custom domains',
        values: [
          false,
          '50 per project',
          'Unlimited',
          'Unlimited',
        ],
      },
      {
        label: 'Edge regions',
        badge: 'Beta',
        values: [false, false, true, true],
      },
      {
        label: 'Log retention',
        values: [
          '1 day',
          '7 days',
          '30 days',
          { value: '1 year', info: 'Or sent on to your own storage.' },
        ],
      },
    ],
  },
  {
    title: 'Security',
    icon: 'shield',
    rows: [
      {
        label: 'Two-factor sign-in',
        values: [true, true, true, true],
      },
      {
        label: 'Team roles',
        values: [false, false, true, true],
      },
      {
        label: 'Audit log',
        description: 'Who changed what, and when.',
        values: [false, false, true, true],
      },
      {
        label: 'Single sign-on',
        values: [false, false, false, true],
      },
      {
        label: 'Uptime SLA',
        values: [false, false, '99.9%', '99.99%'],
      },
    ],
  },
  {
    title: 'Support',
    icon: 'support_agent',
    rows: [
      {
        label: 'Community forum',
        values: [true, true, true, true],
      },
      {
        label: 'Email support',
        values: [false, true, true, true],
      },
      {
        label: 'First answer within',
        values: [false, '2 days', '8 hours', '1 hour'],
      },
      {
        label: 'A named engineer',
        values: [false, false, false, true],
      },
    ],
  },
]

/** An API priced by use: requests over volume tiers, storage, and build minutes over what is included. */
export const meters: PricingCalculatorField[] = [
  {
    key: 'requests',
    label: 'Requests per month',
    min: 0,
    max: 10_000_000,
    step: 50_000,
    default: 1_500_000,
    format: { notation: 'compact', maximumFractionDigits: 2 },
    included: 250_000,
    per: 1000,
    rateUnit: 'per 1K',
    tiers: [
      { upTo: 1_000_000, rate: 0.4 },
      { upTo: 5_000_000, rate: 0.3 },
      { upTo: null, rate: 0.2 },
    ],
    info: 'The first 250K are in the plan. Above that, each 1K costs less the more you send.',
  },
  {
    key: 'storage',
    label: 'Storage',
    min: 0,
    max: 2000,
    step: 10,
    default: 120,
    unit: 'GB',
    included: 10,
    rate: 0.02,
    rateUnit: 'per GB',
  },
  {
    key: 'minutes',
    label: 'Build minutes',
    control: 'number',
    min: 0,
    step: 100,
    default: 3000,
    included: 1000,
    rate: 0.005,
    rateUnit: 'per minute',
  },
]

export const gpus = [
  { value: 'lite', label: 'Lite 16 GB', rate: 0.24 },
  { value: 'standard', label: 'Standard 24 GB', rate: 0.39 },
  { value: 'large', label: 'Large 48 GB', rate: 0.79 },
  { value: 'xl', label: 'XL 80 GB', rate: 1.89 },
]

export const faq: FaqItem[] = [
  { question: 'Can I start for free?', answer: 'Yes. Hobby is free for as long as you like, with 10K requests a month and no card.' },
  { question: 'What happens when I go over my requests?', answer: 'On Pro and Scale, extra requests are billed per 1K at the end of the month. Hobby projects pause until the next month instead.' },
  { question: 'Can I change plans later?', answer: 'Any time. An upgrade starts at once and is billed for the rest of the month; a downgrade starts with the next period.' },
  { question: 'How does yearly billing work?', answer: 'You pay for twelve months at once and save 20%. You can switch back to monthly at the end of the year.' },
  { question: 'Do you offer discounts for students and nonprofits?', answer: 'Yes, half off Pro for a year. Write to us from an address of your school or organisation.' },
  { question: 'Where is my data stored?', answer: 'In the region you choose for each project. Enterprise can keep logs and backups in a region of its own.' },
]
