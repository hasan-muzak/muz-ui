/**
 * Times are text as well: `14:30`, with seconds `14:30:00`. Here they are seconds since
 * midnight, because that is easier to calculate with.
 */
export interface Clock {
  hour: number
  minute: number
  second: number
}
export type TimeUnit = keyof Clock

const two = (value: number): string => String(value).padStart(2, '0')

/** The time in a text, also in one with a date. Nothing when there is none. */
export function readTime(text: string | null | undefined): Clock | undefined {
  const [, hour, minute, second = '0'] = /(?:^|[T ])(\d\d):(\d\d)(?::(\d\d))?/.exec(text ?? '') ?? []
  const clock = {
    hour: Number(hour),
    minute: Number(minute),
    second: Number(second),
  }
  return hour && clock.hour < 24 && clock.minute < 60 && clock.second < 60
    ? clock
    : undefined
}
export function writeTime({ hour, minute, second }: Clock, withSeconds = false): string {
  return `${two(hour)}:${two(minute)}${withSeconds
    ? `:${two(second)}`
    : ''}`
}
export const secondsOf = ({ hour, minute, second }: Clock): number => hour * 3600 + minute * 60 + second

/** Whether the language counts to twelve twice. */
export function isHour12(locale: string): boolean {
  return new Intl.DateTimeFormat(locale, { hour: 'numeric' }).resolvedOptions().hour12 ?? false
}
/** `AM` and `PM` in the language. */
export function dayPeriods(locale: string): [string, string] {
  const format = new Intl.DateTimeFormat(locale, { hour: 'numeric', hour12: true, timeZone: 'UTC' })
  const name = (hour: number): string => format.formatToParts(new Date(Date.UTC(2026, 0, 1, hour))).find(part => part.type === 'dayPeriod')?.value ?? (hour < 12
    ? 'AM'
    : 'PM')
  return [
    name(9),
    name(21),
  ]
}
/** `hour` in the language, for a screen reader. */
export function unitName(locale: string, unit: TimeUnit | 'dayPeriod' | 'day' | 'month' | 'year'): string {
  return new Intl.DisplayNames(locale, { type: 'dateTimeField' }).of(unit) ?? unit
}

export interface TimeLimits {
  min?: string
  max?: string
  /** Says of a time that it cannot be chosen. */
  isTaken?: (time: string) => boolean
  withSeconds?: boolean
}
export function isAllowed(clock: Clock, { min, max, isTaken, withSeconds }: TimeLimits): boolean {
  const time = writeTime(clock, true)
  return !(min && time < min.padEnd(8, ':00').slice(0, 8)) && !(max && time.slice(0, max.length) > max) && !isTaken?.(writeTime(clock, withSeconds))
}
