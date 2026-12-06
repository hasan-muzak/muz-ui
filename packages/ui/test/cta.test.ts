import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import { MCta } from '../src/runtime'
import { ssr } from './landing-utils'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

describe('mCta', () => {
  it('has a heading, a filled first button and quieter others', () => {
    const onClick = vi.fn()
    const wrapper = mount(MCta, {
      props: {
        title: 'Start today',
        description: 'Free to try.',
        actions: [
          { label: 'Start', href: '/start' },
          { label: 'Talk to us', onClick },
        ],
        note: 'No card needed.',
      },
      ...withMuz(),
    })
    expect(wrapper.get('h2').text()).toBe('Start today')
    expect(wrapper.get('a[href="/start"]').classes()).toContain('bg-tone')
    const second = wrapper.get('button')
    expect(second.classes()).toContain('border')
    second.trigger('click')
    expect(onClick).toHaveBeenCalled()
    expect(wrapper.text()).toContain('No card needed.')
  })

  it('hands what was typed to the page and says the answer', async () => {
    const onSubmit = vi.fn(async () => 'See you soon.')
    const wrapper = mount(MCta, {
      props: { title: 'Demo', input: true, onSubmit },
      ...withMuz(),
    })
    await wrapper.get('input').setValue('ada@example.com')
    await wrapper.get('form').trigger('submit')
    await flushPromises()
    expect(onSubmit).toHaveBeenCalledWith('ada@example.com')
    expect(wrapper.get('[role="status"]').text()).toBe('See you soon.')
    expect((wrapper.get('input').element as HTMLInputElement).value).toBe('')
  })

  it('says the error when the page throws', async () => {
    const wrapper = mount(MCta, {
      props: {
        input: true,
        onSubmit: async () => { throw new Error('no') },
      },
      ...withMuz(),
    })
    await wrapper.get('input').setValue('ada@example.com')
    await wrapper.get('form').trigger('submit')
    await flushPromises()
    expect(wrapper.get('[role="status"]').text()).toBe('That did not work. Please try again.')
  })

  it('takes the look\'s pattern, or the app\'s own behind everything', () => {
    const dots = mount(MCta, {
      props: { title: 'A' },
      ...withMuz(),
    })
    expect(dots.get('[aria-hidden="true"]').classes().join(' ')).toContain('radial-gradient')
    const own = mount(MCta, {
      props: { title: 'A', look: 'plain' },
      slots: {
        pattern: () => h('canvas'),
      },
      ...withMuz(),
    })
    expect(own.get('[aria-hidden="true"]').find('canvas').exists()).toBe(true)
  })

  it('renders on the server in every layout', async () => {
    for (const layout of ['centered', 'split', 'inline'])
      expect(await ssr(MCta, { title: 'Start today', layout, input: layout === 'inline' })).toContain('Start today')
  })
})
