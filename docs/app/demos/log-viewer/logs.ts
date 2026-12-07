import type { LogEntry } from '@badelellc/ui'

/** Made-up log entries of a made-up app, the same on every load and on the server. */
export interface DemoLog extends LogEntry {
  id: number
  time: number
  severity: string
  source: string
  message: string
  payload: Record<string, any>
}

/** Looks like chance, and is the same for everyone. */
export const chance = (seed: number): number => Math.abs(Math.sin(seed * 12.9898) * 43758.5453) % 1

const pick = <T>(list: T[], seed: number): T => list[Math.floor(chance(seed) * list.length)]!

const PATHS = [
  '/api/projects',
  '/api/projects/42/members',
  '/api/usage',
  '/api/invoices',
  '/v1/sessions',
  '/healthz',
  '/api/webhooks',
]
const AGENTS = [
  'Mozilla/5.0 (Macintosh)',
  'curl/8.7.1',
  'acme-cli/2.3.0',
  'Go-http-client/2.0',
]
const JOBS = [
  'digest.send',
  'usage.rollup',
  'invoices.render',
  'cache.warm',
  'exports.csv',
]

/** One entry: what each service says, more often the dull things. */
function entry(id: number, time: number, trouble: boolean): DemoLog {
  const roll = chance(id + 0.3) ** (trouble ? 0.35 : 1.4)
  const source = pick([
    'api',
    'api',
    'api',
    'worker',
    'billing',
    'auth',
    'scheduler',
  ], id + 0.7)
  const trace = Math.floor(chance(id + 0.9) * 0xFFFFFFFF).toString(16).padStart(8, '0')
  if (source === 'api') {
    const path = pick(PATHS, id + 1.1)
    const method = pick([
      'GET',
      'GET',
      'GET',
      'POST',
      'PATCH',
      'DELETE',
    ], id + 1.3)
    const status = roll > 0.97
      ? 503
      : roll > 0.9
        ? 500
        : roll > 0.8
          ? 404
          : roll > 0.7
            ? 201
            : 200
    const latency = Math.round(8 + chance(id + 1.5) ** 3 * (status >= 500
      ? 9000
      : 900))
    return {
      id,
      time,
      severity: status >= 500
        ? 'error'
        : status >= 400
          ? 'warning'
          : latency > 600
            ? 'notice'
            : 'info',
      source,
      message: `${method} ${path} ${status} in ${latency}ms`,
      payload: {
        httpRequest: {
          method,
          url: `https://app.acme.dev${path}`,
          status,
          latency: `${latency / 1000}s`,
          userAgent: pick(AGENTS, id + 1.7),
          remoteIp: `203.0.113.${Math.floor(chance(id + 1.9) * 250)}`,
        },
        trace: `projects/acme/traces/${trace}`,
        labels: {
          region: pick(['eu-west-1', 'us-east-1'], id + 2.1),
          version: '2026.12.4',
        },
      },
    }
  }
  if (source === 'worker' || source === 'scheduler') {
    const job = pick(JOBS, id + 2.3)
    const failed = roll > 0.93
    return {
      id,
      time,
      severity: failed
        ? (roll > 0.99
            ? 'critical'
            : 'error')
        : roll < 0.15
          ? 'debug'
          : 'info',
      source,
      message: failed
        ? `Job ${job} failed: connection to db-1.internal reset after 3 tries`
        : roll < 0.15
          ? `Job ${job} picked up by worker-${Math.floor(chance(id + 2.5) * 8)}`
          : `Job ${job} finished in ${(chance(id + 2.7) * 4).toFixed(2)}s`,
      payload: {
        job,
        attempt: failed ? 3 : 1,
        queue: 'default',
        durationMs: Math.round(chance(id + 2.7) * 4000),
        ...(failed
          ? {
              error: { code: 'ECONNRESET', host: 'db-1.internal', port: 5432 },
            }
          : {}),
      },
    }
  }
  if (source === 'billing') {
    const amount = Math.round(chance(id + 3.1) * 50000) / 100
    const declined = roll > 0.9
    return {
      id,
      time,
      severity: declined ? 'warning' : 'info',
      source,
      message: declined
        ? `Payment for invoice INV-${1000 + (id % 900)} declined: insufficient funds`
        : `Invoice INV-${1000 + (id % 900)} paid: ${amount.toFixed(2)} EUR`,
      payload: {
        invoice: `INV-${1000 + (id % 900)}`,
        amount,
        currency: 'EUR',
        customer: `cus_${trace}`,
        declined,
      },
    }
  }
  const denied = roll > 0.85
  return {
    id,
    time,
    severity: denied
      ? (roll > 0.995
          ? 'alert'
          : 'warning')
      : 'info',
    source,
    message: denied
      ? `Sign-in refused for user ${trace.slice(0, 6)}@example.com: wrong password`
      : `Session started for user ${trace.slice(0, 6)}@example.com`,
    payload: {
      user: `${trace.slice(0, 6)}@example.com`,
      method: pick(['password', 'passkey', 'sso'], id + 3.3),
      ip: `198.51.100.${Math.floor(chance(id + 3.5) * 250)}`,
    },
  }
}

/** Five past one on the 5th of December 2026, in UTC. */
export const START = Date.parse('2026-12-05T13:05:00Z')

/** `count` entries from `from` on, about `gap` milliseconds apart, with a bad stretch now and then. */
export function makeLogs(count: number, from = START, gap = 900, firstId = 1): DemoLog[] {
  const logs: DemoLog[] = []
  let time = from
  for (let index = 0; index < count; index++) {
    const id = firstId + index
    time += Math.round(chance(id + 0.1) * gap * 2)
    logs.push(entry(id, time, id % 400 > 330))
  }
  return logs
}

/** The next entry after `last`, for a live tail. */
export function nextLog(last: DemoLog, time: number): DemoLog {
  return entry(last.id + 1, time, (last.id + 1) % 60 > 50)
}
