import type { StatusTrackerProps } from '@badelellc/ui'

type Item = NonNullable<StatusTrackerProps['items']>[number]

const LABEL = {
  operational: 'No incidents',
  degraded: 'Elevated latency',
  down: 'Outage, 42 min',
  maintenance: 'Scheduled maintenance',
  unknown: 'No data',
} as const

/** Made-up uptime of a service, one bar a day: the same on the server and in the browser. */
export function uptime(days = 90, incidents: Record<number, Item['status']> = {
  23: 'degraded',
  40: 'maintenance',
  61: 'down',
  62: 'degraded',
  80: 'degraded',
}): Item[] {
  return Array.from({ length: days }, (_, index) => {
    const status = incidents[index] ?? 'operational'
    const day = new Date(Date.UTC(2026, 11, 7 - days + 1 + index))
    return {
      status,
      label: LABEL[status],
      date: day.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      }),
    }
  })
}
