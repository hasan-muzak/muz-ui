import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, ref } from 'vue'
import { MNumberField, MProvider } from '../src/runtime'
import { createNumberText, decimalsOf, numberAffixes, stepFrom } from '../src/runtime/utils/number'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

function text(locale: string, options: object = {}) {
  return createNumberText({
    locale,
    decimals: 2,
    negative: true,
    ...options,
  })
}

/** Press keys as a browser does. `|` is the cursor, `<` is Backspace. */
function type(masker: ReturnType<typeof text>, keys: string, from = '|') {
  let caret = from.indexOf('|')
  let value = from.replace('|', '')
  for (const key of keys) {
    const before = value
    if (key === '<') {
      if (caret > 0)
        value = value.slice(0, caret - 1) + value.slice(caret--)
    }
    else {
      value = value.slice(0, caret) + key + value.slice(caret++)
    }
    ;({ text: value, caret } = masker.edit(before, value, caret, key === '<'))
  }
  return `${value.slice(0, caret)}|${value.slice(caret)}`
}

describe('the text of a number', () => {
  it('gets its separators while typing', () => {
    expect(type(text('en'), '1234567')).toBe('1,234,567|')
    expect(type(text('tr'), '1234567')).toBe('1.234.567|')
    expect(type(text('hi'), '1234567')).toBe('12,34,567|')
    expect(type(text('es'), '1234')).toBe('1.234|')
    expect(type(text('en', {
      format: { useGrouping: false },
    }), '1234')).toBe('1234|')
  })

  it('takes a point and a comma for the decimal separator', () => {
    for (const keys of ['1234.5', '1234,5']) {
      expect(type(text('en'), keys)).toBe('1,234.5|')
      expect(type(text('tr'), keys)).toBe('1.234,5|')
    }
    expect(type(text('en'), '1.2.3')).toBe('1.23|')
    expect(type(text('en'), '1.239')).toBe('1.23|')
    expect(type(text('en', { decimals: 0 }), '1.2')).toBe('12|')
  })

  it('understands a separator that was typed for the thousands', () => {
    expect(type(text('en'), '1,234')).toBe('1,234|')
    expect(type(text('tr'), '1.234')).toBe('1.234|')
    expect(type(text('en'), '1,2345')).toBe('12,345|')
    // Three digits after the point are possible here.
    expect(type(text('en', { decimals: 3 }), '1,234')).toBe('1.234|')
  })

  it('keeps what is on its way', () => {
    expect(type(text('en'), '1.')).toBe('1.|')
    expect(type(text('en'), '1.50')).toBe('1.50|')
    expect(type(text('en'), '-')).toBe('-|')
    expect(type(text('en'), '.5')).toBe('.5|')
    expect(text('en').read('.5').raw).toBe('0.5')
    expect(text('en').read('-').raw).toBe('')
    // The first digit is being replaced.
    expect(type(text('en'), '<', '1|,000')).toBe('|000')
    expect(type(text('en'), '<2', '1|,000')).toBe('2|,000')
  })

  it('keeps the cursor', () => {
    expect(type(text('en'), '9', '1,2|34')).toBe('12,9|34')
    expect(type(text('en'), '<', '1,|234')).toBe('1|,234')
    expect(type(text('en'), '<<', '1,|234')).toBe('|234')
  })

  it('has a minus only where there can be one', () => {
    expect(type(text('en'), '-5')).toBe('-5|')
    expect(type(text('en', { negative: false }), '-5')).toBe('5|')
    expect(text('en', { negative: false }).read('-5').raw).toBe('5')
  })

  it('reads numbers from elsewhere', () => {
    for (const locale of ['en', 'tr']) {
      const { read } = text(locale)
      for (const pasted of [
        '1,234.56',
        '1.234,56',
        '₺1.234,56',
        '$ 1,234.56',
        '1 234,56 €',
        '1\'234.56',
        '1234.56',
      ])
        expect(read(pasted).raw, pasted).toBe('1234.56')
      expect(read('1,234,567').raw).toBe('1234567')
      expect(read('12.5').raw).toBe('12.5')
      expect(read('-1.5').raw).toBe('-1.5')
      expect(read('nothing').raw).toBe('')
    }
    expect(text('en').read('1,234').raw).toBe('1234')
    expect(text('en', { decimals: 3 }).read('1.234').raw).toBe('1.234')
    expect(text('tr').read('1.234').raw).toBe('1234')
  })

  it('knows other digits', () => {
    expect(text('en').read('٣٫٥').raw).toBe('3.5')
    expect(type(text('ar-EG'), '1234')).toBe('١٬٢٣٤|')
    expect(text('ar-EG').read('١٬٢٣٤').raw).toBe('1234')
  })

  it('writes what comes from the model', () => {
    const tr = (format?: Intl.NumberFormatOptions, decimals = 2) => (raw: string) => text('tr', { format, decimals }).readRaw(raw).text
    expect(tr()('1234.5')).toBe('1.234,5')
    expect(tr({ style: 'currency', currency: 'TRY' })('1234.5')).toBe('1.234,50')
    expect(tr({ minimumFractionDigits: 2 })('3')).toBe('3,00')
    expect(tr({ style: 'percent' }, 0)('0.07')).toBe('7')
    expect(tr()('')).toBe('')
    expect(tr()('-1')).toBe('-1')
  })

  it('is exact with percentages', () => {
    const percent = text('en', {
      format: { style: 'percent' },
      decimals: 1,
    })
    for (const [shown, raw] of [
      ['7', '0.07'],
      ['0.1', '0.001'],
      ['29', '0.29'],
      ['57.3', '0.573'],
      ['100', '1'],
    ] as const) {
      expect(percent.read(shown).raw).toBe(raw)
      expect(percent.readRaw(raw).text).toBe(shown)
    }
  })

  it('puts the currency or unit beside it', () => {
    expect(numberAffixes('tr', { style: 'currency', currency: 'TRY' }, 5)).toEqual({ prefix: '₺', suffix: '' })
    expect(numberAffixes('de', { style: 'currency', currency: 'EUR' }, 5)).toEqual({ prefix: '', suffix: '€' })
    expect(numberAffixes('en', { style: 'percent' }, 0.5)).toEqual({ prefix: '', suffix: '%' })
    expect(numberAffixes('en', { style: 'unit', unit: 'day', unitDisplay: 'long' }, 1).suffix).toBe('day')
    expect(numberAffixes('en', { style: 'unit', unit: 'day', unitDisplay: 'long' }, 2).suffix).toBe('days')
    expect(numberAffixes('en', undefined, null)).toEqual({ prefix: '', suffix: '' })
  })
})

describe('a step', () => {
  it('is exact, and goes to the next multiple', () => {
    expect(stepFrom(0.1, 1, { step: 0.2 })).toBe(0.2)
    expect(stepFrom(0.2, 1, { step: 0.1 })).toBe(0.3)
    expect(stepFrom(7, 1, { step: 5 })).toBe(10)
    expect(stepFrom(7, -1, { step: 5 })).toBe(5)
    expect(stepFrom(3, 1, { step: 5, min: 3 })).toBe(8)
    expect(stepFrom(1.5, 1, { step: 1 })).toBe(2)
    expect(stepFrom(5, 10, { step: 1 })).toBe(15)
  })
  it('stays in between, and starts somewhere', () => {
    expect(stepFrom(9, 10, { step: 1, max: 12 })).toBe(12)
    expect(stepFrom(null, 1, { step: 1 })).toBe(1)
    expect(stepFrom(null, -1, { step: 1 })).toBe(-1)
    expect(stepFrom(null, -1, { step: 1, min: 5 })).toBe(5)
  })
  it('knows how many decimals a number has', () => {
    expect([1, 0.25, 1e-7, 1.5e21].map(decimalsOf)).toEqual([0, 2, 7, 0])
  })
})

function bound(props: Record<string, any> = {}, initial: number | null = null, muz = {}) {
  const model = ref<number | null>(initial)
  const changes: (number | null)[] = []
  const wrapper = mount({
    render: () => h('form', [
      h(MNumberField, {
        ...props,
        'modelValue': model.value,
        'onUpdate:modelValue': (value: number | null | undefined) => {
          changes.push(value ?? null)
          model.value = value ?? null
        },
      }),
    ]),
  }, withMuz(muz))
  const input = wrapper.find<HTMLInputElement>('input[role=spinbutton]')
  return {
    model,
    changes,
    wrapper,
    input,
    async write(value: string) {
      input.element.focus()
      input.element.value = value
      await input.trigger('input')
      await settle()
    },
    async leave() {
      await input.trigger('change')
      input.element.blur()
      await settle()
    },
    async press(key: string, options = {}) {
      await input.trigger('keydown', { key, ...options })
      await settle()
    },
  }
}

describe('mNumberField', () => {
  it('is a number while typing and looks right afterwards', async () => {
    const { model, input, write, leave } = bound({ decimals: 2 })
    expect(input.element.value).toBe('')
    await write('1234.50')
    expect(model.value).toBe(1234.5)
    expect(input.element.value).toBe('1,234.50')
    await leave()
    expect(input.element.value).toBe('1,234.5')
    await write('')
    expect(model.value).toBe(null)
    model.value = 7
    await settle()
    expect(input.element.value).toBe('7')
  })

  it('becomes the nearest number when it is left', async () => {
    const { model, input, write, leave } = bound({ min: 10, max: 100 })
    await write('500')
    expect(model.value).toBe(500)
    await leave()
    expect(model.value).toBe(100)
    expect(input.element.value).toBe('100')
    await write('1')
    await leave()
    expect(model.value).toBe(10)
  })

  it('can stay outside', async () => {
    const { model, write, leave } = bound({ max: 100, clamp: false })
    await write('500')
    await leave()
    expect(model.value).toBe(500)
  })

  it('does not touch a number that nobody changed', async () => {
    const { changes, input, leave } = bound({ max: 10, decimals: 1 }, 12.345)
    input.element.focus()
    await leave()
    expect(changes).toEqual([])
  })

  it('changes once when lazy', async () => {
    const { changes, write, leave, press } = bound({
      max: 100,
      modelModifiers: { lazy: true },
    })
    await write('500')
    expect(changes).toEqual([])
    await leave()
    expect(changes).toEqual([100])
    await write('7')
    await press('Enter')
    expect(changes).toEqual([100, 7])
  })

  it('steps with the keys', async () => {
    const { model, press } = bound({ max: 25 }, 1)
    await press('ArrowUp')
    expect(model.value).toBe(2)
    await press('ArrowUp', { shiftKey: true })
    expect(model.value).toBe(12)
    await press('PageUp')
    await press('PageUp')
    expect(model.value).toBe(25)
    await press('ArrowDown')
    expect(model.value).toBe(24)
  })

  it('steps with the buttons, up to the limit', async () => {
    const { model, wrapper } = bound({ min: 0, max: 2 }, 1)
    const [up, down] = wrapper.findAll('button')
    expect(up!.attributes()).toMatchObject({ 'aria-label': 'Increase', 'tabindex': '-1', 'type': 'button' })
    await up!.trigger('click')
    expect(model.value).toBe(2)
    expect(up!.element.disabled).toBe(true)
    await down!.trigger('click')
    await down!.trigger('click')
    expect(model.value).toBe(0)
    expect(down!.element.disabled).toBe(true)
  })

  it('goes on while a button is held', async () => {
    vi.useFakeTimers()
    const { model, wrapper } = bound({ max: 6 }, 0)
    const up = wrapper.find('button')
    await up.trigger('pointerdown', { button: 0, pointerType: 'mouse' })
    expect(model.value).toBe(1)
    await vi.advanceTimersByTimeAsync(399)
    expect(model.value).toBe(1)
    await vi.advanceTimersByTimeAsync(130)
    expect(model.value).toBe(3)
    window.dispatchEvent(new Event('pointerup'))
    await up.trigger('click')
    await vi.advanceTimersByTimeAsync(1000)
    expect(model.value).toBe(3)
    vi.useRealTimers()
  })

  it('cannot be changed when read-only or disabled', async () => {
    for (const state of ['readonly', 'disabled']) {
      const { model, wrapper, press } = bound({ [state]: true }, 1)
      await press('ArrowUp')
      expect(model.value).toBe(1)
      expect(wrapper.findAll('button').every(button => button.element.disabled)).toBe(true)
    }
  })

  it('gives the form the number and not the text', async () => {
    const { wrapper, write, input } = bound({
      name: 'price',
      format: { style: 'currency', currency: 'TRY' },
    }, null, { locale: 'tr' })
    await write('1234,5')
    expect(new FormData(wrapper.element as HTMLFormElement).getAll('price')).toEqual(['1234.5'])
    expect(input.attributes()).toMatchObject({ 'aria-valuenow': '1234.5', 'aria-valuetext': '₺ 1.234,50', 'inputmode': 'decimal' })
    expect(wrapper.text()).toContain('₺')
  })

  it('follows the language of the provider', async () => {
    const locale = ref('en')
    const wrapper = mount({
      render: () => h(MProvider, { locale: locale.value }, () => h(MNumberField, { modelValue: 1234.5, decimals: 1 })),
    }, withMuz())
    const input = wrapper.find('input')
    expect(input.element.value).toBe('1,234.5')
    locale.value = 'tr'
    await settle()
    expect(input.element.value).toBe('1.234,5')
  })

  it('follows a form reset', async () => {
    const { model, wrapper, write } = bound({}, 3)
    await write('5')
    ;(wrapper.element as HTMLFormElement).reset()
    await new Promise(resolve => setTimeout(resolve))
    await settle()
    expect(model.value).toBe(3)
  })

  it('has as many decimals as it needs', async () => {
    for (const [props, shown] of [
      [{}, '1'],
      [
        { step: 0.25 },
        '1.23',
      ],
      [
        {
          format: { style: 'currency', currency: 'USD' },
        },
        '1.23',
      ],
      [
        {
          format: { style: 'currency', currency: 'JPY' },
        },
        '1',
      ],
      [
        {
          format: { style: 'percent' },
        },
        '123',
      ],
      [
        {
          step: 0.001,
          format: { style: 'percent' },
        },
        '123.4',
      ],
    ] as const) {
      expect(bound(props, 1.234).input.element.value).toBe(shown)
    }
  })
})
