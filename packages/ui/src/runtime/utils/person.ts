import type { AccentFamily } from '../color/roles'

/**
 * `Ada Lovelace` → `A` and `L`: the first letter of the first word and of the last.
 * Letters with their accents, so that nobody's is cut in two.
 */
export function initialsOf(name: string, locale: string): string[] {
  const letters = name
    .normalize('NFC')
    .split(/\s+/)
    .flatMap(word => word.match(/[\p{L}\p{N}]\p{M}*/u)?.[0] ?? [])
    // Turkish `i` becomes `İ`.
    .map(letter => letter.toLocaleUpperCase(locale))
  return letters.length > 1
    ? [
        letters[0]!,
        letters.at(-1)!,
      ]
    : letters
}

/** Not `error`, which would say something about someone, nor `secondary`, which is almost grey. */
const COLORS: AccentFamily[] = [
  'primary',
  'tertiary',
  'info',
  'success',
  'warning',
]

/** The same colour for the same name, on the server and everywhere else. */
export function colorOf(name: string): AccentFamily {
  let hash = 0
  for (const char of name.normalize('NFC').trim().toLowerCase())
    hash = (Math.imul(hash, 31) + char.codePointAt(0)!) >>> 0
  // The low bits of names that differ in one letter are alike.
  // `^` can make it negative.
  return COLORS[((hash ^ (hash >>> 15)) >>> 0) % COLORS.length]!
}
