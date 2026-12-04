import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { MProgressBar, MProgressCircle } from '../src/runtime'
import { withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

describe.each([
  ['mProgressBar', MProgressBar],
  ['mProgressCircle', MProgressCircle],
] as const)('%s', (_, component) => {
  const progress = (props: object = {}, options: object = {}) => mount(component as typeof MProgressBar, {
    ...withMuz(options),
    props: props as any,
  })

  it('tells how far it is', () => {
    const bar = progress({
      'value': 3,
      'max': 8,
      'showValue': true,
      'aria-label': 'Steps',
    }).find('[role=progressbar]')
    expect(bar.attributes()).toMatchObject({ 'aria-valuenow': '3', 'aria-valuemax': '8', 'aria-label': 'Steps' })
    expect(bar.attributes('style')).toContain('--mz-progress: 0.375')
  })

  it('stays between nothing and all', () => {
    const now = (value: number) => progress({ value }).find('[role=progressbar]').attributes('aria-valuenow')
    expect([
      now(-5),
      now(500),
      now(Number.NaN),
    ]).toEqual(['0', '100', '0'])
  })

  it('is not done before it is', () => {
    const text = (value: number, options: object = {}) => progress({ value, showValue: true }, options).text()
    expect([
      text(99.9),
      text(100),
      text(29),
    ]).toEqual(['99%', '100%', '29%'])
    expect(text(50, { locale: 'tr' })).toBe('%50')
  })

  it('has no value when it is not known', () => {
    for (const value of [undefined, null]) {
      const wrapper = progress({ value, showValue: true })
      expect(wrapper.find('[role=progressbar]').attributes('aria-valuenow')).toBeUndefined()
      expect(wrapper.html()).toContain('animate-')
      expect(wrapper.text()).toBe('')
    }
  })

  it('shows something else when animations are off', () => {
    expect(progress({}, { disableAnimation: true }).html()).not.toMatch(/(?<!motion-reduce:)animate-/)
  })

  it('reads the text in place of a percentage', () => {
    const wrapper = progress({
      value: 3,
      max: 8,
      valueText: '3 of 8',
      showValue: true,
    })
    expect(wrapper.text()).toBe('3 of 8')
    expect(wrapper.find('[role=progressbar]').attributes('aria-valuetext')).toBe('3 of 8')
  })
})

it('names a bar after its label', () => {
  const wrapper = mount(MProgressBar, {
    ...withMuz(),
    props: { label: 'Storage', value: 1 },
  })
  expect(wrapper.find(`[id="${wrapper.find('[role=progressbar]').attributes('aria-labelledby')}"]`).text()).toBe('Storage')
})
