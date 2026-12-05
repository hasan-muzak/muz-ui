import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { MAppBar, MAppLayout, MSidebar } from '../src/runtime'
import { cookieStorage } from '../src/runtime/utils/cookie'
import { button, settle, withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const items = [
  { title: 'Home', icon: 'home', value: 'home' },
  { title: 'Domains', icon: 'language', value: 'domains' },
]

/** A storage in memory, as an app could give `createMuz`. */
function memory(start: Record<string, string> = {}) {
  const values = new Map(Object.entries(start))
  return {
    values,
    get: (key: string) => values.get(key),
    set: (key: string, value: string | undefined) => value === undefined
      ? values.delete(key)
      : values.set(key, value),
  }
}

function layout(props = {}, storage = memory(), header = true) {
  return mount(MAppLayout, {
    props: { disableAnimation: true, ...props },
    slots: {
      navigation: () => h(MSidebar, { items, disableAnimation: true }),
      ...(header
        ? {
            header: () => h(MAppBar, { title: 'Overview' }),
          }
        : {}),
      default: () => h('p', 'Content'),
    },
    ...withMuz({ storage }),
  })
}

describe('mAppLayout', () => {
  it('has a link to the content first, and the content as the main', () => {
    const wrapper = layout()
    const skip = wrapper.get('a')
    expect(skip.text()).toBe('Skip to content')
    const main = wrapper.get('main')
    expect(skip.attributes('href')).toBe(`#${main.attributes('id')}`)
    expect(main.text()).toBe('Content')
    expect(wrapper.find('header').exists()).toBe(true)
  })

  it('folds the sidebar in it, and keeps that with persist', async () => {
    const storage = memory()
    const wrapper = layout({ persist: 'acme' }, storage)
    await wrapper.get('button[aria-label="Collapse sidebar"]').trigger('click')
    expect(wrapper.attributes('data-collapsed')).toBeDefined()
    expect(storage.values.get('acme-collapsed')).toBe('1')
    expect(wrapper.emitted('update:collapsed')![0]).toEqual([true])

    const again = layout({ persist: 'acme' }, storage)
    expect(again.attributes('data-collapsed')).toBeDefined()
    expect(again.get('aside').attributes('data-collapsed')).toBeDefined()
  })

  it('leaves the storage alone without persist, and follows v-model', async () => {
    const storage = memory({ 'mz-layout-collapsed': '1' })
    const wrapper = layout({}, storage)
    expect(wrapper.attributes('data-collapsed')).toBeUndefined()
    await wrapper.setProps({ collapsed: true })
    expect(wrapper.get('aside').attributes('data-collapsed')).toBeDefined()
    expect(storage.values.size).toBe(1)
  })

  it('opens the navigation in a drawer from the bar, which does not fold and closes on a row', async () => {
    const wrapper = layout({ collapsed: true })
    const menu = wrapper.get('button[aria-label="Open navigation"]')
    expect(menu.attributes('aria-haspopup')).toBe('dialog')
    await menu.trigger('click')
    await settle()
    const drawer = document.querySelector('[role=dialog]')!
    expect(drawer).not.toBeNull()
    expect(menu.attributes('aria-expanded')).toBe('true')
    // In the drawer the sidebar is open, and cannot fold.
    expect(drawer.querySelector('aside')!.hasAttribute('data-collapsed')).toBe(false)
    expect(drawer.querySelector('button[aria-label$="sidebar"]')).toBeNull()
    expect(drawer.querySelector('button[aria-label="Open navigation"]')).toBeNull()
    // The layout's own stays folded.
    expect(wrapper.attributes('data-collapsed')).toBeDefined()
    const row = [
      ...drawer.querySelectorAll<HTMLElement>('li *'),
    ].find(el => el.textContent?.trim().endsWith('Domains') && el.matches('button, a, [tabindex]'))!
    row.click()
    await settle()
    expect(menu.attributes('aria-expanded')).toBe('false')
    expect(document.querySelector('[role=dialog]')).toBeNull()
  })

  it('has a bar with the title without a header, and none without anything for it', () => {
    const wrapper = layout({ title: 'Acme' }, memory(), false)
    expect(wrapper.get('header').text()).toContain('Acme')
    const bare = mount(MAppLayout, {
      slots: {
        default: () => 'Content',
      },
      ...withMuz(),
    })
    expect(bare.find('header').exists()).toBe(false)
    expect(bare.find('button[aria-label="Open navigation"]').exists()).toBe(false)
  })

  it('folds the navigation from the bar when the header is across', async () => {
    const wrapper = layout({ headerWidth: 'full' })
    expect(wrapper.find('button[aria-label$="sidebar"]').exists()).toBe(false)
    const menu = wrapper.get('button[aria-label="Open navigation"]')
    expect(menu.attributes('aria-expanded')).toBeUndefined()
    await menu.trigger('click')
    expect(wrapper.attributes('data-collapsed')).toBeDefined()
    expect(document.querySelector('[role=dialog]')).toBeNull()
  })
})

describe('mAppBar', () => {
  it('has no menu button outside a layout', () => {
    const wrapper = mount(MAppBar, {
      props: { title: 'Invoices' },
      slots: {
        actions: () => h('button', 'Search'),
      },
      ...withMuz(),
    })
    expect(wrapper.text()).toContain('Invoices')
    expect(wrapper.find('button[aria-label="Open navigation"]').exists()).toBe(false)
    expect(button('Search')).toBeDefined()
  })
})

describe('cookieStorage', () => {
  it('reads the request on the server side and writes document.cookie in the browser', () => {
    const storage = cookieStorage(() => 'a=1; acme-collapsed=1')
    expect(storage.get('acme-collapsed')).toBeUndefined()
    storage.set('acme-collapsed', '1')
    expect(storage.get('acme-collapsed')).toBe('1')
    storage.set('acme-collapsed', undefined)
    expect(storage.get('acme-collapsed')).toBeUndefined()
  })
})
