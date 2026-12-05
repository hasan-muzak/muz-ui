import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { formatDate, formatTime, MDateField, MDateRangeField, MTimeField, MTimeRangeField } from '../src/runtime'
import { durationText } from '../src/runtime/utils/date'
import { createDateFormat, readText, toMoment, toWall } from '../src/runtime/utils/date-format'
import { button, settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const DAY = ['year', 'month', 'day'] as const

describe('date formats', () => {
  const pattern = (locale: string, units: any = DAY, rest = {}) => createDateFormat({ locale, units, ...rest }).pattern

  it('has the order and the letters of the language', () => {
    expect(['en', 'en-GB', 'tr', 'de', 'fr', 'sv'].map(locale => pattern(locale))).toEqual([
      'MM/DD/YYYY',
      'DD/MM/YYYY',
      'GG.AA.YYYY',
      'TT.MM.JJJJ',
      'JJ/MM/AAAA',
      'ÅÅÅÅ-MM-DD',
    ])
    expect([
      pattern('en', ['hour', 'minute']),
      pattern('tr', ['hour', 'minute']),
    ]).toEqual(['--:-- --', '--:--'])
    expect(pattern('en', ['year', 'month'])).toBe('MM/YYYY')
  })

  it('can be told', () => {
    expect(pattern('en', DAY, { format: 'DD.MM.YYYY HH:mm' })).toBe('DD.MM.YYYY --:--')
    expect(createDateFormat({
      locale: 'de',
      units: ['hour', 'minute'],
      format: 'hh:mm A',
    }).hour12).toBe(true)
  })

  it('reads what is pasted', () => {
    const read = (text: string, locale = 'en', units: any = DAY) => readText(text, createDateFormat({ locale, units }))
    const day = { year: 2026, month: 12, day: 5 }
    expect([
      read('2026-12-05'),
      read('12/5/2026'),
      read('12.05.26'),
      read('12052026'),
      read('5.12.2026', 'de'),
      read('2026/12/5', 'de'),
    ]).toEqual([day, day, day, day, day, day])
    expect([
      read('soon'),
      read('13/13/2026'),
      read('12/2026'),
      read(''),
    ]).toEqual([
      undefined,
      undefined,
      undefined,
      undefined,
    ])
    const time = ['hour', 'minute']
    expect([
      read('2:30 pm', 'en', time),
      read('14:30', 'en', time),
    ]).toEqual([
      { hour: 14, minute: 30, dayPeriod: 1 },
      {
        hour: 14,
        minute: 30,
        second: 0,
        dayPeriod: 1,
      },
    ])
    expect(read('2:30', 'en', time)?.dayPeriod).toBeUndefined()
  })

  it('knows time zones, with summer time', () => {
    expect(toWall('2026-07-01T12:00:00Z', 'Europe/Berlin')).toBe('2026-07-01T14:00:00')
    expect(toMoment('2026-12-01T13:00', 'Europe/Berlin')).toBe('2026-12-01T12:00:00.000Z')
    expect(toWall('2026-07-01T12:00', 'Europe/Berlin')).toBe('2026-07-01T12:00')
  })

  it('writes for people', () => {
    expect(formatTime('14:30', 'en')).toBe('2:30 PM')
    expect(formatDate('2026-12-05T14:30', 'en', { dateStyle: 'medium', timeStyle: 'short' })).toBe('Dec 5, 2026, 2:30 PM')
    expect([
      durationText('09:00', '17:30', 'en'),
      durationText('22:00', '06:00', 'en'),
      durationText('09:00', '09:15', 'en'),
    ]).toEqual(['8h 30m', '8h', '15m'])
  })
})

function field(component: any, props: any = {}, options: any = {}) {
  const wrapper = mount(component, {
    ...withMuz(),
    ...options,
    props: {
      'label': 'Date',
      ...props,
      'onUpdate:modelValue': (modelValue: any) => wrapper.setProps({ modelValue }),
    },
  })
  const input = (index = 0) => wrapper.findAll<HTMLInputElement>('input[type="text"]')[index]!.element
  const active = () => document.activeElement as HTMLInputElement
  return {
    wrapper,
    input,
    active,
    value: () => (wrapper.props() as any).modelValue,
    selected: () => active().value.slice(active().selectionStart!, active().selectionEnd!),
    enter: async (index = 0) => {
      input(index).focus()
      await settle()
    },
    leave: async () => {
      active().blur()
      await settle()
    },
    type: async (text: string) => {
      for (const data of text) {
        active().dispatchEvent(new InputEvent('beforeinput', {
          inputType: 'insertText',
          data,
          bubbles: true,
          cancelable: true,
        }))
        await settle()
      }
    },
    key: async (key: string, options = {}) => {
      active().dispatchEvent(new KeyboardEvent('keydown', {
        key,
        bubbles: true,
        cancelable: true,
        ...options,
      }))
      await settle()
    },
  }
}

describe('mDateField', () => {
  it('shows nothing, then its parts, then the date', async () => {
    const { input, enter, selected, type, value, leave } = field(MDateField, { modelValue: null })
    expect([input().value, input().placeholder]).toEqual(['', 'MM/DD/YYYY'])
    await enter()
    expect([
      input().value,
      selected(),
    ]).toEqual(['MM/DD/YYYY', 'MM'])
    await type('12')
    expect([
      input().value,
      selected(),
      value(),
    ]).toEqual(['12/DD/YYYY', 'DD', null])
    await type('52026')
    expect([
      input().value,
      value(),
    ]).toEqual(['12/05/2026', '2026-12-05'])
    await leave()
    expect(input().value).toBe('12/05/2026')
  })

  it('takes separators and a short year', async () => {
    const { enter, type, value, leave } = field(MDateField, { modelValue: null })
    await enter()
    await type('1/5/87')
    expect(value()).toBeNull()
    await leave()
    expect(value()).toBe('1987-01-05')
  })

  it('knows its keys', async () => {
    const { enter, key, value, selected } = field(MDateField, { modelValue: '2026-12-31' })
    await enter()
    await key('ArrowUp')
    expect(value()).toBe('2026-01-31')
    await key('End')
    await key('PageDown')
    expect([
      value(),
      selected(),
    ]).toEqual(['2021-01-31', '2021'])
    await key('ArrowLeft')
    await key('Backspace')
    expect([
      value(),
      selected(),
    ]).toEqual([null, 'DD'])
    await key('Backspace')
    expect(selected()).toBe('01')
    await key('a', { ctrlKey: true })
    expect(selected()).toBe('01/DD/2021')
    await key('Delete')
    expect(selected()).toBe('MM')
  })

  it('says what is wrong once it is left', async () => {
    const { wrapper, enter, type, key, leave, input } = field(MDateField, {
      modelValue: null,
      min: '2026-12-05',
      messages: { min: 'Too early, {date}' },
    })
    await enter()
    await type('1231')
    expect(wrapper.text()).not.toContain('complete')
    await leave()
    expect([
      wrapper.text().includes('Enter a complete date'),
      input().checkValidity(),
    ]).toEqual([true, false])
    await enter()
    await type('11')
    await type('30')
    await type('2026')
    await leave()
    expect(wrapper.text()).toContain('Too early, Dec 5, 2026')
    await enter()
    await key('End')
    await type('2027')
    expect([
      input().checkValidity(),
      wrapper.find('[data-invalid]').exists(),
    ]).toEqual([true, false])
  })

  it('knows which days there are', async () => {
    const { enter, type, value, input } = field(MDateField, { modelValue: null })
    await enter()
    await type('02302026')
    expect([
      value(),
      input().validationMessage,
    ]).toEqual([null, 'This date does not exist'])
    await type('2028')
    expect(value()).toBeNull()
  })

  it('follows the model, and an app that says no', async () => {
    const { wrapper, input } = field(MDateField, { modelValue: '2026-12-05' })
    await wrapper.setProps({ modelValue: '2027-01-02' })
    expect(input().value).toBe('01/02/2027')
    const stubborn = mount(MDateField, {
      ...withMuz(),
      props: {
        'modelValue': '2026-12-05',
        'onUpdate:modelValue': () => {},
      },
    })
    const el = stubborn.find<HTMLInputElement>('input').element
    el.focus()
    await settle()
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }))
    await settle()
    expect(el.value).toBe('12/05/2026')
  })

  it('is part of a form', async () => {
    const wrapper = mount({
      render: () => h('form', [
        h(MDateField, { name: 'day', required: true, modelValue: '2026-12-05' }),
      ]),
    }, withMuz())
    const form = wrapper.element as unknown as HTMLFormElement
    expect([
      ...new FormData(form).entries(),
    ]).toEqual([
      ['day', '2026-12-05'],
    ])
  })

  it('opens a calendar and takes one day', async () => {
    const { value, input, wrapper } = field(MDateField, { modelValue: '2026-12-05' })
    button('Choose a date').click()
    await settle()
    expect((document.activeElement as HTMLElement).dataset.date).toBe('2026-12-05')
    document.querySelector<HTMLElement>('[data-date="2026-12-17"]')!.click()
    await settle()
    expect([
      value(),
      input().value,
      wrapper.emitted('select'),
    ]).toEqual([
      '2026-12-17',
      '12/17/2026',
      [
        ['2026-12-17'],
      ],
    ])
    expect(button('Choose a date').getAttribute('aria-expanded')).toBe('false')
  })

  it('waits for Apply, and has a time', async () => {
    const { value, input } = field(MDateField, {
      modelValue: null,
      time: true,
      hour12: false,
      today: '2026-12-05',
    })
    expect(input().placeholder).toBe('MM/DD/YYYY, --:--')
    button('Choose a date').click()
    await settle()
    document.querySelector<HTMLElement>('[data-date="2026-12-17"]')!.click()
    await settle()
    expect(button('Apply').disabled).toBe(true)
    ;[
      ...document.querySelectorAll<HTMLElement>('[role="option"]'),
    ].find(option => option.textContent!.trim() === '14')!.click()
    await settle()
    expect([
      value(),
      button('Apply').disabled,
    ]).toEqual([null, false])
    button('Apply').click()
    await settle()
    expect([
      value(),
      input().value,
    ]).toEqual(['2026-12-17T14:00', '12/17/2026, 14:00'])
  })

  it('shows a moment as it is somewhere', async () => {
    const { input, enter, key, value, wrapper } = field(MDateField, {
      modelValue: '2026-12-17T23:30:00Z',
      time: true,
      timeZone: 'Europe/Istanbul',
      locale: 'tr',
    })
    await settle()
    expect([
      input().value,
      wrapper.text().includes('GMT+3'),
    ]).toEqual(['18.12.2026 02:30', true])
    await enter()
    await key('ArrowUp')
    expect(value()).toBe('2026-12-18T23:30:00.000Z')
  })
})

describe('mDateRangeField', () => {
  it('goes on to the second end', async () => {
    const { enter, type, value, active, input } = field(MDateRangeField, { modelValue: null, openOnPress: false })
    await enter()
    expect([input(0).value, input(1).value]).toEqual(['MM/DD/YYYY', 'MM/DD/YYYY'])
    await type('12052026')
    expect([
      active() === input(1),
      value(),
    ]).toEqual([true, null])
    await type('12092026')
    expect(value()).toEqual(['2026-12-05', '2026-12-09'])
  })

  it('has rules for both ends', async () => {
    const { wrapper, input, value, enter, key } = field(MDateRangeField, {
      modelValue: ['2026-12-05', '2026-12-09'],
      minDays: 3,
      disabledDates: ['2026-12-12'],
    })
    const problem = async (modelValue: any) => {
      await wrapper.setProps({ modelValue })
      await settle()
      return input(1).validationMessage
    }
    expect([await problem(['2026-12-05', '2026-12-06']), await problem(['2026-12-10', '2026-12-14']), await problem(['2026-12-05', '2026-12-07'])]).toEqual(['At least 3 days', 'This is not available', ''])
    await enter(1)
    await key('ArrowRight')
    await key('ArrowDown')
    await key('ArrowDown')
    await key('ArrowDown')
    expect([
      value(),
      input(1).validationMessage,
    ]).toEqual([null, 'The end is before the start'])
  })

  it('can be two fields', () => {
    const { wrapper } = field(MDateRangeField, {
      split: true,
      startLabel: 'Outbound',
      endLabel: 'Inbound',
      modelValue: null,
    })
    expect(wrapper.findAll('[data-variant]')).toHaveLength(2)
    expect(wrapper.findAll('label').map(label => label.text())).toEqual(['Outbound', 'Inbound'])
  })
})

describe('mTimeField', () => {
  it('takes hours of the afternoon in both ways', async () => {
    const { enter, type, value, key } = field(MTimeField, { modelValue: null })
    await enter()
    await type('230p')
    expect(value()).toBe('14:30')
    await key('Home')
    await type('1545')
    expect(value()).toBe('15:45')
    await type('a')
    expect(value()).toBe('03:45')
  })

  it('has seconds and steps', async () => {
    const { enter, key, value } = field(MTimeField, {
      modelValue: '14:32:10',
      seconds: true,
      step: 5,
      hour12: false,
    })
    await enter()
    await key('ArrowRight')
    await key('ArrowUp')
    expect(value()).toBe('14:35:10')
  })
})

describe('mTimeRangeField', () => {
  it('goes past midnight when it can', async () => {
    const { wrapper, input } = field(MTimeRangeField, {
      modelValue: ['22:00', '06:00'],
    })
    expect(input(1).validationMessage).toBe('The end is before the start')
    await wrapper.setProps({ overnight: true })
    await settle()
    expect(input(1).validationMessage).toBe('')
  })

  it('has a clock for each end', async () => {
    const { value } = field(MTimeRangeField, {
      modelValue: ['09:00', '17:00'],
      hour12: false,
    })
    button('Choose times').click()
    await settle()
    const lists = [
      ...document.querySelectorAll('[role="listbox"]'),
    ]
    expect(lists).toHaveLength(4)
    ;[
      ...lists[3]!.querySelectorAll<HTMLElement>('[role="option"]'),
    ].find(option => option.textContent!.trim() === '30')!.click()
    await settle()
    expect(document.querySelector('[role="dialog"]')!.textContent).toContain('8h 30m')
    button('Apply').click()
    await settle()
    expect(value()).toEqual(['09:00', '17:30'])
  })
})
