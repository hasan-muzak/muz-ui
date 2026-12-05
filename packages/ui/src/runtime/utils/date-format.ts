import type { DateUnit } from './date'
import type { TimeUnit } from './time'
import { endOfMonth, fromAbsolute, parseAbsolute, parseDateTime, toCalendarDateTime, toZoned } from '@internationalized/date'
import { plainSpaces, readDate } from './date'
import { toLatinDigits } from './number'
import { dayPeriods, isHour12, readTime, writeTime } from './time'

/** What a date is typed in: one after the other, in the order of the language. */
export type SectionType = DateUnit | TimeUnit | 'dayPeriod'
export interface DateSection {
  type: SectionType
  /** Digits. */
  length: number
  /** What is there while it is empty. */
  hint: string
}
export interface DateFormat {
  /** Sections, and the text between them. */
  parts: (DateSection | string)[]
  sections: DateSection[]
  /** The whole while it is empty: `MM/DD/YYYY`. */
  pattern: string
  hour12: boolean
  periods: [string, string]
  /** A number in the digits of the language. */
  show: (value: number, length: number) => string
}

/** Hours are 0 to 23, whatever is shown. Half of the day is 0 or 1, and can be missing when the hour is there. */
export type SectionValues = Partial<Record<SectionType, number>>

/** Letters for day, month and year where they are not D, M and Y. */
const LETTERS: Record<string, string> = {
  cs: 'DMR',
  da: 'DMÅ',
  de: 'TMJ',
  es: 'DMA',
  fi: 'PKV',
  fr: 'JMA',
  hu: 'NHÉ',
  it: 'GMA',
  nb: 'DMÅ',
  nl: 'DMJ',
  no: 'DMÅ',
  pl: 'DMR',
  pt: 'DMA',
  ru: 'ДМГ',
  sk: 'DMR',
  sv: 'DMÅ',
  tr: 'GAY',
  uk: 'ДМР',
}
const LENGTH: Record<SectionType, number> = {
  year: 4,
  month: 2,
  day: 2,
  hour: 2,
  minute: 2,
  second: 2,
  dayPeriod: 2,
}
const TOKENS: Record<string, SectionType> = {
  YYYY: 'year',
  MM: 'month',
  DD: 'day',
  HH: 'hour',
  hh: 'hour',
  mm: 'minute',
  ss: 'second',
  A: 'dayPeriod',
}

export function createDateFormat({ locale, units, hour12 = isHour12(locale), format }: {
  locale: string
  units: (DateUnit | TimeUnit)[]
  hour12?: boolean
  /** `DD.MM.YYYY HH:mm`, or `hh:mm A`. */
  format?: string
}): DateFormat {
  const has12 = format
    ? /hh|A/.test(format)
    : hour12
  const letters = LETTERS[locale.split('-')[0]!] ?? 'DMY'
  const numbers = new Intl.NumberFormat(locale, { useGrouping: false })
  const digits = Array.from({ length: 10 }, (_, digit) => numbers.format(digit))
  const section = (type: SectionType): DateSection => ({
    type,
    length: LENGTH[type],
    hint: ['day', 'month', 'year'].includes(type)
      ? letters[['day', 'month', 'year'].indexOf(type)]!.repeat(LENGTH[type])
      : '--',
  })

  const parts: DateFormat['parts'] = []
  if (format) {
    for (const [text] of format.matchAll(/YYYY|MM|DD|HH|hh|mm|ss|A|[^YMDHhmsA]+/g)) {
      parts.push(TOKENS[text]
        ? section(TOKENS[text]!)
        : text)
    }
  }
  else {
    const has = (unit: DateUnit | TimeUnit): boolean => units.includes(unit)
    const two = (unit: DateUnit | TimeUnit): '2-digit' | undefined => has(unit)
      ? '2-digit'
      : undefined
    const shown = new Intl.DateTimeFormat(locale, {
      calendar: 'gregory',
      timeZone: 'UTC',
      year: has('year')
        ? 'numeric'
        : undefined,
      month: two('month'),
      day: two('day'),
      hour: two('hour'),
      minute: two('minute'),
      second: two('second'),
      ...(has('hour') && { hour12: has12 }),
    }).formatToParts(new Date(Date.UTC(2026, 10, 25, 22, 35, 45)))
    for (const { type, value } of shown) {
      if (type in LENGTH)
        parts.push(section(type as SectionType))
      else if (type === 'literal')
        parts.push(plainSpaces(value).replace(/[\u061C\u200E\u200F]/g, ''))
    }
  }
  return {
    parts,
    sections: parts.filter(part => typeof part !== 'string'),
    pattern: parts.map(part => typeof part === 'string'
      ? part
      : part.hint).join(''),
    hour12: has12,
    periods: dayPeriods(locale),
    show: (value, length) => String(value).padStart(length, '0').replace(/\d/g, digit => digits[Number(digit)]!),
  }
}

/** Of a section, as it is stored. */
export function boundsOf(type: SectionType): [min: number, max: number] {
  return ({
    year: [1000, 9999],
    month: [1, 12],
    day: [1, 31],
    hour: [0, 23],
    minute: [0, 59],
    second: [0, 59],
    dayPeriod: [0, 1],
  } satisfies Record<SectionType, [number, number]>)[type]
}

export function showSection({ type, length }: DateSection, value: number, format: DateFormat): string {
  if (type === 'dayPeriod')
    return format.periods[value]!
  return format.show(type === 'hour' && format.hour12
    ? value % 12 || 12
    : value, length)
}

/** From the model, without its time zone. */
export function valuesOf(text: string | null | undefined): SectionValues {
  const date = readDate(text)
  const time = readTime(text)
  const length = /^[\d-]*/.exec(text ?? '')![0].length
  return {
    ...(date && { year: date.year }),
    ...(date && length > 4 && { month: date.month }),
    ...(date && length > 7 && { day: date.day }),
    ...(time && {
      ...time,
      dayPeriod: Number(time.hour >= 12),
    }),
  }
}
/** The date in the sections, as far as it goes. Nothing when something is missing, or there is no such day. */
export function dateOf({ year, month, day }: SectionValues, unit: DateUnit): string | undefined {
  const text = [
    year,
    ...(unit === 'year'
      ? []
      : [month]),
    ...(unit === 'day'
      ? [day]
      : []),
  ].map((value, index) => value === undefined
    ? '?'
    : String(value).padStart(index
        ? 2
        : 4, '0')).join('-')
  return readDate(text) && text
}
export function timeOf({ hour, minute, second, dayPeriod }: SectionValues, format: DateFormat, withSeconds: boolean): string | undefined {
  return hour === undefined || minute === undefined || (withSeconds && second === undefined) || (format.hour12 && dayPeriod === undefined)
    ? undefined
    : writeTime({ hour, minute, second: second ?? 0 }, withSeconds)
}

/** `87` is 1987 and `26` 2026. Further than twenty years ahead is probably behind. */
export function completeYear(year: number): number {
  const now = new Date().getFullYear()
  const century = now - now % 100
  return century + year > now + 20
    ? century + year - 100
    : century + year
}

/** What was pasted or filled in by the browser: the text of an API, or in the order of the language. */
export function readText(text: string, format: DateFormat): SectionValues | undefined {
  const types = format.sections.map(section => section.type)
  const isFull = (values: SectionValues): boolean => types.some(type => values[type] !== undefined) && types.every(type => values[type] !== undefined || (type === 'second' && values.minute !== undefined) || !['year', 'month', 'day'].includes(type))
  const clean = toLatinDigits(plainSpaces(text)).trim()
  if (/^\d{4}-\d\d|^\d\d:\d\d(?::\d\d)?$/.test(clean)) {
    const values = valuesOf(clean)
    if (isFull(values))
      return values
  }
  const sections = format.sections.filter(section => section.type !== 'dayPeriod')
  let groups: string[] = clean.match(/\d+/g) ?? []
  // `05122026`
  if (groups.length === 1 && groups[0]!.length === sections.reduce((sum, { length }) => sum + length, 0)) {
    let rest = groups[0]!
    groups = sections.map(({ length }) => {
      const group = rest.slice(0, length)
      rest = rest.slice(length)
      return group
    })
  }
  const dates = sections.filter(({ type }) => ['year', 'month', 'day'].includes(type))
  if (groups.length < (dates.length || 2) || groups.length > sections.length)
    return undefined
  const order = sections.slice(0, groups.length).map(({ type }) => type)
  // The year comes first wherever it is in the language.
  if (groups[0]!.length === 4 && order[0] !== 'year' && dates.length === 3)
    order.splice(0, 3, 'year', 'month', 'day')
  const values: SectionValues = {}
  for (const [index, type] of order.entries()) {
    const group = groups[index]!
    const number = Number(group)
    const value = type === 'year' && group.length <= 2
      ? completeYear(number)
      : number
    const [min, max] = boundsOf(type)
    if (value < min || value > max)
      return undefined
    values[type] = value
  }
  if (values.hour !== undefined) {
    const said = format.periods.findIndex(period => clean.toLowerCase().includes(period.toLowerCase()))
    const half = said >= 0
      ? said
      : /p\.?m/i.test(clean)
        ? 1
        : /a\.?m/i.test(clean)
          ? 0
          : undefined
    if (half !== undefined && values.hour <= 12)
      values.hour = values.hour % 12 + half * 12
    // `2:30` can be both, `14:30` cannot.
    if (half !== undefined || values.hour > 12 || values.hour === 0 || !format.hour12)
      values.dayPeriod = Number(values.hour >= 12)
    if (types.includes('second'))
      values.second ??= 0
  }
  return isFull(values)
    ? values
    : undefined
}

/** Whether the last day of the month comes before this one. */
export function isDayMissing({ year, month, day }: SectionValues): boolean {
  if (day === undefined || month === undefined)
    return false
  // In a year that nobody has chosen yet, there can be a 29 February.
  return day > endOfMonth(readDate(`${String(year ?? 2024).padStart(4, '0')}-${String(month).padStart(2, '0')}`)!).day
}

/* ── Moments ── */

const HAS_ZONE = /T.*(?:Z|[+-]\d\d:?\d\d)$/
/** What the clocks in the zone show: `2026-12-05T14:30:00`. Text without a zone is that already. */
export function toWall(text: string, zone: string | undefined): string {
  if (!zone || !HAS_ZONE.test(text))
    return text
  try {
    return toCalendarDateTime(parseAbsolute(text, zone)).toString()
  }
  catch {
    return ''
  }
}
/** The moment when they do, as an API has it: `2026-12-05T11:30:00.000Z`. */
export const toMoment = (wall: string, zone: string): string => toZoned(parseDateTime(wall), zone).toAbsoluteString()
/** `GMT+3`, at that moment. */
export function zoneName(zone: string, locale: string, moment: string | undefined): string {
  const date = moment
    ? fromAbsolute(Date.parse(moment), 'UTC').toDate()
    : new Date()
  return new Intl.DateTimeFormat(locale, { timeZone: zone, timeZoneName: 'shortOffset' }).formatToParts(date).find(part => part.type === 'timeZoneName')?.value ?? zone
}
