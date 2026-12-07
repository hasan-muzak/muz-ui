import type { DescriptionItem } from '../src/runtime'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import { MCopyButton, MDescriptionList } from '../src/runtime'
import { withMuz } from './overlay-utils'

/** What was put on the clipboard: VueUse writes a `ClipboardItem` of plain text. */
const written: string[] = []
const write = vi.fn(async (items: { data: Record<string, string> }[]) => {
  written.push(items[0]!.data['text/plain']!)
})

beforeEach(() => {
  vi.stubGlobal('ClipboardItem', class {
    constructor(public data: Record<string, string>) {}
  })
  Object.defineProperty(navigator, 'clipboard', {
    value: { write },
    configurable: true,
  })
  // The clipboard API is used once the page may write to it; without that it copies the old way.
  const status = {
    state: 'granted',
    addEventListener() {},
    removeEventListener() {},
  }
  Object.defineProperty(navigator, 'permissions', {
    value: {
      query: () => Promise.resolve(status),
    },
    configurable: true,
  })
  written.length = 0
})
afterEach(() => {
  vi.unstubAllGlobals()
  document.body.innerHTML = ''
})

describe('mCopyButton', () => {
  it('copies its value, says so, and tells what it copied', async () => {
    const wrapper = mount(MCopyButton, {
      props: { value: 'demo_live_key_0000', label: 'Copy API key' },
      ...withMuz(),
    })
    await flushPromises()
    const button = wrapper.get('button')
    expect(button.attributes('aria-label')).toBe('Copy API key')
    await button.trigger('click')
    await flushPromises()
    expect(written).toEqual(['demo_live_key_0000'])
    expect(wrapper.get('[role=status]').text()).toBe('Copied')
    expect(button.attributes('aria-label')).toBe('Copied')
    expect(button.attributes('data-copied')).toBeDefined()
    expect(wrapper.findComponent(MCopyButton).emitted('copy')).toEqual([
      ['demo_live_key_0000'],
    ])
  })

  it('asks a function for the value when pressed, and takes a label of its own', async () => {
    const value = vi.fn(() => 'later')
    const wrapper = mount(MCopyButton, {
      props: { value },
      slots: {
        default: ({ copied }: { copied: boolean }) => copied ? 'Done' : 'Copy link',
      },
      ...withMuz(),
    })
    await flushPromises()
    expect(value).not.toHaveBeenCalled()
    const button = wrapper.get('button')
    expect(button.attributes('aria-label')).toBeUndefined()
    expect(button.text()).toContain('Copy link')
    await button.trigger('click')
    await flushPromises()
    expect(written).toEqual(['later'])
    expect(button.text()).toContain('Done')
  })
})

describe('mDescriptionList', () => {
  const items = [
    {
      key: 'id',
      label: 'Invoice ID',
      value: 'in_123',
      copy: true,
      mono: true,
    },
    { key: 'status', label: 'Status', value: 'Paid' },
    { label: 'Reference', value: null },
    { label: 'Notes', value: '', copy: true },
  ]

  it('is a list of terms and their values, with a word for an empty one', () => {
    const wrapper = mount(MDescriptionList, {
      props: { items },
      ...withMuz(),
    })
    expect(wrapper.findAll('dl > div')).toHaveLength(4)
    expect(wrapper.findAll('dt').map(term => term.text())).toEqual([
      'Invoice ID',
      'Status',
      'Reference',
      'Notes',
    ])
    const values = wrapper.findAll('dd')
    expect(values[0]!.text()).toContain('in_123')
    expect(values[0]!.find('.font-mono').exists()).toBe(true)
    expect(values[2]!.text()).toBe('Not set')
  })

  it('copies a value, but has no button for an empty one', async () => {
    const wrapper = mount(MDescriptionList, {
      props: { items },
      ...withMuz(),
    })
    await flushPromises()
    const buttons = wrapper.findAll('button')
    expect(buttons).toHaveLength(1)
    expect(buttons[0]!.attributes('aria-label')).toBe('Copy Invoice ID')
    await buttons[0]!.trigger('click')
    await flushPromises()
    expect(written).toEqual(['in_123'])
  })

  it('takes markup for a value, and skeletons while loading', () => {
    const wrapper = mount(MDescriptionList, {
      props: { items },
      slots: {
        'value-status': ({ item }: { item: DescriptionItem }) => h('b', String(item.value)),
      },
      ...withMuz(),
    })
    expect(wrapper.get('dd b').text()).toBe('Paid')

    const loading = mount(MDescriptionList, {
      props: { items, loading: true },
      ...withMuz(),
    })
    expect(loading.findAll('dt')).toHaveLength(4)
    expect(loading.findAll('dd [aria-hidden="true"]').length).toBeGreaterThanOrEqual(4)
    expect(loading.find('button').exists()).toBe(false)
    expect(loading.text()).not.toContain('in_123')
  })

  it('puts items in columns of the room it has, and lets one take more', () => {
    const wrapper = mount(MDescriptionList, {
      props: {
        items: [
          { label: 'A', value: '1' },
          { label: 'B', value: '2', span: 'full' },
        ],
        columns: 3,
        labelWidth: 96,
      },
      ...withMuz(),
    })
    expect(wrapper.get('dl').classes()).toContain('@4xl/dl:grid-cols-3')
    expect(wrapper.findAll('dl > div')[1]!.classes()).toContain('col-span-full')
    expect(wrapper.get('div').attributes('style')).toContain('--mz-dl-label: 6rem')
  })
})
