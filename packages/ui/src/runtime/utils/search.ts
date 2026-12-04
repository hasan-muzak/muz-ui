/** Accents, and the vowel marks of Hebrew and Arabic. Not those of Indic scripts, which are letters. */
const MARKS = /[\u0300-\u036F\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u064B-\u065F\u0670]/g
/** Letters that Unicode does not take apart. */
const LETTERS: Record<string, string> = {
  ı: 'i',
  ø: 'o',
  ł: 'l',
  đ: 'd',
  ð: 'd',
  þ: 'th',
  ß: 'ss',
  æ: 'ae',
  œ: 'oe',
}
// eslint-disable-next-line no-control-regex
const ASCII = /^[\x00-\x7F]*$/

function foldChar(char: string): string {
  const plain = char.normalize('NFKD').replace(MARKS, '').toLowerCase()
  return LETTERS[plain] ?? plain
}
/** Text for comparing: `İSTANBUL`, `ıstanbul` and `istanbul` are the same. */
export function fold(text: string): string {
  return ASCII.test(text)
    ? text.toLowerCase()
    : Array.from(text, foldChar).join('')
}
function wordsOf(query: string): string[] {
  return fold(query).split(/\s+/).filter(Boolean)
}
function startsWord(text: string, at: number): boolean {
  return at === 0 || !/[\p{L}\p{N}]/u.test(text[at - 1]!)
}
/** Where a word is. The start of another word is better than the middle of one. */
function find(text: string, word: string): number {
  const first = text.indexOf(word)
  for (let at = first; at >= 0; at = text.indexOf(word, at + 1)) {
    if (startsWord(text, at))
      return at
  }
  return first
}

export interface SearchText {
  label: string
  /** What else can be found. */
  rest: string
}
/**
 * How well something fits what was typed: 0 is best, `undefined` not at all. Every word
 * has to be there, in any order.
 */
export function createRank(query: string): (text: SearchText) => number | undefined {
  const words = wordsOf(query)
  const phrase = words.join(' ')
  return ({ label, rest }) => {
    if (label === phrase)
      return 0
    if (label.startsWith(phrase))
      return 1
    let rank = 2
    for (const word of words) {
      const at = find(label, word)
      if (at < 0 && !rest.includes(word))
        return undefined
      rank = Math.max(rank, at < 0
        ? 4
        : startsWord(label, at)
          ? 2
          : 3)
    }
    return rank
  }
}

export interface TextPart {
  text: string
  isMatch: boolean
}
/** Text, cut where what was typed starts and ends. */
export function matchParts(text: string, query: string): TextPart[] {
  const words = wordsOf(query)
  if (!words.length || !text) {
    return [
      { text, isMatch: false },
    ]
  }

  // Folded text can be longer or shorter, so each character of it knows where it came from.
  let folded = ''
  const from: number[] = []
  const to: number[] = []
  let index = 0
  for (const char of text) {
    const plain = foldChar(char)
    for (let i = 0; i < plain.length; i++) {
      from.push(index)
      to.push(index + char.length)
    }
    folded += plain
    index += char.length
  }

  const phrase = words.join(' ')
  const ranges = (folded.includes(phrase)
    ? [phrase]
    : words).flatMap((word) => {
    const at = find(folded, word)
    return at < 0
      ? []
      : [
          { start: from[at]!, end: to[at + word.length - 1]! },
        ]
  }).sort((a, b) => a.start - b.start)

  const parts: TextPart[] = []
  let done = 0
  for (const { start, end } of ranges) {
    if (end <= done)
      continue
    if (start > done) {
      parts.push({
        text: text.slice(done, start),
        isMatch: false,
      })
    }
    parts.push({
      text: text.slice(Math.max(start, done), end),
      isMatch: true,
    })
    done = end
  }
  if (done < text.length) {
    parts.push({
      text: text.slice(done),
      isMatch: false,
    })
  }
  return parts
}
