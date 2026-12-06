import type { TestimonialItem } from '@muz/ui'

/** Made-up quotes from made-up people at made-up companies. */
export const quotes: TestimonialItem[] = [
  {
    quote: 'We replaced three internal tools in a week. The team stopped asking where things live, because they all live here now.',
    name: 'Ada Lovelace',
    role: 'Head of platform',
    company: 'Acme',
    rating: 5,
    metric: { value: '3 to 1', label: 'tools for the whole team' },
  },
  {
    quote: 'Onboarding used to take a sprint. Now a new engineer ships on day one.',
    name: 'Grace Hopper',
    role: 'VP of engineering',
    company: 'Globex',
    rating: 4.5,
  },
  {
    quote: 'The API is boring in the best way. It does what the docs say, every time, and the docs say a lot.',
    name: 'Mira Okafor',
    role: 'Staff engineer',
    company: 'Initech',
    rating: 5,
  },
  {
    quote: 'Our cloud bill went down by 40% the month we moved. I had to check the invoice twice.',
    name: 'Jonas Lindqvist',
    role: 'CTO',
    company: 'Lumen',
    metric: { value: '40%', label: 'lower cloud costs' },
  },
  {
    quote: 'Support answered in four minutes on a Sunday. With a fix.',
    name: 'Priya Raman',
    role: 'Founder',
    company: 'Kestrel',
    rating: 5,
  },
  {
    quote: 'We run every preview deployment on it. Hundreds a day, and nobody thinks about them any more, which is the point.',
    name: 'Tomás Herrera',
    role: 'Platform lead',
    company: 'Parallax',
  },
]

/** The same people, as posts on other sites. */
export const posts: TestimonialItem[] = [
  {
    quote: 'Moved our staging over this morning. Deploys are 3x faster and I did not read a single page of docs.',
    name: 'Ada Lovelace',
    handle: '@ada',
    platform: 'x',
    date: 'Mar 3, 2026',
    datetime: '2026-03-03',
  },
  {
    quote: 'Two years in, still the tool I recommend first. The changelog alone is worth following.',
    name: 'Grace Hopper',
    handle: 'Grace Hopper',
    platform: 'linkedin',
    date: 'Feb 18, 2026',
    datetime: '2026-02-18',
  },
  {
    quote: 'Opened an issue at 11pm, it was fixed and released by breakfast.',
    name: 'Mira Okafor',
    handle: '@mira.dev',
    platform: 'bluesky',
    date: 'Jan 29, 2026',
    datetime: '2026-01-29',
  },
  {
    quote: 'The CLI is a joy. Tab completion for everything, sane defaults, and errors that tell you what to do next.',
    name: 'Jonas Lindqvist',
    handle: 'jonasl',
    platform: 'github',
    date: 'Jan 12, 2026',
    datetime: '2026-01-12',
  },
  {
    quote: 'Walked through our whole setup on stream yesterday. Chat could not believe how short the config was.',
    name: 'Priya Raman',
    handle: '@priyabuilds',
    platform: 'youtube',
    date: 'Dec 2, 2025',
    datetime: '2025-12-02',
  },
  {
    quote: 'Best community I have been part of. Ask anything and someone from the team answers.',
    name: 'Tomás Herrera',
    handle: 'tomas#4410',
    platform: 'discord',
    date: 'Nov 20, 2025',
    datetime: '2025-11-20',
  },
]
