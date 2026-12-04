import type { Masked, Masker } from './mask'

export interface NumberTextOptions {
  locale: string
  format?: Intl.NumberFormatOptions
  /** Digits after the separator, at most. */
  decimals: number
  /** Whether there can be a minus. */
  negative: boolean
}

/** More digits than this do not fit in a number. */
const MAX_DIGITS = 15
const MINUS = /[-\u2212\u2012\u2013\uFE63\uFF0D]/
const SEPARATOR = /[.,\u066B\uFF0E\uFF0C]/
const SYSTEMS = [
  '0123456789',
  '٠١٢٣٤٥٦٧٨٩',
  '۰۱۲۳۴۵۶۷۸۹',
  '０１２３４５６７８９',
]

/** `٣` → `3`, for the usual systems. Other characters stay as they are. */
export function toLatinDigits(text: string): string {
  return [...text].map((char) => {
    const system = SYSTEMS.find(digits => digits.includes(char))
    return system
      ? String(system.indexOf(char))
      : char
  }).join('')
}

/** Digits after the point of a number as JavaScript writes it. */
export function decimalsOf(value: number): number {
  const [digits = '', exponent = '0'] = String(value).split('e')
  return Math.max(0, (digits.split('.')[1]?.length ?? 0) - Number(exponent))
}

/** `0.1 + 0.2` is `0.3`. */
export function roundTo(value: number, decimals: number): number {
  return Number(value.toFixed(Math.min(decimals, 20)))
}

/** The number a step up or down leads to. Between two steps it goes to the next one, as a native input does. */
export function stepFrom(value: number | null, by: number, options: { step: number, min?: number, max?: number }): number {
  const { step, min, max } = options
  const limited = (next: number): number => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, next))
  if (value === null && min !== undefined && Number.isFinite(min))
    return limited(min)
  const from = value ?? 0
  const base = min !== undefined && Number.isFinite(min)
    ? min
    : 0
  const decimals = Math.max(decimalsOf(step), decimalsOf(base), decimalsOf(from))
  const steps = roundTo((from - base) / step, 9)
  const next = by > 0
    ? Math.floor(steps) + by
    : Math.ceil(steps) + by
  return limited(roundTo(base + next * step, decimals))
}

/** What the format puts around the number: a currency, a unit or a percent sign. */
export function numberAffixes(locale: string, format: Intl.NumberFormatOptions | undefined, value: number | null): { prefix: string, suffix: string } {
  const parts = new Intl.NumberFormat(locale, format).formatToParts(Math.abs(value ?? 0))
  const isNumber = (type: string): boolean => [
    'integer',
    'group',
    'decimal',
    'fraction',
    'infinity',
    'nan',
  ].includes(type)
  const first = parts.findIndex(part => isNumber(part.type))
  const last = parts.findLastIndex(part => isNumber(part.type))
  const join = (list: Intl.NumberFormatPart[]): string => list.map(part => part.value).join('').trim()
  return {
    prefix: join(parts.slice(0, first)),
    suffix: join(parts.slice(last + 1)),
  }
}

/**
 * Text and number, in the way of a language. It is a mask: the separators between
 * thousands come while typing. `raw` is the number as JavaScript writes it.
 */
export function createNumberText(options: NumberTextOptions): Masker {
  const { locale, format, decimals, negative } = options
  const isPercent = format?.style === 'percent'
  const common = { numberingSystem: format?.numberingSystem } as Intl.NumberFormatOptions
  const grouping = format?.useGrouping === false
    ? false
    // Otherwise some languages leave `1234` as it is and the text would jump when it gets longer.
    : 'always' as const
  const final = new Intl.NumberFormat(locale, {
    ...common,
    useGrouping: grouping,
    minimumFractionDigits: Math.min(format?.minimumFractionDigits ?? (format?.style === 'currency'
      ? new Intl.NumberFormat(locale, format).resolvedOptions().minimumFractionDigits ?? 0
      : 0), decimals),
    maximumFractionDigits: decimals,
  })
  const whole = new Intl.NumberFormat(locale, { ...common, useGrouping: grouping, maximumFractionDigits: 0 })
  const sample = new Intl.NumberFormat(locale, { ...common, useGrouping: 'always', minimumFractionDigits: 1 }).formatToParts(-1234567.8)
  const symbol = (type: string, fallback: string): string => sample.find(part => part.type === type)?.value ?? fallback
  const decimal = symbol('decimal', '.')
  const group = symbol('group', ',')
  // Some languages put invisible marks of direction around it.
  const minus = MINUS.exec(symbol('minusSign', '-'))?.[0] ?? '-'
  const numerals = [
    ...new Intl.NumberFormat(locale, { ...common, useGrouping: false }).format(9876543210),
  ].reverse()

  /** Digits of any of the usual systems as 0–9, and separators and signs as they are. */
  function latin(text: string): string {
    return [...text].map((char) => {
      const own = numerals.indexOf(char)
      return own >= 0
        ? String(own)
        : toLatinDigits(char)
    }).join('')
  }
  const local = (digits: string): string => digits.replace(/\d/g, digit => numerals[Number(digit)]!)

  /** A number in our characters: `-1234.5`. Text from elsewhere can have other separators than the language. */
  function normalise(text: string): string {
    const chars = latin(text).replace(/\u066C/g, '')
    const sign = /^\D*/.exec(chars)![0]
    const isNegative = MINUS.test(sign)
    const separators = [...chars].filter(char => SEPARATOR.test(char))
    const last = separators.at(-1)
    const at = last
      ? chars.lastIndexOf(last)
      : -1
    const isDecimal = last !== undefined && separators.filter(char => char === last).length === 1 && (
      last === decimal
      || new Set(separators).size > 1
      // `1.234` is a thousand where that is how it is written, and `1.5` never is.
      || last !== group
      || !/^\D*\d{1,3}$/.test(chars.slice(0, at))
      || !/^\d{3}(?!\d)/.test(chars.slice(at + 1))
    )
    const digits = (part: string): string => part.replace(/\D/g, '')
    return (isNegative
      ? '-'
      : '') + (isDecimal
      ? `${digits(chars.slice(0, at))}.${digits(chars.slice(at + 1))}`
      : digits(chars))
  }

  /** The text while typing: everything stays as it was typed, only the separators come. */
  function layout(typed: string): string {
    const isNegative = typed.startsWith('-') && negative
    const [int = '', fraction] = typed.replace(/^-/, '').split('.')
    const digits = int.slice(0, MAX_DIGITS)
    // A one before it keeps the zeros at the start: someone may be about to replace the first digit.
    const grouped = grouping && digits.length > 3
      ? whole.format(BigInt(`1${digits}`)).slice(numerals[1]!.length).replace(/^\P{Nd}+/u, '')
      : local(digits)
    return (isNegative
      ? minus
      : '') + grouped + (fraction !== undefined && decimals > 0
      ? decimal + local(fraction.slice(0, Math.min(decimals, MAX_DIGITS - digits.length)))
      : '')
  }

  function toRaw(typed: string): string {
    if (!/\d/.test(typed))
      return ''
    const [int = '', fraction = ''] = (negative
      ? typed
      : typed.replace('-', '')).split('.')
    // Moving the point in the text, because dividing by 100 is not exact.
    const value = Number(`${int}.${fraction}0${isPercent
      ? 'e-2'
      : ''}`)
    return String(value === 0
      ? 0
      : value)
  }

  /** Our own text, where the separators are certain. */
  function typedIn(text: string): string {
    const chars = latin(text)
    let typed = ''
    for (const char of chars) {
      if (/\d/.test(char))
        typed += char
      else if (char === decimal && !typed.includes('.'))
        typed += '.'
      else if (MINUS.test(char) && !typed.includes('-'))
        typed = `-${typed}`
    }
    return typed
  }
  const weight = (char: string): number => /\d/.test(latin(char)) || char === decimal || MINUS.test(char)
    ? 1
    : 0

  function place(typed: string, count: number): Masked {
    const text = layout(typed)
    let caret = 0
    for (let left = count; caret < text.length && left > 0; caret++)
      left -= weight(text[caret]!)
    return {
      raw: toRaw(typedIn(text)),
      text,
      caret,
    }
  }
  function read(text: string): Masked {
    const typed = normalise(text)
    return place(typed, typed.length)
  }

  /** The separator there is was typed as the one for thousands. */
  let isDoubtful = false

  return {
    read,
    readRaw(raw) {
      const value = Number(raw)
      if (!raw.trim() || !Number.isFinite(value))
        return { raw: '', text: '', caret: 0 }
      const text = final.format(isPercent
        ? roundTo(value * 100, 12)
        : value).replace(/[\u200E\u200F\u061C]/g, '')
      return {
        raw: String(value),
        text,
        caret: text.length,
      }
    },
    edit(before, after, caret) {
      const end = caret ?? after.length
      const rest = after.slice(end)
      if (!before.endsWith(rest))
        return read(after)
      const until = before.length - rest.length
      let start = 0
      while (start < until && start < end && before[start] === after[start])
        start++
      const head = after.slice(0, start)
      const added = after.slice(start, end)
      let typed = typedIn(head)
      if (added.length > 1) {
        typed += normalise(added)
      }
      else if (SEPARATOR.test(added)) {
        // Phones have one of the two, and it need not be the one of this language.
        if (decimals > 0 && !typedIn(head + rest).includes('.')) {
          typed += '.'
          isDoubtful = added === group
        }
      }
      else if (MINUS.test(added)) {
        typed = negative && !typed.startsWith('-')
          ? `-${typed}`
          : typed
      }
      else {
        typed += latin(added).replace(/\D/g, '')
      }
      const count = typed.length
      let all = typed + typedIn(rest)
      // Pasted into the middle of a number that has these already.
      const point = all.indexOf('.')
      if (point >= 0)
        all = all.slice(0, point + 1) + all.slice(point + 1).replaceAll('.', '')
      if (all.lastIndexOf('-') > 0)
        all = `-${all.replaceAll('-', '')}`
      // `1,234` typed in full. There are no three digits after the point of a price.
      if (isDoubtful && !rest && added && point >= 0 && all.length - point - 1 === 3 && decimals < 3) {
        isDoubtful = false
        return place(all.replace('.', ''), count)
      }
      return place(all, count)
    },
    isNumeric: true,
  }
}
