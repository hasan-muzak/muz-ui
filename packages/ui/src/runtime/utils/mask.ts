/**
 * A pattern for text: `#` is a digit, `@` a letter, `*` either, and the rest is put in
 * by itself. `!` before one of them makes it an ordinary character. With more than
 * one pattern, the shortest that the text fits in is used. A function chooses by
 * what was filled in, without the characters of the pattern.
 */
export type TextMask = string | string[] | ((text: string) => string)

interface Slot {
  /** What may be filled in. Without it, `char` is put in. */
  accepts?: RegExp
  char: string
}

const TOKENS: Record<string, RegExp> = {
  '#': /\d/,
  '@': /\p{L}/u,
  '*': /[\p{L}\d]/u,
}

function parse(pattern: string): Slot[] {
  const slots: Slot[] = []
  const chars = [...pattern]
  for (let i = 0; i < chars.length; i++) {
    const char = chars[i]!
    if (char === '!' && chars[i + 1] !== undefined)
      slots.push({ char: chars[++i]! })
    else
      slots.push({ char, accepts: TOKENS[char] })
  }
  return slots
}
const capacity = (slots: Slot[]): number => slots.filter(slot => slot.accepts).length

export interface Masked {
  /** Only what was filled in. */
  raw: string
  /** With the characters of the pattern. */
  text: string
  /** Where the cursor belongs. */
  caret: number
}

export interface Masker {
  /** From a whole text, with or without the characters of the pattern. */
  read: (text: string) => Masked
  /** From text without them. Digits in the pattern are then never mistaken for what was filled in. */
  readRaw: (raw: string) => Masked
  /** After a change: `before` is what it was, `after` what the browser made of it. */
  edit: (before: string, after: string, caret: number | null, deleting: boolean) => Masked
  /** Only digits can be filled in. */
  isNumeric: boolean
}

export function createMasker(mask: TextMask): Masker {
  const patterns = typeof mask === 'function'
    ? []
    : [mask].flat().map(parse).sort((a, b) => capacity(a) - capacity(b))
  function slotsFor(raw: string): Slot[] {
    return typeof mask === 'function'
      ? parse(mask(raw))
      : patterns.find(slots => capacity(slots) >= raw.length) ?? patterns.at(-1) ?? []
  }

  /** Add the characters that fit, one after the other. */
  function fill(raw: string, added: string): string {
    for (const char of added) {
      const next = raw + char
      if (slotsFor(next).filter(slot => slot.accepts)[raw.length]?.accepts!.test(char))
        raw = next
    }
    return raw
  }

  function format(raw: string): { text: string, at: number[] } {
    const slots = slotsFor(raw)
    /** Where each character of `raw` is. */
    const at: number[] = []
    let text = ''
    for (const slot of slots) {
      // What comes after the last character waits for the next one, or it could not be deleted.
      if (at.length === raw.length && (raw === '' || at.length < capacity(slots)))
        break
      if (slot.accepts) {
        at.push(text.length)
        text += raw[at.length - 1]
      }
      else {
        text += slot.char
      }
    }
    return { text, at }
  }

  /** Take away the start of the pattern, as in `+90`, when a whole number is pasted or given. */
  function withoutStart(text: string): string {
    const slots = slotsFor('')
    const first = slots.findIndex(slot => slot.accepts)
    const start = slots.slice(0, first).map(slot => slot.char).join('').trim()
    const trimmed = text.trimStart()
    if (start && trimmed.startsWith(start))
      return trimmed.slice(start.length)
    // `90 552 …` has more digits than fit, unless the first two are the pattern's.
    const bare = start.replace(/[^\p{L}\d]/gu, '')
    const given = text.replace(/[^\p{L}\d]/gu, '')
    return bare && given.startsWith(bare) && fill('', given).length < given.length
      ? given.slice(bare.length)
      : text
  }

  function masked(raw: string, count = raw.length, deleting = false): Masked {
    const { text, at } = format(raw)
    // After the last character that is before the cursor. Typing also goes past what the pattern puts in.
    const caret = deleting
      ? count === 0
        ? 0
        : at[count - 1]! + 1
      : at[count] ?? text.length
    return { raw, text, caret }
  }

  return {
    read: text => masked(fill('', withoutStart(text))),
    readRaw: raw => masked(fill('', raw)),
    edit(before, after, caret, deleting) {
      const end = caret ?? after.length
      const rest = after.slice(end)
      // The browser filled it in, or it was changed in another way than by typing.
      if (!before || !before.endsWith(rest))
        return this.read(after)
      const until = before.length - rest.length
      let start = 0
      while (start < until && start < end && before[start] === after[start])
        start++
      const old = this.read(before).raw
      const { at } = format(old)
      const head = old.slice(0, at.filter(index => index < start).length)
      const tail = old.slice(at.filter(index => index < until).length)
      const added = after.slice(start, end)
      const filled = fill(head, head
        ? added
        : withoutStart(added))
      return masked(fill(filled, tail), filled.length, deleting)
    },
    isNumeric: slotsFor('').every(slot => !slot.accepts || slot.accepts === TOKENS['#']),
  }
}
