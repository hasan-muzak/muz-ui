import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MSlider } from '../src/runtime'
import { moveBy, segmentsOf, snap } from '../src/runtime/utils/slider'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

describe('utils', () => {
  it('finds the nearest value', () => {
    const scale = { min: 0, max: 1, step: 0.1 }
    expect(snap(0.34, scale)).toBe(0.3)
    expect(snap(7, scale)).toBe(1)
    // The end is there, although the steps do not lead to it.
    expect([
      snap(9.2, { min: 0, max: 10, step: 4 }),
      snap(8.4, { min: 0, max: 10, step: 4 }),
    ]).toEqual([10, 8])
    expect(snap(30, {
      min: 0,
      max: 100,
      step: 1,
      values: [0, 20, 37, 100],
    })).toBe(37)
  })

  it('moves by steps', () => {
    expect(moveBy(0.2, 1, { min: 0, max: 1, step: 0.1 })).toBe(0.3)
    expect(moveBy(10, -1, { min: 0, max: 10, step: 4 })).toBe(8)
    expect(moveBy(8, 1, { min: 0, max: 10, step: 4 })).toBe(10)
    expect(moveBy(20, 1, {
      min: 0,
      max: 100,
      step: 1,
      values: [0, 20, 37, 100],
    })).toBe(37)
  })

  it('cuts the line', () => {
    expect(segmentsOf([0.4], 0).map(s => [s.from, s.to, s.isFilled])).toEqual([
      [0, 0.4, true],
      [0.4, 1, false],
    ])
    expect(segmentsOf([0.2], 0.5).map(s => [s.from, s.to, s.isFilled])).toEqual([
      [0, 0.2, false],
      [0.2, 0.5, true],
      [0.5, 1, false],
    ])
    expect(segmentsOf([0.2, 0.6], 0).map(s => s.isFilled)).toEqual([false, true, false])
  })
})

function slider(props: any = {}, options: object = {}) {
  const wrapper = mount(MSlider, {
    ...withMuz(options),
    props: {
      ...props,
      'onUpdate:modelValue': (modelValue: any) => wrapper.setProps({ modelValue }),
    },
  })
  const rail = wrapper.find('[data-mz-thumb]').element.parentElement!
  rail.getBoundingClientRect = () => ({
    left: 0,
    top: 0,
    right: 100,
    bottom: 100,
    width: 100,
    height: 100,
  }) as DOMRect
  const control = rail.parentElement!
  const pointer = async (type: string, at: number, target: Element = control) => {
    target.dispatchEvent(new PointerEvent(`pointer${type}`, {
      clientX: at,
      clientY: 100 - at,
      button: 0,
      bubbles: true,
    }))
    await settle()
  }
  return {
    wrapper,
    pointer,
    thumbs: () => wrapper.findAll('[data-mz-thumb]'),
    inputs: () => wrapper.findAll('input'),
    value: () => wrapper.props('modelValue') as any,
    key: async (key: string, index = 0, more: object = {}) => {
      await wrapper.findAll('input')[index]!.trigger('keydown', { key, ...more })
      await settle()
    },
  }
}

describe('mSlider', () => {
  it('is a native input with its value in words', () => {
    const { inputs } = slider({
      'modelValue': 40,
      'aria-label': 'Volume',
      'format': { style: 'unit', unit: 'percent' },
    })
    expect(inputs()[0]!.attributes()).toMatchObject({ 'type': 'range', 'aria-label': 'Volume', 'aria-valuetext': '40%' })
  })

  it('goes where it is pressed and follows', async () => {
    const { wrapper, pointer, value } = slider({ modelValue: 40, step: 5 })
    await pointer('down', 71)
    expect(value()).toBe(70)
    await pointer('move', 33)
    expect(value()).toBe(35)
    expect(wrapper.emitted('change')).toBeUndefined()
    await pointer('up', 33)
    expect(wrapper.emitted('change')).toEqual([
      [35],
    ])
    await pointer('move', 90)
    expect(value()).toBe(35)
  })

  it('does not jump when it is taken at its edge', async () => {
    const { pointer, thumbs, value } = slider({ modelValue: 40 })
    await pointer('down', 45, thumbs()[0]!.element)
    expect(value()).toBe(40)
    await pointer('move', 55)
    expect(value()).toBe(50)
  })

  it('goes back when the page scrolls instead', async () => {
    const { wrapper, pointer, value } = slider({ modelValue: 40 })
    await pointer('down', 80)
    await pointer('cancel', 80)
    expect(value()).toBe(40)
    expect(wrapper.emitted('change')).toBeUndefined()
  })

  it('moves the nearer one of a range, up to the other', async () => {
    const { pointer, value } = slider({
      modelValue: [20, 60],
      minDistance: 10,
    })
    await pointer('down', 30)
    expect(value()).toEqual([30, 60])
    await pointer('move', 90)
    expect(value()).toEqual([50, 60])
    await pointer('up', 90)
    await pointer('down', 95)
    expect(value()).toEqual([50, 95])
  })

  it('can take two apart that are in one place', async () => {
    const { pointer, thumbs, value } = slider({
      modelValue: [50, 50],
    })
    await pointer('down', 50, thumbs()[1]!.element)
    await pointer('move', 30)
    expect(value()).toEqual([30, 50])
  })

  it('knows its keys', async () => {
    const { wrapper, key, value } = slider({ modelValue: 40 })
    await key('ArrowRight')
    await key('ArrowUp')
    expect(value()).toBe(42)
    await key('ArrowLeft', 0, { shiftKey: true })
    expect(value()).toBe(32)
    await key('PageUp')
    expect(value()).toBe(42)
    await key('End')
    expect(value()).toBe(100)
    await key('ArrowRight')
    expect(wrapper.emitted('change')).toHaveLength(5)
  })

  it('has only the values of its marks', async () => {
    const { key, value, pointer } = slider({
      modelValue: 20,
      step: 'marks',
      marks: [
        100,
        0,
        { value: 37, label: 'Body' },
        20,
      ],
    })
    await key('ArrowRight')
    expect(value()).toBe(37)
    await pointer('down', 90)
    expect(value()).toBe(100)
  })

  it('takes its measures from props', () => {
    const { thumbs } = slider({
      modelValue: 40,
      trackSize: 8,
      thumbSize: 24,
      thumbWidth: '2em',
    })
    const style = thumbs()[0]!.element.parentElement!.parentElement!.getAttribute('style')
    expect(style).toContain('--mz-track: 0.5rem')
    expect(style).toContain('--mz-thumb-size: 1.5rem')
    expect(style).toContain('--mz-thumb: 2em')
  })

  it('follows a screen reader', async () => {
    const { inputs, value } = slider({ modelValue: 40 })
    inputs()[0]!.element.value = '50'
    await inputs()[0]!.trigger('input')
    expect(value()).toBe(50)
  })

  it('cannot be moved when it is readonly or disabled', async () => {
    for (const state of ['readonly', 'disabled']) {
      const { key, pointer, value } = slider({ modelValue: 40, [state]: true })
      await key('ArrowRight')
      await pointer('down', 80)
      expect(value()).toBe(40)
    }
  })

  it('does not make a line of marks', () => {
    const warn = vi.spyOn(console, 'warn')
    expect(slider({ modelValue: 1, marks: true, max: 10000 }).wrapper.findAll('[data-mz-mark]')).toHaveLength(0)
    expect(slider({ modelValue: 1, marks: true, max: 10 }).wrapper.findAll('[data-mz-mark]')).toHaveLength(11)
    expect(warn).not.toHaveBeenCalled()
  })
})
