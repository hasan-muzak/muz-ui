import type { JsonEditorError, JsonEditorIndent } from './json-editor'

/** What the text holds: the value when it parses, else where it does not. Empty text is neither. */
export type JsonParse
  = | { ok: true, value: unknown }
    | { ok: false, error: JsonEditorError }
    | { ok: null }

/** Line and column, from 1, of an offset in `text`. */
export function placeOf(text: string, offset: number): { line: number, column: number } {
  const before = text.slice(0, Math.max(0, Math.min(offset, text.length)))
  const lines = before.split('\n')
  return { line: lines.length, column: lines.at(-1)!.length + 1 }
}

/** The offset of a line and column, from 1, in `text`. */
function offsetOf(text: string, line: number, column: number): number {
  const lines = text.split('\n')
  let offset = 0
  for (let index = 0; index < line - 1 && index < lines.length; index++)
    offset += lines[index]!.length + 1
  return Math.min(text.length, offset + column - 1)
}

/**
 * Where `JSON.parse` stopped. Engines say it differently: V8 "at position 12" (and since
 * 2023 "(line 2 column 3)"), Firefox "at line 2 column 3", Safari nothing at all, which
 * leaves the end of the text.
 */
function offsetFrom(message: string, text: string): number | undefined {
  const position = /at position (\d+)/.exec(message)
  if (position)
    return Math.min(text.length, Number(position[1]))
  const place = /line (\d+) column (\d+)/.exec(message)
  if (place)
    return offsetOf(text, Number(place[1]), Number(place[2]))
  return undefined
}

/** The message alone: the engine's place and its "JSON.parse:" prefix taken off, the first letter capital. */
function messageFrom(message: string): string {
  const plain = message
    .replace(/^JSON\.parse:\s*/, '')
    .replace(/,\s*".*" is not valid JSON$/s, '')
    .replace(/\s*\(line \d+ column \d+\)/, '')
    .replace(/\s+(?:in JSON\s+)?at position \d.*$/, '')
    .replace(/\s+at line \d+ column \d+ of the JSON data$/, '')
    .replace(/token '\n'/, 'line break')
    .trim()
  return plain.charAt(0).toUpperCase() + plain.slice(1)
}

/**
 * Parse the text of the editor. `locate` finds the place when the engine does not say it
 * (Safari, and V8 for some tokens): the editor asks its syntax tree.
 */
export function parseJson(text: string, locate?: () => number | undefined): JsonParse {
  if (!text.trim())
    return { ok: null }
  try {
    return {
      ok: true,
      value: JSON.parse(text),
    }
  }
  catch (error) {
    const raw = error instanceof Error
      ? error.message
      : String(error)
    const offset = offsetFrom(raw, text) ?? locate?.() ?? text.length
    return {
      ok: false,
      error: {
        message: messageFrom(raw) || 'Not valid JSON',
        offset,
        ...placeOf(text, offset),
      },
    }
  }
}

/** The text, formatted with `indent`, or minified with `0`. Undefined when it does not parse. */
export function formatJson(text: string, indent: JsonEditorIndent | 0): string | undefined {
  const parsed = parseJson(text)
  if (parsed.ok !== true)
    return undefined
  return JSON.stringify(parsed.value, null, indent === 0
    ? undefined
    : indent)
}
