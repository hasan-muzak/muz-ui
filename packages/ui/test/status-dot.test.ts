import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MStatusDot } from '../src/runtime'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

function create(props: object = {}, options: object = {}) {
  return mount(MStatusDot, {
    props,
    ...withMuz(options),
  })
}

describe('mStatusDot', () => {
  it('colours each status, in both themes', () => {
    const tones = {
      operational: 'tone-success',
      degraded: 'tone-warning',
      down: 'tone-error',
      maintenance: 'tone-info',
      unknown: 'tone-neutral',
    }
    for (const theme of ['material', 'normal'] as const) {
      for (const [status, tone] of Object.entries(tones)) {
        const wrapper = create({ status }, { theme })
        expect(wrapper.classes()).toContain(tone)
        expect(wrapper.attributes('data-status')).toBe(status)
      }
    }
  })

  it('takes any colour in place of the status\'s', () => {
    expect(create({ status: 'down', color: 'tertiary' }).classes()).toContain('tone-tertiary')
  })

  it('says its status to screen readers without a label, and shows a label', () => {
    const bare = create({ status: 'degraded' })
    expect(bare.get('.sr-only').text()).toBe('Degraded')
    expect(bare.text()).toBe('Degraded')
    const labelled = create({ status: 'down', label: 'API down' })
    expect(labelled.find('.sr-only').exists()).toBe(false)
    expect(labelled.text()).toBe('API down')
    const slotted = mount(MStatusDot, {
      slots: {
        default: () => h('b', 'Live'),
      },
      ...withMuz(),
    })
    expect(slotted.get('b').text()).toBe('Live')
  })

  it('pulses only with animations on', () => {
    expect(create({ pulse: true }).find('.animate-ping').exists()).toBe(true)
    expect(create({ pulse: true }).attributes('data-pulse')).toBe('')
    expect(create({ pulse: true, disableAnimation: true }).find('.animate-ping').exists()).toBe(false)
    expect(create({ pulse: true }, { disableAnimation: true }).find('.animate-ping').exists()).toBe(false)
    expect(create().find('.animate-ping').exists()).toBe(false)
  })

  it('grows with its size', () => {
    expect(create({ size: 'xs' }).get('[aria-hidden=true]').classes()).toContain('size-1.5')
    expect(create({ size: 'xl' }).get('[aria-hidden=true]').classes()).toContain('size-3.5')
  })

  it('takes defaults from the provider', () => {
    const wrapper = create({}, {
      defaults: {
        MStatusDot: { status: 'down', pulse: true },
      },
    })
    expect(wrapper.classes()).toContain('tone-error')
    expect(wrapper.find('.animate-ping').exists()).toBe(true)
  })

  it('reaches every part with ui', () => {
    const wrapper = create({
      label: 'Up',
      pulse: true,
      class: 'x-class',
      ui: {
        root: 'x-root',
        indicator: 'x-indicator',
        dot: 'x-dot',
        pulse: 'x-pulse',
        label: 'x-label',
      },
    })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['x-root', 'x-class']))
    expect(wrapper.get('.x-indicator').element.contains(wrapper.get('.x-dot').element)).toBe(true)
    wrapper.get('.x-pulse')
    expect(wrapper.get('.x-label').text()).toBe('Up')
  })

  it('renders on the server the same', async () => {
    const app = createSSRApp({
      render: () => h(MStatusDot, { status: 'down', pulse: true }),
    })
    app.use(createMuz())
    const html = await renderToString(app)
    expect(html).toContain('tone-error')
    expect(html).toContain('Down')
  })
})
