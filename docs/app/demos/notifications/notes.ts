import type { NotificationItem } from '@badelellc/ui'

const MINUTE = 60_000

/** Made-up notifications, newest first. Times are counted back from now. */
export function notes(): NotificationItem[] {
  const now = Date.now()
  return [
    {
      id: 1,
      category: 'Marketing',
      time: now - 2 * MINUTE,
      icon: 'trending_down',
      color: 'error',
      title: 'Campaign performance dropped',
      description: 'Conversions of the winter campaign are down 18% since yesterday.',
      body: 'Conversions of the winter campaign are down 18% since yesterday, mostly on mobile.\n\nThe new landing page loads 1.4s slower than the old one. Compare the two before the weekend.',
      unread: true,
      actions: [
        { label: 'Open campaign', value: 'open', icon: 'open_in_new' },
        { label: 'Dismiss', value: 'dismiss' },
      ],
    },
    {
      id: 2,
      category: 'Team',
      time: now - 15 * MINUTE,
      icon: 'rate_review',
      title: 'Performance reviews are due',
      description: '5 people in your team still need their Q4 review.',
      unread: true,
      actions: [
        { label: 'Start reviews', value: 'reviews' },
      ],
    },
    {
      id: 3,
      category: 'Onboarding',
      time: now - 62 * MINUTE,
      avatar: { name: 'Grace Hopper' },
      title: 'Grace Hopper signed her documents',
      description: 'Everything for her first day on Monday is ready.',
    },
    {
      id: 4,
      category: 'Billing',
      time: now - 26 * 60 * MINUTE,
      icon: 'receipt_long',
      color: 'success',
      title: 'Invoice paid',
      description: 'The invoice for November, $1,240.00, was paid with the card ending in 4242.',
    },
    {
      id: 5,
      category: 'Security',
      time: now - 4 * 24 * 60 * MINUTE,
      icon: 'shield',
      color: 'warning',
      title: 'New sign-in from Lisbon',
      description: 'Chrome on macOS, from 203.0.113.24. Was it you?',
      actions: [
        { label: 'It was me', value: 'mine' },
        { label: 'Secure account', value: 'secure', variant: 'outlined' },
      ],
    },
  ]
}
