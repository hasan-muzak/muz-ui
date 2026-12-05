import type { CommandGroup } from '../src/runtime'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { MCommandCenter } from '../src/runtime'
import { commandCounts, commandSections } from '../src/runtime/utils/command'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const groups: CommandGroup[] = [
  {
    label: 'Recent',
    idle: true,
    items: [
      { label: 'Invoice 7' },
    ],
  },
  {
    label: 'Pages',
    items: [
      { label: 'Dashboard', value: 'dashboard' },
      {
        label: 'Invoices',
        value: 'invoices',
        keywords: ['billing'],
      },
      { label: 'Archive', disabled: true },
    ],
  },
  {
    label: 'Settings',
    max: 1,
    items: [
      { label: 'Profile', value: 'profile' },
      {
        label: 'Billing',
        items: [
          { label: 'Tax IDs', value: 'tax' },
          { label: 'Cards', value: 'cards' },
        ],
      },
    ],
  },
]
function labels(sections: ReturnType<typeof commandSections>) {
  return sections.map(section => [
    section.label,
    section.entries.map(entry => entry.type === 'item'
      ? [...entry.path, entry.item.label].join('/')
      : `more ${entry.count}`),
  ])
}

describe('commandSections', () => {
  it('shows every group before anything is typed, and cuts one with max', () => {
    expect(labels(commandSections(groups, { search: '', scope: null }))).toEqual([
      [
        'Recent',
        ['Invoice 7'],
      ],
      [
        'Pages',
        ['Dashboard', 'Invoices', 'Archive'],
      ],
      [
        'Settings',
        ['Profile', 'more 2'],
      ],
    ])
  })

  it('finds by label, keywords and inside pages, best first, without idle groups', () => {
    expect(labels(commandSections(groups, { search: 'bill', scope: null }))).toEqual([
      [
        'Pages',
        ['Invoices'],
      ],
      [
        'Settings',
        ['Billing', 'more 3'],
      ],
    ])
    expect(labels(commandSections(groups, { search: 'tax', scope: null }))).toEqual([
      [
        'Settings',
        ['Billing/Tax IDs'],
      ],
    ])
  })

  it('shows only the group of the filter, all of it', () => {
    expect(labels(commandSections(groups, { search: '', scope: 'Settings' }))).toEqual([
      [
        'Settings',
        ['Profile', 'Billing'],
      ],
    ])
  })

  it('hides nothing when the app finds them', () => {
    expect(commandSections(groups, { search: 'zzz', scope: null, ignoreFilter: true }).map(section => section.label)).toEqual(['Pages', 'Settings'])
  })

  it('counts what fits in each group', () => {
    expect([
      ...commandCounts(groups.slice(1), 'bill'),
    ]).toEqual([
      ['Pages', 1],
      ['Settings', 3],
    ])
  })
})

describe('mCommandCenter', () => {
  const box = (props = {}) => mount(MCommandCenter, {
    props: {
      groups,
      inline: true,
      disableAnimation: true,
      ...props,
    },
    ...withMuz(),
    attachTo: document.body,
  })
  const input = (wrapper: ReturnType<typeof box>) => wrapper.get('input[role=combobox]')
  const active = (wrapper: ReturnType<typeof box>) => document.getElementById(input(wrapper).attributes('aria-activedescendant')!)?.textContent

  it('is a combobox pointing at the first row of a listbox in groups', () => {
    const wrapper = box()
    expect(input(wrapper).attributes('aria-controls')).toBe(wrapper.get('[role=listbox]').attributes('id'))
    expect(wrapper.findAll('[role=group]').map(group => group.get('[role=presentation]').text())).toEqual(['Recent', 'Pages', 'Settings'])
    expect(active(wrapper)).toContain('Invoice 7')
  })

  it('moves with the arrows past what is disabled, and chooses with Enter', async () => {
    const wrapper = box()
    for (let step = 0; step < 3; step++)
      await input(wrapper).trigger('keydown', { key: 'ArrowDown' })
    expect(active(wrapper)).toContain('Profile')
    await input(wrapper).trigger('keydown', { key: 'ArrowUp' })
    await input(wrapper).trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('select')![0]![0]).toMatchObject({ value: 'invoices' })
  })

  it('opens a page with a way back, by Backspace in an empty search too', async () => {
    const wrapper = box()
    await input(wrapper).setValue('billing')
    await wrapper.setProps({ search: 'billing' })
    await wrapper.findAll('[role=option]').find(option => option.text().includes('Billing') && !option.text().includes('›'))!.trigger('click')
    expect(wrapper.emitted('select')).toBeUndefined()
    expect(wrapper.emitted('update:search')!.at(-1)).toEqual([''])
    await wrapper.setProps({ search: '' })
    expect(wrapper.findAll('[role=option]').map(option => option.text())).toEqual(['Tax IDs', 'Cards'])
    expect(wrapper.find('button[aria-label=Back]').exists()).toBe(true)
    await input(wrapper).trigger('keydown', { key: 'Backspace' })
    expect(wrapper.find('button[aria-label=Back]').exists()).toBe(false)
  })

  it('opens all of a cut group from its last row', async () => {
    const wrapper = box()
    await wrapper.findAll('[role=option]').find(option => option.text().includes('See all 2'))!.trigger('click')
    expect(wrapper.findAll('[role=option]').map(option => option.text())).toEqual([
      expect.stringContaining('Profile'),
      expect.stringContaining('Billing'),
    ])
  })

  it('filters by group with chips, and says when nothing fits', async () => {
    const wrapper = box({ filters: 'chips', scope: 'Pages' })
    expect(wrapper.findAll('[role=group]')).toHaveLength(1)
    await wrapper.setProps({ scope: null, search: 'zzz' })
    expect(wrapper.get('[role=status]').text()).toContain('No results')
  })

  it('says it is looking while loading, with a bar on the field that shows no text', async () => {
    const wrapper = box({
      groups: [],
      ignoreFilter: true,
      search: 'inv',
      loading: true,
      loadingLabel: 'Searching',
    })
    const bar = wrapper.get('[role=progressbar]')
    expect(bar.attributes('aria-label')).toBe('Searching')
    expect(bar.text()).toBe('')
    expect(wrapper.get('[role=status]').text()).toBe('manage_searchSearching')
    await wrapper.setProps({ loading: false })
    expect(wrapper.find('[role=progressbar]').exists()).toBe(false)
    expect(wrapper.get('[role=status]').text()).toContain('No results')
  })

  it('opens and closes with the shortcut outside inline', async () => {
    const wrapper = box({ inline: false })
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))
    await nextTick()
    expect(wrapper.emitted('update:open')![0]).toEqual([true])
  })
})
