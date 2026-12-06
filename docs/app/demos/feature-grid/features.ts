import type { FeatureItem } from '@muz/ui'

/** Features of a made-up product, Acme. */
export const features: FeatureItem[] = [
  {
    icon: 'bolt',
    label: 'Speed',
    title: 'Fast by default.',
    description: 'Every request is served from the region nearest to the visitor, with nothing to configure.',
    link: { label: 'See the benchmarks', href: '#features' },
  },
  {
    icon: 'shield',
    label: 'Security',
    title: 'Private by design.',
    description: 'Keys never leave your account, and every action is in the audit log.',
  },
  {
    icon: 'sync',
    label: 'Reliability',
    title: 'Retries that adapt.',
    description: 'Failed jobs come back with a different strategy before anything reaches you.',
  },
  {
    icon: 'terminal',
    label: 'Developers',
    title: 'One command to start.',
    description: 'Install the CLI, log in, deploy. Your first service is live in a minute.',
  },
  {
    icon: 'monitoring',
    label: 'Insight',
    title: 'Logs and metrics in one place.',
    description: 'Follow a request from the edge to the database without changing tabs.',
  },
  {
    icon: 'groups',
    label: 'Teams',
    title: 'Built for teams.',
    description: 'Roles, reviews and shared environments, with single sign-on on every plan.',
  },
]
