import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MKbd } from '../src/runtime'
import { readKey, splitKeys } from '../src/runtime/utils/keys'
import { withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)
afterEach(() => vi.restoreAllMocks())

function kbd(props: object, slots: object = {}) {
  const wrapper = mount(MKbd, {
    ...withMuz(),
    props,
    slots,
  })
  return {
    wrapper,
    icons: () => wrapper.findAll('[data-mz-icon]').map(icon => icon.text()),
    /** What a screen reader has. */
    read: () => wrapper.findAll('kbd kbd > span:not([aria-hidden])').map(span => span.element.textContent).join(''),
    seen: () => wrapper.findAll('kbd kbd').map(key => key.find('span').text()),
  }
}

describe('keys', () => {
  it('takes a shortcut apart', () => {
    expect(splitKeys('ctrl+shift+p')).toEqual(['ctrl', 'shift', 'p'])
    expect(splitKeys('ctrl + p')).toEqual(['ctrl', 'p'])
    expect(splitKeys('ctrl++')).toEqual(['ctrl', '+'])
    expect(splitKeys('+')).toEqual(['+'])
    expect(splitKeys(' ')).toEqual([' '])
    expect(splitKeys(['mod', '+'])).toEqual(['mod', '+'])
  })

  it('knows the keyboards', () => {
    expect(readKey('mod', 'mac').id).toBe('command')
    expect(readKey('mod', 'other').id).toBe('control')
    expect(readKey('meta', 'other').id).toBe('windows')
    expect(readKey('alt', 'mac').id).toBe('option')
    expect(readKey('alt', 'other').id).toBe('alt')
    expect(readKey('⌘', 'other').id).toBe('command')
    expect(readKey('Control', 'other').icon).toBeUndefined()
    expect(readKey('Control', 'mac').icon).toBe('keyboard_control_key')
    // Not something every object has.
    expect(readKey('constructor', 'mac').name).toBe('constructor')
  })
})

describe('mKbd', () => {
  it('shows icons and reads names', () => {
    const { icons, read } = kbd({ keys: 'mod+shift+enter', platform: 'mac' })
    expect(icons()).toEqual(['keyboard_command_key', 'shift', 'keyboard_return'])
    expect(read()).toBe('Command Shift Enter')
  })

  it('shows text where there is no icon', () => {
    const { icons, seen, read } = kbd({ keys: 'mod+esc+k', platform: 'other' })
    expect(icons()).toEqual([])
    expect(seen()).toEqual(['Ctrl', 'Esc', 'K'])
    expect(read()).toBe('Control Escape K')
    expect(kbd({ keys: 'command+shift', icons: false }).seen()).toEqual(['Cmd', 'Shift'])
  })

  it('finds out whose keyboard it is after the first render', async () => {
    vi.spyOn(navigator, 'platform', 'get').mockReturnValue('MacIntel')
    const app = createSSRApp({
      render: () => h(MKbd, { keys: 'mod+k' }),
    })
    app.use(createMuz())
    expect(await renderToString(app)).toContain('Ctrl')
    const { icons, wrapper } = kbd({ keys: 'mod+k' })
    await wrapper.vm.$nextTick()
    expect(icons()).toEqual(['keyboard_command_key'])
  })

  it('takes names in another language', () => {
    const { seen, read } = kbd({
      keys: 'ctrl+shift',
      platform: 'other',
      labels: { control: 'Strg', shift: 'Umschalt' },
    })
    expect(seen()).toEqual(['Strg', 'shift'])
    expect(read()).toBe('Strg Umschalt')
  })

  it('puts a separator between keys, and takes a slot', () => {
    expect(kbd({ keys: 'a+b+c', separator: '+' }).wrapper.text()).toMatch(/^A\s*\+\s*B\s*\+\s*C$/)
    expect(kbd({}, { default: 'Fn' }).wrapper.findAll('kbd kbd')).toHaveLength(1)
  })
})
