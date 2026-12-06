import type { LogEntry, LogSeverity, LogTime } from '../components/log-viewer/log-viewer'
import { createRank, fold } from './search'

/** From the least to the most severe, as Cloud Logging and syslog have them. */
export const LOG_SEVERITIES: LogSeverity[] = [
  'default',
  'debug',
  'info',
  'notice',
  'warning',
  'error',
  'critical',
  'alert',
  'emergency',
]

/** Names other loggers use for the same levels. */
const ALIASES: Record<string, LogSeverity> = {
  trace: 'debug',
  verbose: 'debug',
  log: 'info',
  information: 'info',
  warn: 'warning',
  err: 'error',
  fatal: 'critical',
  crit: 'critical',
  panic: 'emergency',
  emerg: 'emergency',
}

/** A level of any logger as one of ours. What is not known is `default`. */
export function logSeverity(value: unknown): LogSeverity {
  if (typeof value !== 'string')
    return 'default'
  const name = value.toLowerCase()
  return (LOG_SEVERITIES as string[]).includes(name)
    ? name as LogSeverity
    : ALIASES[name] ?? 'default'
}

/** How severe, from 0 (`default`) to 8 (`emergency`). */
export function severityRank(value: unknown): number {
  return LOG_SEVERITIES.indexOf(logSeverity(value))
}

/** Icon and colour of each level. The colour is a text colour of the theme. */
export const SEVERITY_LOOK: Record<LogSeverity, { icon: string, fill?: boolean, tone: string }> = {
  default: { icon: 'asterisk', tone: 'text-on-surface-variant' },
  debug: { icon: 'bug_report', tone: 'text-on-surface-variant' },
  info: { icon: 'info', tone: 'text-info' },
  notice: { icon: 'info', fill: true, tone: 'text-info' },
  warning: { icon: 'warning', tone: 'text-warning' },
  error: { icon: 'error', tone: 'text-error' },
  critical: { icon: 'error', fill: true, tone: 'text-error' },
  alert: { icon: 'notification_important', fill: true, tone: 'text-error' },
  emergency: { icon: 'emergency_home', fill: true, tone: 'text-error' },
}

/** @default names of the levels */
export const SEVERITY_NAMES: Record<LogSeverity, string> = {
  default: 'Default',
  debug: 'Debug',
  info: 'Info',
  notice: 'Notice',
  warning: 'Warning',
  error: 'Error',
  critical: 'Critical',
  alert: 'Alert',
  emergency: 'Emergency',
}

/** A moment in milliseconds. Text without a zone is UTC, as a log has no other. */
export function logMillis(time: LogTime | undefined): number {
  if (time instanceof Date)
    return time.getTime()
  if (typeof time === 'number')
    return time
  if (typeof time !== 'string')
    return Number.NaN
  const zoned = /(?:Z|[+-]\d\d:?\d\d)$/i.test(time) || !time.includes('T')
    ? time
    : `${time}Z`
  return Date.parse(zoned)
}

const formats = new Map<string, Intl.DateTimeFormat>()
function formatIn(timeZone: string): Intl.DateTimeFormat {
  let format = formats.get(timeZone)
  if (!format) {
    format = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      fractionalSecondDigits: 3,
      hourCycle: 'h23',
    })
    formats.set(timeZone, format)
  }
  return format
}

/**
 * `2026-12-05 14:03:21.123` in a zone: the same in every language, sortable, and as wide in
 * every row. A zone that does not exist is UTC.
 */
export function formatLogTime(time: number, timeZone = 'UTC'): string {
  if (!Number.isFinite(time))
    return '-'
  let format: Intl.DateTimeFormat
  try {
    format = formatIn(timeZone)
  }
  catch {
    format = formatIn('UTC')
  }
  const parts: Record<string, string> = {}
  for (const part of format.formatToParts(time))
    parts[part.type] = part.value
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}.${parts.fractionalSecond}`
}

/** How a zone is written in a header: `UTC`, or its offset, such as `GMT+3`, at a moment. */
export function zoneLabel(timeZone: string, at: number): string {
  if (timeZone.toUpperCase() === 'UTC')
    return 'UTC'
  try {
    const name = new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'shortOffset' })
      .formatToParts(Number.isFinite(at)
        ? at
        : 0)
      .find(part => part.type === 'timeZoneName')
      ?.value
    return name === 'GMT'
      ? 'UTC'
      : name ?? timeZone
  }
  catch {
    return timeZone
  }
}

export type JsonPartKind = 'key' | 'string' | 'number' | 'literal' | 'plain'
export interface JsonPart {
  kind: JsonPartKind
  text: string
}

/** Text of a value for the eye: JSON with two spaces, or the text as it is. */
export function prettyJson(value: unknown): string {
  if (typeof value === 'string')
    return value
  try {
    return JSON.stringify(value, (_, inner) => typeof inner === 'bigint'
      ? String(inner)
      : inner, 2) ?? String(value)
  }
  catch {
    return String(value)
  }
}

const TOKENS = /("(?:\\.|[^"\\])*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi

/** Pretty JSON cut into keys, strings, numbers and the rest, to colour. No highlighter is needed for this. */
export function jsonParts(value: unknown): JsonPart[] {
  const text = prettyJson(value)
  if (typeof value === 'string') {
    return [
      { kind: 'plain', text },
    ]
  }
  const parts: JsonPart[] = []
  let at = 0
  for (const match of text.matchAll(TOKENS)) {
    const index = match.index
    if (index > at) {
      parts.push({
        kind: 'plain',
        text: text.slice(at, index),
      })
    }
    if (match[1] !== undefined) {
      if (match[2] !== undefined) {
        parts.push({ kind: 'key', text: match[1] })
        parts.push({ kind: 'plain', text: match[2] })
      }
      else {
        parts.push({ kind: 'string', text: match[1] })
      }
    }
    else {
      parts.push({
        kind: /\d/.test(match[0])
          ? 'number'
          : 'literal',
        text: match[0],
      })
    }
    at = index + match[0].length
  }
  if (at < text.length) {
    parts.push({
      kind: 'plain',
      text: text.slice(at),
    })
  }
  return parts
}

const searchTexts = new WeakMap<object, { label: string, rest: string }>()
/**
 * Whether an entry has every word, in its message, its source or anywhere else in it.
 * The folded text of an entry is remembered, so typing does not write thousands again.
 */
export type LogFieldKind = 'string' | 'number' | 'literal' | 'empty'
/** One value of an entry, by where it is. */
export interface LogField {
  /** Where it is: `http.status`, `tags.0`. */
  path: string
  text: string
  kind: LogFieldKind
}
/**
 * Every value inside, each by its path, as logging tools list them. An empty object or list is
 * one field. `skip` leaves out keys at the top.
 */
export function logFields(value: unknown, skip: readonly string[] = [], root = 'value'): LogField[] {
  const fields: LogField[] = []
  const walk = (item: unknown, path: string): void => {
    if (item === undefined || typeof item === 'function')
      return
    if (item instanceof Date) {
      fields.push({
        path: path || root,
        text: Number.isNaN(item.getTime())
          ? String(item)
          : item.toISOString(),
        kind: 'string',
      })
      return
    }
    if (item !== null && typeof item === 'object') {
      const keys = Object.keys(item)
      if (!keys.length) {
        fields.push({
          path: path || root,
          text: Array.isArray(item)
            ? '[]'
            : '{}',
          kind: 'empty',
        })
        return
      }
      for (const key of keys) {
        if (!path && skip.includes(key))
          continue
        walk((item as Record<string, unknown>)[key], path
          ? `${path}.${key}`
          : key)
      }
      return
    }
    fields.push({
      path: path || root,
      text: String(item),
      kind: typeof item === 'string'
        ? 'string'
        : typeof item === 'number' || typeof item === 'bigint'
          ? 'number'
          : 'literal',
    })
  }
  walk(value, '')
  return fields
}

export function logSearch(query: string): (entry: LogEntry) => boolean {
  if (!query.trim())
    return () => true
  const rank = createRank(query)
  return (entry) => {
    let text = searchTexts.get(entry)
    if (!text) {
      const { message, source, ...rest } = entry
      text = {
        label: fold(String(message ?? '')),
        rest: fold(`${source ?? ''} ${prettyJson(rest)}`),
      }
      searchTexts.set(entry, text)
    }
    return rank(text) !== undefined
  }
}
