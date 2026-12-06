import type { CtaAction, FaqItem, FeatureItem, LandingLink, LogoCloudItem, PricingCalculatorField, PricingPlan, PricingTableSection, SiteFooterColumn, SiteFooterSocial, SiteHeaderAnnouncement, SiteNavItem, StatItem, TestimonialItem } from '@muz/ui'
import { brands as demoBrands } from '../demos/logo-cloud/brands'

/**
 * The content of the landing studio: Acme Flow, an invented service that runs background jobs
 * and workflows written in TypeScript. Every company, person, figure and price is made up.
 */

export const brand = 'Acme Flow'
export const logo = 'all_inclusive'
export const acmeMark = '<svg viewBox="0 0 28 28"><rect width="28" height="28" rx="7" fill="currentColor"/><path d="M7 17c3-7 5-7 7 0s4 7 7 0" stroke="var(--mz-color-surface)" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>'

export const announcement: SiteHeaderAnnouncement = {
  label: 'Acme Flow 2.0 is out: replay any step of a run with new code.',
  badge: 'New',
  linkLabel: 'Read the launch notes',
  href: '#changelog',
}

export const nav: SiteNavItem[] = [
  {
    label: 'Product',
    value: 'product',
    icon: 'all_inclusive',
    layout: 'featured',
    groups: [
      {
        label: 'Run',
        links: [
          {
            label: 'Jobs',
            description: 'Functions that retry on their own.',
            icon: 'bolt',
            href: '#jobs',
          },
          {
            label: 'Workflows',
            description: 'Steps that sleep for days and resume.',
            icon: 'account_tree',
            href: '#workflows',
          },
          {
            label: 'Schedules',
            description: 'Cron in code, in your time zone.',
            icon: 'schedule',
            href: '#schedules',
          },
          {
            label: 'Queues',
            description: 'Concurrency and rate limits per key.',
            icon: 'stacks',
            href: '#queues',
            badge: 'New',
          },
        ],
      },
      {
        label: 'Observe',
        links: [
          {
            label: 'Runs',
            description: 'Every attempt with its input and logs.',
            icon: 'list_alt',
            href: '#runs',
          },
          {
            label: 'Replays',
            description: 'Run one step again with new code.',
            icon: 'replay',
            href: '#replays',
          },
          {
            label: 'Alerts',
            description: 'A message when a run fails twice.',
            icon: 'notifications',
            href: '#alerts',
          },
          {
            label: 'Metrics',
            description: 'Throughput and latency per function.',
            icon: 'monitoring',
            href: '#metrics',
          },
        ],
      },
    ],
    featured: {
      title: 'Acme Flow 2.0',
      description: 'Step replays, a timeline for every run and a dashboard that loads in 200ms.',
      label: 'Read the launch notes',
      icon: 'rocket_launch',
      href: '#changelog',
    },
    footer: {
      label: 'Start with',
      links: [
        { label: 'Quickstart', href: '#quickstart' },
        { label: 'TypeScript SDK', href: '#sdk' },
        { label: 'CLI', href: '#cli' },
        { label: 'Status', href: 'https://status.example.com', external: true },
      ],
    },
  },
  {
    label: 'Solutions',
    value: 'solutions',
    icon: 'lightbulb',
    groups: [
      {
        label: 'Use cases',
        links: [
          {
            label: 'AI agents',
            description: 'Tool calls that survive a deploy.',
            icon: 'smart_toy',
            href: '#agents',
          },
          {
            label: 'Payments',
            description: 'Retries with idempotency keys.',
            icon: 'payments',
            href: '#payments',
          },
          {
            label: 'Data pipelines',
            description: 'Fan out to ten thousand steps.',
            icon: 'hub',
            href: '#pipelines',
          },
          {
            label: 'Email journeys',
            description: 'Onboarding mails written as code.',
            icon: 'forward_to_inbox',
            href: '#email',
          },
        ],
      },
      {
        label: 'Teams',
        links: [
          {
            label: 'Startups',
            description: 'A year of Pro for new companies.',
            icon: 'rocket',
            href: '#startups',
          },
          {
            label: 'Platform teams',
            description: 'One place for every service\'s jobs.',
            icon: 'dns',
            href: '#platform',
          },
          {
            label: 'Enterprise',
            description: 'Single sign-on, audit log, your region.',
            icon: 'domain',
            href: '#enterprise',
          },
        ],
      },
    ],
    featured: {
      title: 'How Globex retired 40 cron servers',
      description: 'Their billing runs moved to Acme Flow in two sprints.',
      label: 'Read the story',
      icon: 'trending_down',
      href: '#story',
    },
  },
  {
    label: 'Developers',
    value: 'developers',
    icon: 'code',
    links: [
      { label: 'Documentation', icon: 'description', href: '#docs' },
      { label: 'Examples', icon: 'school', href: '#examples' },
      { label: 'Changelog', icon: 'history', href: '#changelog' },
      {
        label: 'Community',
        icon: 'forum',
        href: 'https://community.example.com',
        external: true,
      },
    ],
  },
  { label: 'Customers', icon: 'groups', href: '#customers' },
  { label: 'Pricing', icon: 'sell', href: '#pricing' },
]

export const hero = {
  announcement: 'New: replay a step with new code',
  title: 'Background jobs that always finish',
  highlight: 'always finish',
  description: 'Write a TypeScript function, call it from anywhere, and Acme Flow runs it to the end: retries, sleeps, schedules and a timeline of every step. No queues or workers to look after.',
}

export const brands: LogoCloudItem[] = demoBrands

export const stats: StatItem[] = [
  {
    value: '4.1',
    unit: 'B',
    label: 'Steps run last month',
    description: 'Across 18,000 teams.',
  },
  {
    value: '99.99',
    unit: '%',
    label: 'Runs that finish',
    description: 'The rest page someone.',
  },
  {
    value: '38',
    unit: 'ms',
    label: 'Median step start',
    description: 'From the call to the first line.',
  },
  { value: '0', label: 'Workers to manage', description: 'We run them, you write functions.' },
]

/** The bento: what a job gets. Cells 0, 1 and 3 have drawings (`StudioMedia`). */
export const bento: FeatureItem[] = [
  {
    icon: 'replay',
    label: 'Retries',
    title: 'Every step retries on its own',
    description: 'A failed step runs again with backoff, and the steps before it are not run twice. Your function reads like it never fails.',
    colSpan: 2,
    rowSpan: 2,
  },
  {
    icon: 'bedtime',
    label: 'Sleep',
    title: 'Wait for a day, or a webhook',
    description: 'step.sleep("3d") costs nothing while it waits.',
  },
  {
    icon: 'key',
    title: 'Exactly once',
    description: 'Idempotency keys on every event, kept for 30 days.',
    featured: true,
  },
  {
    icon: 'speed',
    label: 'Limits',
    title: 'Concurrency per customer',
    description: 'One noisy account cannot hold up the others. Set a limit per key in one line.',
    colSpan: 2,
  },
  { icon: 'schedule', title: 'Cron in code', description: 'Schedules live next to the function and deploy with it.' },
]

/** Alternating rows: code, a timeline, a chart (`StudioMedia`). */
export const rows: FeatureItem[] = [
  {
    label: 'Write',
    title: 'A workflow is a function',
    description: 'Wrap the parts that can fail in a step. Acme Flow stores each result, so a retry or a deploy picks up after the last step that worked.',
    link: { label: 'Read the quickstart', href: '#quickstart' },
  },
  {
    label: 'See',
    title: 'Every run, step by step',
    description: 'Inputs, outputs, logs and timings of every attempt on one timeline. Find the step that failed and replay it with the fix.',
    link: { label: 'Tour the dashboard', href: '#runs' },
  },
  {
    label: 'Scale',
    title: 'From ten runs to ten million',
    description: 'Capacity follows your traffic. A launch day costs what it runs, and the queue never needs tuning.',
  },
]

/** The grid: security and teams. */
export const grid: FeatureItem[] = [
  { icon: 'shield_lock', title: 'SOC 2 Type II', description: 'Audited every year. The report is one click away in the dashboard.' },
  { icon: 'public', title: 'Your region', description: 'Run in the EU, the US or Asia. Payloads never leave it.' },
  { icon: 'encrypted', title: 'Encrypted payloads', description: 'Bring your own key; we only ever see ciphertext.' },
  { icon: 'badge', title: 'Single sign-on', description: 'SAML and SCIM on every paid plan, not only Enterprise.' },
  { icon: 'history_edu', title: 'Audit log', description: 'Who replayed, paused or cancelled what, kept for a year.' },
  { icon: 'support_agent', title: 'Engineers on call', description: 'A reply within an hour on Scale, with a shared channel.' },
]

export const testimonials: TestimonialItem[] = [
  {
    quote: 'We deleted our job queue, three worker services and a page of runbooks. Billing runs now read like the spec.',
    name: 'Ada Lovelace',
    role: 'Staff engineer',
    company: 'Globex',
    metric: { value: '40', label: 'cron servers retired' },
    featured: true,
  },
  {
    quote: 'Replaying one step with the fix, instead of the whole import, saved us a weekend in the first month.',
    name: 'Grace Hopper',
    role: 'Head of data',
    company: 'Initech',
    rating: 5,
  },
  {
    quote: 'Our agent makes forty tool calls per task. Before Acme Flow a deploy killed half of them.',
    name: 'Alan Turing',
    role: 'Founder',
    company: 'Kestrel',
  },
  {
    quote: 'The timeline is the first thing support opens now. They answer tickets without asking an engineer.',
    name: 'Katherine Johnson',
    role: 'Support lead',
    company: 'Lumen',
    rating: 5,
  },
  {
    quote: 'Concurrency per customer was one line. It used to be a quarter of work on our own scheduler.',
    name: 'Edsger Dijkstra',
    role: 'Platform lead',
    company: 'Parallax',
  },
  {
    quote: 'We send two million onboarding mails a month from forty lines of TypeScript.',
    name: 'Margaret Hamilton',
    role: 'Growth engineer',
    company: 'Meridian',
  },
]

export const plans: PricingPlan[] = [
  {
    id: 'hobby',
    name: 'Hobby',
    description: 'For side projects and trying it out.',
    price: 0,
    includes: '50K steps / month',
    cta: { label: 'Start for free', href: '#signup' },
    features: [
      '3 functions',
      '24 hours of run history',
      'Community support',
      { label: 'Replays', included: false },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For production apps and small teams.',
    price: 29,
    highlight: true,
    includes: '1M steps / month',
    cta: { label: 'Start a 14-day trial', href: '#signup' },
    featuresTitle: 'Everything in Hobby, plus',
    features: [
      'Unlimited functions',
      '14 days of run history',
      { label: 'Replays', badge: 'New' },
      '$0.20 per 10K extra steps',
    ],
  },
  {
    id: 'scale',
    name: 'Scale',
    description: 'For products with real traffic.',
    price: 249,
    includes: '20M steps / month',
    cta: { label: 'Start a 14-day trial', href: '#signup' },
    featuresTitle: 'Everything in Pro, plus',
    features: [
      '90 days of run history',
      'Concurrency per key',
      'Single sign-on',
      'Support within an hour',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For volume, compliance and your own region.',
    priceText: 'Custom',
    note: 'Billed yearly',
    cta: { label: 'Talk to sales', href: '#sales' },
    featuresTitle: 'Everything in Scale, plus',
    features: [
      'A region of your own',
      'Bring your own key',
      '99.99% uptime SLA',
      'A named engineer',
    ],
  },
]

export const compare: PricingTableSection[] = [
  {
    title: 'Usage',
    icon: 'speed',
    rows: [
      {
        label: 'Steps per month',
        values: {
          hobby: '50K',
          pro: '1M',
          scale: '20M',
          enterprise: 'Custom',
        },
      },
      {
        label: 'Concurrent runs',
        values: {
          hobby: '5',
          pro: '100',
          scale: '1,000',
          enterprise: 'Custom',
        },
      },
      {
        label: 'Run history',
        values: {
          hobby: '24 hours',
          pro: '14 days',
          scale: '90 days',
          enterprise: '1 year',
        },
      },
    ],
  },
  {
    title: 'Features',
    icon: 'all_inclusive',
    rows: [
      {
        label: 'Retries and sleeps',
        values: {
          hobby: true,
          pro: true,
          scale: true,
          enterprise: true,
        },
      },
      {
        label: 'Replays',
        values: {
          hobby: false,
          pro: true,
          scale: true,
          enterprise: true,
        },
      },
      {
        label: 'Concurrency per key',
        values: {
          hobby: false,
          pro: false,
          scale: true,
          enterprise: true,
        },
      },
      {
        label: 'Single sign-on',
        values: {
          hobby: false,
          pro: false,
          scale: true,
          enterprise: true,
        },
      },
    ],
  },
]

export const meters: PricingCalculatorField[] = [
  {
    key: 'steps',
    label: 'Steps per month',
    min: 0,
    max: 50_000_000,
    step: 250_000,
    default: 4_000_000,
    format: { notation: 'compact', maximumFractionDigits: 2 },
    included: 1_000_000,
    per: 10_000,
    rateUnit: 'per 10K',
    tiers: [
      { upTo: 10_000_000, rate: 0.2 },
      { upTo: null, rate: 0.12 },
    ],
    info: 'The first million are in Pro. Above ten million each 10K costs less.',
  },
  {
    key: 'history',
    label: 'Extra days of history',
    min: 0,
    max: 90,
    step: 1,
    default: 16,
    unit: 'days',
    rate: 1.5,
    rateUnit: 'per day',
  },
]

export const faq: FaqItem[] = [
  { question: 'What counts as a step?', answer: 'Each call to step.run, step.sleep or step.waitForEvent is one step. A retry of a step counts again; a replay counts once per replayed step.' },
  { question: 'Do I have to change how I deploy?', answer: 'No. Your functions stay in your app, on your host. Acme Flow calls them over HTTPS and keeps the state between the calls.' },
  { question: 'What happens when Acme Flow is down?', answer: 'Calls to send an event are queued in the SDK for up to an hour and sent when we are back. Runs that were sleeping wake up where they were.' },
  { question: 'Which languages are supported?', answer: 'TypeScript and JavaScript on Node, Bun and Deno today. Python is in beta; Go is next.' },
  { question: 'Can I keep data in the EU?', answer: 'Yes. Choose the EU region for a project and its events, payloads and logs stay in Frankfurt.' },
  { question: 'Is there a discount for startups?', answer: 'Companies younger than two years with less than $5M raised get a year of Pro for free. Write to startups@acme.dev.' },
]

export const cta = {
  title: 'Ship the job you have been putting off',
  description: 'Free up to 50K steps a month. No card, no queue to set up.',
  actions: [
    { label: 'Start for free', href: '#signup', trailingIcon: 'arrow_forward' },
    { label: 'Book a demo', href: '#sales' },
  ] satisfies CtaAction[],
  note: 'Takes two minutes with the CLI: npx acme-flow init',
}

export const footer = {
  description: 'Background jobs and workflows for TypeScript, run to the end.',
  copyright: '© 2026 Acme, Inc.',
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'Jobs', href: '#jobs' },
        { label: 'Workflows', href: '#workflows' },
        { label: 'Schedules', href: '#schedules' },
        { label: 'Replays', href: '#replays' },
        { label: 'Pricing', href: '#pricing' },
      ],
    },
    {
      title: 'Developers',
      links: [
        { label: 'Documentation', href: '#docs' },
        { label: 'TypeScript SDK', href: '#sdk' },
        { label: 'CLI', href: '#cli' },
        { label: 'Changelog', href: '#changelog' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '#about' },
        { label: 'Customers', href: '#customers' },
        { label: 'Careers', href: '#careers' },
        { label: 'Contact', href: 'mailto:hello@acme.dev' },
      ],
    },
  ] satisfies SiteFooterColumn[],
  social: [
    { platform: 'github', href: 'https://example.com/acme' },
    { platform: 'x', href: 'https://example.com/x' },
    { platform: 'linkedin', href: 'https://example.com/linkedin' },
    { platform: 'discord', href: 'https://example.com/discord' },
  ] satisfies SiteFooterSocial[],
  legal: [
    { label: 'Terms', href: '#terms' },
    { label: 'Privacy', href: '#privacy' },
    { label: 'Security', href: '#security' },
  ] satisfies LandingLink[],
  status: { label: 'All systems normal', href: 'https://status.example.com' },
}

/** The workflow shown in the first row, and in the copied code's comments. */
export const workflowCode = `import { flow } from '@acme/flow'

export const onboarding = flow('user.created', async ({ event, step }) => {
  const account = await step.run('create-account', () =>
    db.accounts.create({ owner: event.data.userId }))

  await step.run('send-welcome', () => mail.send('welcome', account))
  await step.sleep('wait-a-day', '1d')

  const active = await step.run('check-activity', () =>
    events.count({ account: account.id, since: '1d' }))
  if (!active)
    await step.run('send-nudge', () => mail.send('getting-started', account))
})`
