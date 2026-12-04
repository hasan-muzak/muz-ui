import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { MStepper } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const STEPS = ['a', 'b', 'c', 'd'].map(value => ({
  value,
  label: value.toUpperCase(),
}))

function stepper(props: object = {}, slots: object = {}, options: object = {}) {
  const wrapper = mount(MStepper, {
    ...withMuz(options),
    props: { steps: STEPS, ...props } as any,
    slots,
  })
  const buttons = () => wrapper.findAll<HTMLButtonElement>('li > button')
  return {
    wrapper,
    buttons,
    states: () => wrapper.findAll('li').map(item => item.attributes('data-state')),
    press: async (index: number) => {
      await buttons()[index]!.trigger('click')
      await settle()
    },
    current: () => wrapper.find('[aria-current=step]').text().replace(/^(?:check|\d)/, ''),
  }
}

describe('mStepper', () => {
  it('starts at the first and goes where it is sent', async () => {
    for (const theme of ['material', 'normal'] as const) {
      const { wrapper, states, press } = stepper({}, {}, { theme })
      expect(states()).toEqual([
        'active',
        'upcoming',
        'upcoming',
        'upcoming',
      ])
      await press(2)
      expect(states()).toEqual([
        'complete',
        'complete',
        'active',
        'upcoming',
      ])
      expect(wrapper.emitted('update:modelValue')).toEqual([
        ['c'],
      ])
      wrapper.unmount()
    }
  })

  it('remembers what was done when going back', async () => {
    const { states, press } = stepper({ modelValue: 'c' })
    expect(states()).toEqual([
      'complete',
      'complete',
      'active',
      'upcoming',
    ])
    const free = stepper()
    await free.press(2)
    await free.press(0)
    expect(free.states()).toEqual([
      'active',
      'complete',
      'upcoming',
      'upcoming',
    ])
    await press(0)
  })

  it('does not let anyone jump ahead with `linear`', async () => {
    const { buttons, press, states } = stepper({ linear: true })
    expect(buttons().map(button => button.element.disabled)).toEqual([false, true, true, true])
    await press(2)
    expect(states()[0]).toBe('active')
    const some = stepper({
      linear: true,
      steps: [
        { label: 'A', complete: true },
        { label: 'B', complete: true },
        { label: 'C' },
        { label: 'D' },
      ],
    })
    expect(some.buttons().map(button => button.element.disabled)).toEqual([false, false, false, true])
  })

  it('moves from a panel, skips what is disabled, and finishes', async () => {
    const steps = [
      { label: 'A' },
      { label: 'B', disabled: true },
      { label: 'C' },
    ]
    const { wrapper, states } = stepper({ steps }, {
      panel: ({ step, next, previous }: any) => [
        h('p', step.label),
        h('button', { class: 'back', onClick: previous }),
        h('button', { class: 'next', onClick: next }),
      ],
    })
    const shown = () => wrapper.findAll('[data-mz-step-panel]').filter(panel => (panel.element as HTMLElement).style.display !== 'none')
    const go = async (name: string) => {
      const button = shown()[0]!.find<HTMLButtonElement>(`.${name}`)
      button.element.focus()
      await button.trigger('click')
      await settle()
    }
    await go('next')
    expect(shown()).toHaveLength(1)
    expect(shown()[0]!.text()).toBe('C')
    // The button that had focus is gone.
    expect(document.activeElement).toBe(shown()[0]!.element)
    // What was filled in the first is still there.
    expect(wrapper.findAll('[data-mz-step-panel]')).toHaveLength(2)
    await go('back')
    expect(shown()[0]!.text()).toBe('A')
    await go('next')
    await go('next')
    expect(wrapper.emitted('finish')).toHaveLength(1)
    expect(states()).toEqual(['complete', 'complete', 'complete'])
    ;(wrapper.vm as any).reset()
    await settle()
    expect(states()).toEqual(['active', 'upcoming', 'upcoming'])
  })

  it('folds its panels when it is a vertical line', async () => {
    const { wrapper, buttons, press } = stepper({
      orientation: 'vertical',
      steps: [
        { label: 'A', content: 'one' },
        { label: 'B', content: 'two' },
      ],
    })
    expect(buttons().map(button => button.attributes('aria-expanded'))).toEqual(['true', 'false'])
    await press(1)
    expect(wrapper.findAll('li > div').map(panel => panel.attributes('inert'))).toEqual(['', undefined])
  })

  it('says what state a step is in', () => {
    const { wrapper } = stepper({
      modelValue: 1,
      steps: [
        { label: 'A' },
        { label: 'B' },
        { label: 'C', description: 'x', error: 'Broken' },
        { label: 'D', error: true, description: 'y' },
      ],
    })
    const text = wrapper.findAll('li').map(item => item.text())
    expect(text[0]).toContain(', Completed')
    expect(text[2]).toContain('Broken, Error')
    expect(text[2]).not.toContain('x')
    expect(text[3]).toContain('y')
    expect(wrapper.findAll('li')[2]!.classes()).toContain('tone-error')
  })

  it('has no buttons when it is readonly', () => {
    const { wrapper } = stepper({ readonly: true, modelValue: 'b' })
    expect(wrapper.find('button').exists()).toBe(false)
    expect(wrapper.find('[aria-current=step]').text()).toContain('B')
  })
})
