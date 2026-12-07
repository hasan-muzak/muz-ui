import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { addToDate, createMuz, endOfDate, formatDate, formatDateRange, MCalendar, startOfDate } from '../src/runtime'
import { firstDayFor, readDate, weekNumberOf } from '../src/runtime/utils/date'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

describe('dates', () => {
  it('reads only what exists', () => {
    expect(readDate('2026-12-05')?.toString()).toBe('2026-12-05')
    expect(readDate('2026-12-05T10:30')?.toString()).toBe('2026-12-05')
    expect(readDate('2026-12')?.toString()).toBe('2026-12-01')
    expect([
      readDate('2026-02-30'),
      readDate('2026-13-01'),
      readDate('5.12.2026'),
      readDate(''),
      readDate(null),
    ]).toEqual([
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
    ])
  })

  it('calculates', () => {
    expect(addToDate('2026-01-31', { months: 1 })).toBe('2026-02-28')
    expect(addToDate('2026-03-01', { days: -1 })).toBe('2026-02-28')
    expect([
      startOfDate('2026-12-05', 'week'),
      endOfDate('2026-12-05', 'week'),
    ]).toEqual(['2026-11-30', '2026-12-06'])
    expect(startOfDate('2026-12-05', 'week', 0)).toBe('2026-11-29')
    expect([
      startOfDate('2028-02-05', 'month'),
      endOfDate('2028-02-05', 'month'),
    ]).toEqual(['2028-02-01', '2028-02-29'])
  })

  it('knows the weeks', () => {
    expect([
      firstDayFor('en-US'),
      firstDayFor('tr'),
      firstDayFor('de'),
      firstDayFor('ar-EG'),
    ]).toEqual([0, 1, 1, 6])
    const week = (date: string) => weekNumberOf(readDate(date)!)
    expect([
      week('2026-01-01'),
      week('2026-12-31'),
      week('2027-01-03'),
      week('2027-01-04'),
      week('2025-12-29'),
    ]).toEqual([1, 53, 53, 1, 1])
  })

  it('writes for people', () => {
    expect(formatDate('2026-12-05', 'en')).toBe('Dec 5, 2026')
    expect(formatDate('2026-12-05', 'tr')).toBe('5 Ara 2026')
    expect(formatDate(null, 'en')).toBe('')
    expect(formatDateRange(['2026-04-17', '2026-04-21'], 'en')).toMatch(/^Apr 17\s–\s21, 2026$/)
  })
})

function calendar(props: any = {}, options: object = {}) {
  const wrapper = mount(MCalendar, {
    ...withMuz(options),
    attachTo: document.body,
    props: {
      'today': '2026-12-05',
      ...props,
      'onUpdate:modelValue': (modelValue: any) => wrapper.setProps({ modelValue }),
    } as any,
  })
  const day = (date: string) => wrapper.find(`[data-date="${date}"]`)
  return {
    wrapper,
    day,
    title: () => wrapper.find('[aria-live]').text(),
    value: () => wrapper.props('modelValue') as any,
    press: async (date: string) => {
      await day(date).trigger('click')
      await settle()
    },
    key: async (key: string, more: object = {}) => {
      await wrapper.find('[data-mz-day][tabindex="0"]').trigger('keydown', { key, ...more })
      await settle()
    },
    stop: () => wrapper.findAll('[data-mz-day][tabindex="0"]').map(cell => cell.attributes('data-date')),
  }
}

describe('mCalendar', () => {
  it('shows the month of its date', () => {
    const { title, day, stop, wrapper } = calendar({ modelValue: '2026-02-17' })
    expect(title()).toBe('February2026')
    expect(wrapper.findAll('[data-mz-day]')).toHaveLength(28)
    expect(day('2026-02-17').attributes()).toMatchObject({ 'aria-label': 'Tuesday, February 17, 2026', 'data-selected': '' })
    expect(stop()).toEqual(['2026-02-17'])
  })

  it('starts today, and only in the browser', async () => {
    expect(await renderToString(createSSRApp(MCalendar).use(createMuz()))).not.toContain('data-date')
    vi.useFakeTimers({
      now: new Date(2026, 4, 9, 12),
      toFake: ['Date'],
    })
    const { day } = calendar({ today: undefined })
    await settle()
    expect(day('2026-05-09').attributes('aria-current')).toBe('date')
    vi.useRealTimers()
  })

  it('chooses one', async () => {
    const { wrapper, press, value } = calendar({ modelValue: null })
    await press('2026-12-17')
    expect(value()).toBe('2026-12-17')
    await press('2026-12-17')
    expect(wrapper.emitted('select')).toEqual([
      ['2026-12-17'],
      ['2026-12-17'],
    ])
  })

  it('chooses several', async () => {
    const { press, value } = calendar({
      modelValue: ['2026-12-08'],
      selection: 'multiple',
    })
    await press('2026-12-03')
    expect(value()).toEqual(['2026-12-03', '2026-12-08'])
    await press('2026-12-08')
    expect(value()).toEqual(['2026-12-03'])
  })

  it('chooses a range in either direction, and nothing in between', async () => {
    const { press, value, day, wrapper } = calendar({ modelValue: null, selection: 'range' })
    await press('2026-12-17')
    expect(value()).toBeNull()
    await day('2026-12-10').trigger('pointerenter')
    const place = (date: string) => day(date).element.parentElement!.dataset.preview
    expect([
      place('2026-12-10'),
      place('2026-12-12'),
      place('2026-12-17'),
      place('2026-12-18'),
    ]).toEqual(['first', 'middle', 'last', undefined])
    await press('2026-12-10')
    expect(value()).toEqual(['2026-12-10', '2026-12-17'])
    expect(day('2026-12-12').element.parentElement!.dataset.range).toBe('middle')
    expect(wrapper.emitted('select')).toHaveLength(1)
  })

  it('forgets the first end with Escape', async () => {
    const { press, key, value, wrapper } = calendar({
      modelValue: ['2026-12-01', '2026-12-02'],
      selection: 'range',
    })
    await press('2026-12-17')
    expect(wrapper.findAll('[data-selected]')).toHaveLength(1)
    await key('Escape')
    expect(wrapper.findAll('[data-selected]')).toHaveLength(2)
    expect(value()).toEqual(['2026-12-01', '2026-12-02'])
  })

  it('keeps to its limits', async () => {
    const { press, value, day, wrapper } = calendar({
      modelValue: null,
      min: '2026-12-03',
      max: '2026-12-20',
      disabledDates: ['2026-12-12'],
    })
    for (const date of ['2026-12-02', '2026-12-21', '2026-12-12'])
      await press(date)
    expect(value()).toBeNull()
    expect(day('2026-12-12').attributes('aria-disabled')).toBe('true')
    expect(wrapper.findAll('[aria-label="Previous"], [aria-label="Next"]').map(button => button.attributes('disabled'))).toEqual(['', ''])
  })

  it('does not go over what is taken, or too far', async () => {
    const { press, value, wrapper } = calendar({
      modelValue: null,
      selection: 'range',
      disabledDates: ['2026-12-12'],
      minDays: 2,
      maxDays: 5,
    })
    await press('2026-12-10')
    await press('2026-12-13')
    // One day is not enough, so that gives it up.
    await press('2026-12-10')
    await press('2026-12-10')
    await press('2026-12-05')
    expect(value()).toBeNull()
    await press('2026-12-06')
    expect(value()).toEqual(['2026-12-06', '2026-12-10'])
    await wrapper.setProps({ gaps: true } as any)
    await press('2026-12-11')
    await press('2026-12-13')
    expect(value()).toEqual(['2026-12-11', '2026-12-13'])
  })

  it('moves with the keys, also into other months', async () => {
    const { key, stop, title } = calendar({ modelValue: '2026-12-17' })
    await key('ArrowRight')
    await key('ArrowDown')
    expect(stop()).toEqual(['2026-12-25'])
    expect((document.activeElement as HTMLElement).dataset.date).toBe('2026-12-25')
    await key('ArrowDown')
    expect([
      stop(),
      title(),
    ]).toEqual([
      ['2027-01-01'],
      'January2027',
    ])
    await key('Home')
    expect(stop()).toEqual(['2026-12-27'])
    await key('PageUp', { shiftKey: true })
    expect(stop()).toEqual(['2025-12-27'])
  })

  it('goes over months and years', async () => {
    const { wrapper, press, title, value } = calendar({ modelValue: '2026-12-17' })
    const button = (text: string) => wrapper.findAll('button').find(one => one.text() === text)!
    await button('2026').trigger('click')
    expect(title()).toBe('2016 – 2039')
    await press('2019')
    await press('2019-04')
    expect(title()).toBe('April2019')
    await press('2019-04-08')
    expect(value()).toBe('2019-04-08')
  })

  it('can be about months', async () => {
    const { press, value, title } = calendar({
      modelValue: ['2026-04', '2026-06'],
      unit: 'month',
      selection: 'range',
    })
    expect(title()).toBe('2026')
    await press('2026-11')
    await press('2026-09')
    expect(value()).toEqual(['2026-09', '2026-11'])
  })

  it('follows shortcuts and what comes from outside', async () => {
    const { wrapper, title, value } = calendar({
      modelValue: null,
      selection: 'range',
      shortcuts: [
        {
          label: 'Spring',
          value: () => ['2027-03-01', '2027-05-31'],
        },
      ],
    })
    await wrapper.find('button').trigger('click')
    await settle()
    expect([
      value(),
      title(),
    ]).toEqual([
      ['2027-03-01', '2027-05-31'],
      'March2027',
    ])
    await wrapper.setProps({
      modelValue: ['2025-01-01', '2025-01-02'],
    } as any)
    expect(title()).toBe('January2025')
  })

  it('takes the size of its text through ui', () => {
    expect(calendar({
      modelValue: null,
      ui: { day: 'text-[0.9375rem]' },
    }).wrapper.find('[data-mz-day]').classes()).toContain('text-[0.9375rem]')
  })

  it('waits for Apply', async () => {
    const { press, value, wrapper } = calendar({
      modelValue: ['2026-12-01', '2026-12-02'],
      selection: 'range',
      confirm: true,
      name: 'stay',
    })
    const button = (text: string) => wrapper.findAll('button').find(one => one.text() === text)!
    const summary = () => wrapper.findAll('[aria-live]').at(-1)!.text()
    expect([
      summary(),
      button('Apply').attributes('disabled'),
    ]).toEqual(['2 days', ''])
    await press('2026-12-09')
    await press('2026-12-13')
    // Not in the form yet
    expect(wrapper.findAll('input').map(input => input.element.value)).toEqual(['2026-12-01', '2026-12-02'])
    expect([
      summary(),
      value(),
    ]).toEqual([
      '5 days',
      ['2026-12-01', '2026-12-02'],
    ])
    await button('Cancel').trigger('click')
    expect([
      summary(),
      wrapper.emitted('cancel')?.length,
    ]).toEqual(['2 days', 1])
    await press('2026-12-09')
    await press('2026-12-13')
    await button('Apply').trigger('click')
    await settle()
    expect([
      value(),
      wrapper.emitted('select'),
    ]).toEqual([
      ['2026-12-09', '2026-12-13'],
      [
        [
          ['2026-12-09', '2026-12-13'],
        ],
      ],
    ])
  })

  it('counts in the language and the unit', () => {
    const text = (props: object) => calendar({ selection: 'range', summary: true, ...props }).wrapper.findAll('[aria-live]').at(-1)!.text()
    expect(text({
      modelValue: ['2026-12-01', '2026-12-31'],
      locale: 'tr',
    })).toBe('31 gün')
    expect(text({
      modelValue: ['2026-11', '2027-02'],
      unit: 'month',
    })).toBe('4 months')
    expect(text({ modelValue: null })).toBe('')
  })

  it('is part of a form', () => {
    const { wrapper } = calendar({
      modelValue: ['2026-12-01', '2026-12-02'],
      selection: 'range',
      name: 'stay',
    })
    expect(wrapper.findAll('input').map(input => input.element.value)).toEqual(['2026-12-01', '2026-12-02'])
  })
})
