import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { rootAttributes } from '../src/build/options'
import { createMuz, MAlert, MButton, MIcon, MProvider } from '../src/runtime'
import { tv } from '../src/runtime/utils/tv'

function withMuz(options = {}) {
  return {
    global: {
      plugins: [
        createMuz({ syncRoot: false, ...options }),
      ],
    },
  }
}
const WAVE = '[data-mz-ripple="wave"] > span'

describe('disableAnimation', () => {
  afterEach(() => document.documentElement.removeAttribute('data-mz-motion'))

  it('is a live app setting on the document root', async () => {
    const muz = createMuz({ disableAnimation: true })
    const root = document.documentElement
    expect(root.getAttribute('data-mz-motion')).toBe('none')
    muz.config.disableAnimation = false
    await nextTick()
    expect(root.hasAttribute('data-mz-motion')).toBe(false)
    muz.dispose()
    expect(rootAttributes({ disableAnimation: true })).toHaveProperty('data-mz-motion', 'none')
    expect(rootAttributes({})).not.toHaveProperty('data-mz-motion')
  })

  it('works on one component', () => {
    const still = mount(MButton, {
      props: { disableAnimation: true, loading: true },
      ...withMuz(),
    })
    expect(still.attributes('data-mz-motion')).toBe('none')
    expect(still.find(WAVE).exists()).toBe(false)
    expect(still.html()).not.toContain('animate-spin')
    expect(still.text()).toContain('hourglass_top')

    const moving = mount(MButton, {
      props: { loading: true },
      ...withMuz(),
    })
    expect(moving.attributes('data-mz-motion')).toBeUndefined()
    expect(moving.find(WAVE).exists()).toBe(true)
    expect(moving.html()).toContain('animate-spin')
  })

  it('cascades through a provider, and `false` turns it back on inside', () => {
    const wrapper = mount(() => h(MProvider, { disableAnimation: true }, () => [
      h(MButton, { id: 'off' }),
      h(MButton, { id: 'on', disableAnimation: false }),
      h(MProvider, { theme: 'material' }, () => h(MButton, { id: 'nested' })),
    ]), withMuz())
    expect(wrapper.find('[data-mz-motion="none"]').exists()).toBe(true)
    expect(wrapper.find(`#off ${WAVE}`).exists()).toBe(false)
    expect(wrapper.find(`#nested ${WAVE}`).exists()).toBe(false)
    expect(wrapper.find(`#on ${WAVE}`).exists()).toBe(true)
    expect(wrapper.find('#on').attributes('data-mz-motion')).toBe('full')
  })

  it('can be a default for one kind of component', () => {
    const wrapper = mount(() => [
      h(MButton, { id: 'button' }),
      h(MIcon, { id: 'icon', name: 'home' }),
    ], withMuz({
      defaults: {
        MButton: { disableAnimation: true },
      },
    }))
    expect(wrapper.find('#button').attributes('data-mz-motion')).toBe('none')
    expect(wrapper.find('#icon').attributes('data-mz-motion')).toBeUndefined()
  })

  it('reaches buttons inside an alert', () => {
    const wrapper = mount(MAlert, {
      props: { disableAnimation: true, closable: true },
      slots: {
        actions: () => h(MButton),
      },
      ...withMuz(),
    })
    expect(wrapper.findAll('button')).toHaveLength(2)
    expect(wrapper.find(WAVE).exists()).toBe(false)
  })

  it('closes an alert at once and still emits `closed`', async () => {
    const { global } = withMuz()
    const wrapper = mount(MAlert, {
      props: { disableAnimation: true, closable: true },
      global: {
        ...global,
        stubs: { transition: false },
      },
    })
    await wrapper.find('button').trigger('click')
    expect(wrapper.find('[data-variant]').exists()).toBe(false)
    expect(wrapper.emitted('closed')).toHaveLength(1)
  })

  it('is in the server markup', async () => {
    const app = createSSRApp({
      render: () => h(MProvider, { disableAnimation: true }, () => h(MButton, { loading: true })),
    })
    app.use(createMuz())
    const html = await renderToString(app)
    expect(html).toContain('data-mz-motion="none"')
    expect(html).not.toContain('animate-spin')
  })

  it('lets Tailwind durations and `motion-*` replace each other', () => {
    expect(tv({ base: 'motion-200' })({ class: 'duration-500' })).toBe('duration-500')
    expect(tv({ base: 'duration-500' })({ class: 'motion-150' })).toBe('motion-150')
  })
})

describe('component source', () => {
  const root = join(import.meta.dirname, '../src/runtime/components')
  const files = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter(file => /\.(?:vue|ts)$/.test(file))

  it('uses only durations that can be switched off', () => {
    for (const file of files)
      expect(readFileSync(join(root, file), 'utf8'), file).not.toMatch(/(?<![\w-])duration-[\d[]/)
  })

  it('gives every component the prop', () => {
    // A section moves with its card, and a chart card with its card and its chart. Nothing in a divider, a form, a key or marked text moves. A picker's and a chart's is in what they share. A filter's control is given the setting by `MFilters`.
    for (const file of files.filter(file => file.endsWith('.vue') && !/(?:CardSection|ChartCard|Divider|FileIcon|FilterEditor|Form|FormField|Highlight|Kbd)\.vue$/.test(file)))
      expect(readFileSync(join(root, file), 'utf8'), file).toMatch(/useMotionSetting\(|<(?:Picker|DateInput|Chart)\n/)
  })
})
