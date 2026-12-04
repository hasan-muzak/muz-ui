import { describe, expect, it } from 'vitest'
import { createMasker } from '../src/runtime/utils/mask'

const CARD = '#### #### #### ####'
const PHONE = '(###) ### ## ##'

/** Press keys as a browser does. `|` is the cursor, `<` is Backspace, `>` is Delete. */
function type(mask: Parameters<typeof createMasker>[0], keys: string, from = '|') {
  const masker = createMasker(mask)
  let caret = from.indexOf('|')
  let text = from.replace('|', '')
  for (const key of keys) {
    const before = text
    if (key === '<') {
      if (caret > 0)
        text = text.slice(0, caret - 1) + text.slice(caret--)
    }
    else if (key === '>') {
      text = text.slice(0, caret) + text.slice(caret + 1)
    }
    else {
      text = text.slice(0, caret) + key + text.slice(caret++)
    }
    ;({ text, caret } = masker.edit(before, text, caret, key === '<' || key === '>'))
  }
  return `${text.slice(0, caret)}|${text.slice(caret)}`
}

describe('a mask', () => {
  it('puts its characters in while typing', () => {
    expect(type(CARD, '42424')).toBe('4242 4|')
    expect(type(CARD, '4242')).toBe('4242|')
    expect(type(PHONE, '5321112233')).toBe('(532) 111 22 33|')
    expect(type(PHONE, 'a5-3')).toBe('(53|')
  })

  it('stops when it is full', () => {
    expect(type('##/##', '12345')).toBe('12/34|')
  })

  it('puts what follows the last character in at the end', () => {
    expect(type('(##)', '1')).toBe('(1|')
    expect(type('(##)', '12')).toBe('(12)|')
    expect(type('(##)', '12<')).toBe('(12|)')
    expect(type('(##)', '12<<')).toBe('(1|')
  })

  it('deletes', () => {
    expect(type(CARD, '<', '4242 4|')).toBe('4242|')
    expect(type(PHONE, '<<', '(5|')).toBe('|')
    // Over a character of the pattern, then the one before it.
    expect(type(CARD, '<', '4242 |1234')).toBe('4242| 1234')
    expect(type(CARD, '<<', '4242 |1234')).toBe('424|1 234')
    expect(type(CARD, '>', '42|42 1234')).toBe('42|21 234')
  })

  it('keeps the cursor when typing in the middle', () => {
    expect(type(CARD, '9', '42|42 1234')).toBe('429|4 2123 4')
    expect(type(CARD, '9', '424|2 1234')).toBe('4249 |2123 4')
  })

  it('replaces a selection', () => {
    expect(createMasker(CARD).edit('4242 4242', '425', 3, false)).toEqual({ raw: '425', text: '425', caret: 3 })
    expect(createMasker(CARD).edit('4242 4242', '9', 1, false).text).toBe('9')
  })

  it('takes a pasted or given text with or without the pattern', () => {
    const { read } = createMasker(PHONE)
    for (const text of ['5321112233', '(532) 111 22 33', '532-111-22-33'])
      expect(read(text)).toMatchObject({ raw: '5321112233', text: '(532) 111 22 33' })
  })

  it('knows the digits of the pattern from those that are filled in', () => {
    const mask = '+90 ### ### ## ##'
    const { read, readRaw } = createMasker(mask)
    for (const text of ['+90 532 111 22 33', '905321112233', '5321112233'])
      expect(read(text).raw).toBe('5321112233')
    expect(readRaw('9053211122').text).toBe('+90 905 321 11 22')
    expect(type(mask, '9')).toBe('+90 9|')
    expect(type(mask, '90')).toBe('+90 90|')
    // Deleting in the pattern takes nothing with it.
    expect(type(mask, '<', '+90| 532')).toBe('|+90 532')
  })

  it('knows letters of every alphabet', () => {
    expect(type('@@-##', 'çş12')).toBe('çş-12|')
    expect(type('**', 'ğ1')).toBe('ğ1|')
  })

  it('can have its own signs as ordinary characters', () => {
    expect(type('!####', '123')).toBe('#123|')
    expect(type('##!!', '12')).toBe('12!|')
  })

  it('uses the shortest pattern that fits', () => {
    const masks = ['##.###', '###-###-###']
    expect(type(masks, '12345')).toBe('12.345|')
    expect(type(masks, '123456')).toBe('123-456|')
    expect(type(masks, '123456<')).toBe('12.345|')
  })

  it('can follow what was filled in', () => {
    const card = (digits: string) => /^3[47]/.test(digits)
      ? '#### ###### #####'
      : CARD
    expect(type(card, '378282246310005')).toBe('3782 822463 10005|')
    expect(type(card, '4242424242424242')).toBe('4242 4242 4242 4242|')
  })

  it('knows when a number pad is enough', () => {
    expect(createMasker(CARD).isNumeric).toBe(true)
    expect(createMasker('@@ ##').isNumeric).toBe(false)
  })
})
