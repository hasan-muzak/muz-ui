import type { CalendarDate, DateDuration } from '@internationalized/date'
import { endOfMonth, getDayOfWeek, getLocalTimeZone, parseDate, toCalendarDate, today } from '@internationalized/date'
import { readTime, secondsOf } from './time'

/**
 * Dates are text, as an API and a native date input have them: `2026-12-05`, a month
 * `2026-12` and a year `2026`. They can be compared as text, are the same on the
 * server, and no time zone can move them to the day before.
 */
export type DateUnit = 'day' | 'month' | 'year'
/** First and last day. Both are in it. */
export type DateRange = [start: string, end: string]

const LENGTH: Record<DateUnit, number> = { day: 10, month: 7, year: 4 }

/** The day in a text, or the first one of a month or year. Nothing when there is none. */
export function readDate(text: string | null | undefined): CalendarDate | undefined {
  const [, year, month = '01', day = '01'] = /^(\d{4})(?:-(\d\d))?(?:-(\d\d))?(?:$|[T ])/.exec(text ?? '') ?? []
  if (!year)
    return undefined
  try {
    const date = parseDate(`${year}-${month}-${day}`)
    return date.toString() === `${year}-${month}-${day}`
      ? date
      : undefined
  }
  catch {
    return undefined
  }
}
export const writeDate = (date: CalendarDate, unit: DateUnit = 'day'): string => date.toString().slice(0, LENGTH[unit])
/** Two texts of different length, compared by what both have. */
export function isBefore(a: string, b: string): boolean {
  const length = Math.min(a.length, b.length)
  return a.slice(0, length) < b.slice(0, length)
}

/** 0 is Sunday. */
export const weekdayOf = (date: CalendarDate): number => new Date(`${date.toString()}T00:00Z`).getUTCDay()
export function firstDayFor(locale: string): number {
  // The week of 4 January 2026, a Sunday. The library has its own table, so the server and every browser agree.
  const sunday = parseDate('2026-01-04')
  return (7 - getDayOfWeek(sunday, locale)) % 7
}
export const startOfWeek = (date: CalendarDate, firstDay: number): CalendarDate => date.subtract({ days: (weekdayOf(date) - firstDay + 7) % 7 })
/** Of the year that has the Thursday, as ISO 8601 says. */
export function weekNumberOf(date: CalendarDate): number {
  const thursday = startOfWeek(date, 1).add({ days: 3 })
  const start = thursday.set({ month: 1, day: 1 })
  return Math.floor(thursday.compare(start) / 7) + 1
}

/** Browsers and Node do not agree on which space is the narrow one, and the server's text has to be the same. */
export const plainSpaces = (text: string): string => text.replace(/[\u00A0\u2009\u202F]/g, ' ')

/** `5 days`, in the language. */
export function countText(count: number, unit: DateUnit, locale: string): string {
  return plainSpaces(new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'long' }).format(count))
}
/** From one to the other, with both. */
export function countBetween([start, end]: DateRange, unit: DateUnit): number {
  const [from, to] = [
    readDate(start),
    readDate(end),
  ]
  if (!from || !to)
    return 0
  return 1 + (unit === 'day'
    ? to.compare(from)
    : unit === 'month'
      ? (to.year - from.year) * 12 + to.month - from.month
      : to.year - from.year)
}

/** `2h 30m`, also past midnight. */
export function durationText(start: string, end: string, locale: string): string {
  const [from, to] = [
    readTime(start),
    readTime(end),
  ]
  if (!from || !to)
    return ''
  const minutes = Math.round((secondsOf(to) - secondsOf(from)) / 60 + 1440) % 1440
  const write = (value: number, unit: 'hour' | 'minute'): string => new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'narrow' }).format(value)
  return plainSpaces([
    minutes >= 60 && write(Math.floor(minutes / 60), 'hour'),
    (minutes % 60 || !minutes) && write(minutes % 60, 'minute'),
  ].filter(Boolean).join(' '))
}

/* ── For apps ── */

/** Today where the visitor is, as `2026-12-05`. On the server, where the server is: use it in events and effects, not while rendering. */
export function todayDate(timeZone: string = getLocalTimeZone()): string {
  return today(timeZone).toString()
}
/** `addToDate('2026-01-31', { months: 1 })` is `2026-02-28`. Negative numbers go back. */
export function addToDate(date: string, duration: Pick<DateDuration, 'days' | 'weeks' | 'months' | 'years'>): string {
  return readDate(date)?.add(duration).toString() ?? date
}
/** First day of the week, month or year. A week starts on Monday, or on `firstDay`, where 0 is Sunday. */
export function startOfDate(date: string, unit: 'week' | 'month' | 'year', firstDay = 1): string {
  const day = readDate(date)
  if (!day)
    return date
  return (unit === 'week'
    ? startOfWeek(day, firstDay)
    : day.set(unit === 'month'
        ? { day: 1 }
        : { month: 1, day: 1 })).toString()
}
/** Last day of the week, month or year. */
export function endOfDate(date: string, unit: 'week' | 'month' | 'year', firstDay = 1): string {
  const day = readDate(date)
  if (!day)
    return date
  return (unit === 'week'
    ? startOfWeek(day, firstDay).add({ days: 6 })
    : unit === 'month'
      ? endOfMonth(day)
      : day.set({ month: 12, day: 31 })).toString()
}

const formatterOf = (locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat => new Intl.DateTimeFormat(locale, { calendar: 'gregory', ...options, timeZone: 'UTC' })
/** A date for people. Never a day off, whatever the time zone: the text has none. */
export function formatDay(date: CalendarDate, locale: string, options: Intl.DateTimeFormatOptions): string {
  return plainSpaces(formatterOf(locale, options).format(toCalendarDate(date).toDate('UTC')))
}
function momentOf(text: string | null | undefined): Date | undefined {
  const day = readDate(text)
  const time = readTime(text)
  return day && new Date(day.toDate('UTC').getTime() + (time
    ? secondsOf(time) * 1000
    : 0))
}
/** `formatDate('2026-12-05', 'tr')` is `5 Ara 2026`. Other looks with the options of `Intl.DateTimeFormat`, also of the time in it. Empty for no date. */
export function formatDate(date: string | null | undefined, locale: string, options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' }): string {
  const moment = momentOf(date)
  return moment
    ? plainSpaces(formatterOf(locale, options).format(moment))
    : ''
}
/** Two dates without what they share: `Apr 17 – 21, 2026`. */
export function formatDateRange(range: DateRange | null | undefined, locale: string, options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' }): string {
  const [start, end] = [
    momentOf(range?.[0]),
    momentOf(range?.[1]),
  ]
  return start && end
    ? plainSpaces(formatterOf(locale, options).formatRange(start, end))
    : ''
}
/** `formatTime('14:30', 'en')` is `2:30 PM`. Empty for no time. */
export function formatTime(time: string | null | undefined, locale: string, options: Intl.DateTimeFormatOptions = { timeStyle: 'short' }): string {
  return readTime(time)
    ? formatDate(`2026-01-01T${time}`, locale, options)
    : ''
}
