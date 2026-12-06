import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { MList, MListGroup, MListItem, MNavigationRail, MSidebar } from '../src/runtime'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const places = [
  { label: 'Home', icon: 'home', value: 'home' },
  {
    label: 'Inbox',
    icon: 'inbox',
    value: 'inbox',
    badge: 3,
  },
  {
    label: 'Saved',
    icon: 'bookmark',
    value: 'saved',
    badge: true,
  },
  {
    label: 'Archive',
    icon: 'archive',
    value: 'archive',
    disabled: true,
  },
]

const sections = [
  {
    label: 'Analyze',
    icon: 'monitoring',
    items: [
      { title: 'Overview', icon: 'home', value: 'overview' },
      { title: 'Reports', icon: 'bar_chart', value: 'reports' },
    ],
  },
  {
    label: 'Protect',
    icon: 'shield',
    value: 'protect',
    items: [
      { title: 'Rules', icon: 'rule', value: 'rules' },
    ],
  },
]

describe('mNavigationRail', () => {
  const rail = (props = {}) => mount(MNavigationRail, {
    props: { items: places, label: 'Main', ...props },
    ...withMuz(),
  })

  it('is a navigation with a destination for each place', () => {
    const wrapper = rail()
    expect(wrapper.get('nav').attributes('aria-label')).toBe('Main')
    expect(wrapper.findAll('li button').map(button => button.text())).toEqual([
      'home Home',
      'inbox 3 Inbox',
      'bookmark Saved',
      'archive Archive',
    ].map(text => expect.stringContaining(text.split(' ').at(-1)!)))
  })

  it('marks the current one, and chooses another', async () => {
    const wrapper = rail({
      'modelValue': 'home',
      'onUpdate:modelValue': (value: string) => wrapper.setProps({ modelValue: value }),
    })
    expect(wrapper.get('[aria-current=page]').text()).toContain('Home')
    await wrapper.findAll('li button')[1]!.trigger('click')
    expect(wrapper.get('[aria-current=page]').text()).toContain('Inbox')
    expect(wrapper.emitted('select')![0]![0]).toMatchObject({ value: 'inbox' })
  })

  it('shows a count or a dot, and leaves a disabled one alone', async () => {
    const wrapper = rail()
    const buttons = wrapper.findAll('li button')
    expect(buttons[1]!.text()).toContain('3')
    expect(buttons[2]!.find('[data-mz-indicator] > *:last-child').exists()).toBe(true)
    expect(buttons[3]!.attributes('disabled')).toBeDefined()
    await buttons[3]!.trigger('click')
    expect(wrapper.emitted('select')).toBeUndefined()
  })

  it('opens a menu for a place with rows, in place of choosing it', () => {
    const wrapper = rail({
      items: [
        {
          label: 'Reports',
          icon: 'bar_chart',
          items: [
            { title: 'Revenue', value: 'revenue' },
          ],
        },
      ],
    })
    expect(wrapper.get('li button').attributes('aria-haspopup')).toBe('menu')
  })

  it('puts places with end at the bottom, and who is signed in below them', () => {
    const wrapper = rail({
      items: [
        ...places,
        {
          label: 'Settings',
          icon: 'settings',
          value: 'settings',
          end: true,
        },
      ],
      account: {
        name: 'Ada Lovelace',
        items: [
          { title: 'Sign out' },
        ],
      },
    })
    const lists = wrapper.findAll('nav ul')
    expect(lists).toHaveLength(2)
    expect(lists[1]!.text()).toContain('Settings')
    expect(lists[0]!.text()).not.toContain('Settings')
    const account = wrapper.get('button[aria-label="Account: Ada Lovelace"]')
    expect(account.attributes('aria-haspopup')).toBe('menu')
    expect(lists[1]!.element.compareDocumentPosition(account.element) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('shows only the avatar of an account without a menu', () => {
    const wrapper = rail({
      account: { name: 'Ada Lovelace' },
    })
    expect(wrapper.find('button[aria-label^="Account"]').exists()).toBe(false)
    expect(wrapper.text()).toContain('AL')
  })
})

describe('mSidebar', () => {
  const sidebar = (props = {}) => mount(MSidebar, {
    props: { sections, disableAnimation: true, ...props },
    ...withMuz(),
    attachTo: document.body,
  })
  const rows = (wrapper: ReturnType<typeof sidebar>) => wrapper.findAll('aside > div ul li').map(row => row.text().replace(/^[a-z_]+(?=[A-Z])/, ''))

  it('shows the sections in a rail and the rows of the first beside it', () => {
    const wrapper = sidebar()
    expect(wrapper.findAll('nav li').map(item => item.text())).toEqual([
      expect.stringContaining('Analyze'),
      expect.stringContaining('Protect'),
    ])
    expect(rows(wrapper)).toEqual(['Overview', 'Reports'])
  })

  it('shows the section of the selected row, and another when one is chosen', async () => {
    const wrapper = sidebar({ modelValue: 'rules' })
    expect(rows(wrapper)).toEqual(['Rules'])
    await wrapper.findAll('nav li button')[0]!.trigger('click')
    expect(wrapper.emitted('update:section')![0]).toEqual(['Analyze'])
  })

  it('folds to the rail, whose sections then open their rows in a menu', async () => {
    const wrapper = sidebar()
    await wrapper.get('button[aria-label="Collapse sidebar"]').trigger('click')
    expect(wrapper.emitted('update:collapsed')![0]).toEqual([true])
    await wrapper.setProps({ collapsed: true })
    expect(wrapper.get('aside > div').attributes('inert')).toBeDefined()
    expect(wrapper.get('aside > div').attributes('style')).toContain('width: 0px')
    expect(wrapper.get('nav li button').attributes('aria-haspopup')).toBe('menu')
    expect(wrapper.get('button[aria-label="Expand sidebar"]').attributes('aria-expanded')).toBe('false')
  })

  it('is one list without sections, and a rail of icons when folded', async () => {
    const wrapper = sidebar({ sections: undefined, items: sections[0]!.items, collapsed: true })
    expect(wrapper.find('nav').exists()).toBe(false)
    expect(wrapper.get('aside > div').attributes('inert')).toBeUndefined()
    expect(wrapper.get('aside > div').attributes('style')).toContain('width: 3.375rem')
    await wrapper.setProps({ size: 'lg' })
    expect(wrapper.get('aside > div').attributes('style')).toContain('width: 3.75rem')
  })

  it('has who is signed in as a row without a rail, and as an avatar when folded', async () => {
    const wrapper = sidebar({
      sections: undefined,
      items: sections[0]!.items,
      account: {
        name: 'Ada Lovelace',
        description: 'ada@example.com',
        items: [
          { title: 'Sign out' },
        ],
      },
    })
    expect(wrapper.get('button[aria-label="Account: Ada Lovelace"]').text()).toContain('ada@example.com')
    await wrapper.setProps({ collapsed: true })
    expect(wrapper.get('button[aria-label="Account: Ada Lovelace"]').text()).not.toContain('ada@example.com')
  })

  it('marks the current row as a navigation drawer does', () => {
    const wrapper = sidebar({ sections: undefined, items: sections[0]!.items, modelValue: 'overview' })
    const current = wrapper.get('[data-active]')
    expect(current.classes()).toEqual(expect.arrayContaining(['current:bg-tone-container', 'current:text-on-tone-container', 'text-on-surface-variant']))
  })

  it('stays open when it cannot fold', () => {
    const wrapper = sidebar({ collapsible: false, collapsed: true })
    expect(wrapper.find('button[aria-label$="sidebar"]').exists()).toBe(false)
    expect(wrapper.get('aside > div').attributes('style')).toContain('width: 16rem')
  })

  it('reaches the parts of its rail and its rows through ui, under their prefixes', () => {
    const wrapper = sidebar({
      ui: {
        rail: 'border-e',
        railPlace: 'rail-place',
        railIndicator: '[--mz-icon-size:1.125rem]',
        railLabel: 'text-xs',
        railIcon: 'rail-icon',
        listItemTitle: 'row-title',
        listItemIcon: 'row-icon',
        headerContent: 'header-content',
      },
    })
    expect(wrapper.get('nav').classes()).toContain('border-e')
    expect(wrapper.get('nav li').classes()).toContain('rail-place')
    expect(wrapper.get('nav li [data-mz-indicator]').classes()).toContain('[--mz-icon-size:1.125rem]')
    expect(wrapper.get('nav li button > span:last-child').classes()).toContain('text-xs')
    expect(wrapper.get('nav li [data-mz-icon]').classes()).toContain('rail-icon')
    expect(wrapper.findAll('aside > div ul li [id$="-title"]').every(title => title.classes().includes('row-title'))).toBe(true)
    expect(wrapper.get('aside > div ul li [data-mz-icon]').classes()).toContain('row-icon')
  })

  it('leaves a row\'s own ui after the list\'s', () => {
    const wrapper = mount(MList, {
      props: {
        ui: { itemTitle: 'font-medium' },
      },
      slots: {
        default: () => [
          h(MListItem, {
            title: 'A',
            ui: { title: 'font-bold' },
          }),
          h(MListItem, { title: 'B' }),
        ],
      },
      ...withMuz(),
    })
    const titles = wrapper.findAll('[id$="-title"]')
    expect(titles[0]!.classes()).toContain('font-bold')
    expect(titles[0]!.classes()).not.toContain('font-medium')
    expect(titles[1]!.classes()).toContain('font-medium')
  })
})

describe('mListGroup collapsible', () => {
  const group = (props = {}, model?: string) => mount(MList, {
    props: model === undefined
      ? {}
      : { modelValue: model },
    slots: {
      default: () => h(MListGroup, {
        label: 'Reports',
        collapsible: true,
        items: [
          { title: 'Revenue', value: 'revenue' },
        ],
        ...props,
      }),
    },
    ...withMuz(),
    attachTo: document.body,
  })

  it('folds its rows with the heading, which is a button', async () => {
    const wrapper = group()
    const heading = wrapper.get('button[aria-expanded]')
    expect(heading.text()).toContain('Reports')
    expect(heading.attributes('aria-expanded')).toBe('true')
    await heading.trigger('click')
    expect(heading.attributes('aria-expanded')).toBe('false')
  })

  it('starts closed with open false, unless the current row is inside', () => {
    expect(group({ open: false }).get('button[aria-expanded]').attributes('aria-expanded')).toBe('false')
    expect(group({ open: false }, 'revenue').get('button[aria-expanded]').attributes('aria-expanded')).toBe('true')
  })

  it('is a plain heading without collapsible, and in a rail', () => {
    expect(group({ collapsible: false }).find('button[aria-expanded]').exists()).toBe(false)
    const rail = mount(MList, {
      props: { rail: true },
      slots: {
        default: () => h(MListGroup, { label: 'Reports', collapsible: true }, () => h(MListItem, { title: 'Revenue', icon: 'payments' })),
      },
      ...withMuz(),
    })
    expect(rail.find('button[aria-expanded]').exists()).toBe(false)
  })
})
