import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { MClock } from '../src/runtime'
import { isAllowed, readTime, writeTime } from '../src/runtime/utils/time'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

describe('times', () => {
  it('reads only what exists', () => {
    expect(readTime('14:30')).toEqual({ hour: 14, minute: 30, second: 0 })
    expect(readTime('2026-12-05T14:30:05')).toEqual({ hour: 14, minute: 30, second: 5 })
    expect([
      readTime('24:00'),
      readTime('9:00'),
      readTime('2026-12-05'),
      readTime(null),
    ]).toEqual([
      undefined,
      undefined,
      undefined,
      undefined,
    ])
    expect([
      writeTime({ hour: 4, minute: 5, second: 6 }),
      writeTime({ hour: 4, minute: 5, second: 6 }, true),
    ]).toEqual(['04:05', '04:05:06'])
  })

  it('knows its limits, which are allowed themselves', () => {
    const at = (time: string) => isAllowed(readTime(time)!, { min: '09:00', max: '17:30' })
    expect([
      '08:59',
      '09:00',
      '17:30',
      '17:30:59',
      '17:31',
    ].map(at)).toEqual([false, true, true, true, false])
  })
})

function clock(props: any = {}, options: object = {}) {
  const wrapper = mount(MClock, {
    ...withMuz(options),
    attachTo: document.body,
    props: {
      ...props,
      'onUpdate:modelValue': (modelValue: any) => wrapper.setProps({ modelValue }),
    } as any,
  })
  const column = (index: number) => wrapper.findAll('[role="listbox"]')[index]!
  return {
    wrapper,
    column,
    value: () => wrapper.props('modelValue') as any,
    labels: (index: number) => column(index).findAll('[role="option"]').map(option => option.text()),
    press: async (index: number, text: string) => {
      await column(index).findAll('[role="option"]').find(option => option.text() === text)!.trigger('click')
      await settle()
    },
    key: async (key: string) => {
      const target = document.activeElement!
      target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
      await settle()
    },
  }
}

describe('mClock', () => {
  it('follows the language', () => {
    expect(clock({ modelValue: '15:30' }).labels(0)).toEqual([
      '12',
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
      '07',
      '08',
      '09',
      '10',
      '11',
    ])
    const turkish = clock({ modelValue: '15:30', locale: 'tr' })
    expect(turkish.labels(0)).toHaveLength(24)
    expect(turkish.wrapper.findAll('[role="listbox"]').map(list => list.attributes('aria-label'))).toEqual(['saat', 'dakika'])
  })

  it('chooses hours, minutes and the half of the day', async () => {
    const { press, value } = clock({ modelValue: null })
    await press(0, '03')
    expect(value()).toBe('03:00')
    await press(2, 'PM')
    await press(1, '25')
    expect(value()).toBe('15:25')
    await press(0, '12')
    expect(value()).toBe('12:25')
    await press(2, 'AM')
    expect(value()).toBe('00:25')
  })

  it('goes to what can be chosen', async () => {
    const { press, value, column } = clock({
      modelValue: null,
      min: '09:30',
      max: '14:15',
      step: 15,
      disabledTimes: (time: string) => time.startsWith('12'),
    })
    await press(0, '08')
    expect(value()).toBeNull()
    expect(column(1).findAll('[aria-disabled]')).toHaveLength(0)
    await press(0, '09')
    expect(value()).toBe('09:30')
    await press(1, '15')
    expect(value()).toBe('09:30')
    await press(2, 'PM')
    expect(value()).toBe('13:30')
  })

  it('leaves the columns where they are', async () => {
    const { wrapper, column, press } = clock({ modelValue: '09:30', hour12: false })
    column(0).element.scrollTop = 7
    await press(1, '45')
    expect([
      wrapper.props('modelValue'),
      column(0).element.scrollTop,
    ]).toEqual(['09:45', 7])
    // From outside it goes there.
    await wrapper.setProps({ modelValue: '10:15' })
    await settle()
    expect(column(0).element.scrollTop).not.toBe(7)
  })

  it('has seconds', async () => {
    const { press, value } = clock({ modelValue: '09:30:10', seconds: true, hour12: false })
    await press(2, '45')
    expect(value()).toBe('09:30:45')
  })

  it('knows its keys', async () => {
    const { wrapper, key, value } = clock({ modelValue: '15:30' });
    (wrapper.vm as any).focus()
    await key('ArrowDown')
    expect(value()).toBe('16:30')
    await key('ArrowRight')
    await key('ArrowUp')
    expect(value()).toBe('16:25')
    await key('End')
    expect(value()).toBe('16:55')
  })

  it('turns', async () => {
    const { wrapper, value, key } = clock({ modelValue: null, variant: 'dial' })
    const dial = wrapper.find('[role="slider"]')
    dial.element.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 200,
      height: 200,
    }) as DOMRect
    const pointer = async (type: string, x: number, y: number) => {
      dial.element.dispatchEvent(new PointerEvent(`pointer${type}`, {
        clientX: x,
        clientY: y,
        button: 0,
        bubbles: true,
      }))
      await settle()
    }
    await pointer('down', 180, 100)
    expect(value()).toBe('03:00')
    await pointer('move', 100, 180)
    expect(value()).toBe('06:00')
    expect(dial.attributes('aria-label')).toBe('hour')
    await pointer('up', 100, 180)
    expect(dial.attributes('aria-label')).toBe('minute')
    await pointer('down', 20, 100)
    expect(value()).toBe('06:45');
    (wrapper.vm as any).focus()
    await key('ArrowRight')
    expect(value()).toBe('06:46')
  })

  it('has two circles for 24 hours', async () => {
    const { wrapper, value } = clock({ modelValue: null, variant: 'dial', hour12: false })
    const dial = wrapper.find('[role="slider"]')
    dial.element.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 200,
      height: 200,
    }) as DOMRect
    const press = async (x: number, y: number) => {
      dial.element.dispatchEvent(new PointerEvent('pointerdown', {
        clientX: x,
        clientY: y,
        button: 0,
        bubbles: true,
      }))
      await settle()
      return value()
    }
    expect([
      await press(180, 100),
      await press(150, 100),
      await press(100, 20),
      await press(100, 50),
    ]).toEqual(['03:00', '15:00', '12:00', '00:00'])
  })
})
