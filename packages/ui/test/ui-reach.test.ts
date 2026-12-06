import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { MList, MListItem, MSidebar } from '../src/runtime'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const sections = [
  {
    label: 'Analyze',
    icon: 'monitoring',
    items: [
      { title: 'Overview', icon: 'home', value: 'overview' },
      {
        title: 'Reports',
        icon: 'bar_chart',
        value: 'reports',
        badge: 2,
      },
    ],
  },
  {
    label: 'Protect',
    icon: 'shield',
    badge: 3,
    items: [
      { title: 'Rules', value: 'rules' },
    ],
  },
]

/** Every element that carries `cls`. */
function all(root: Element, cls: string) {
  return [
    ...root.querySelectorAll(`.${cls}`),
  ]
}

describe('ui reaches the parts of the components inside', () => {
  it('sidebar: rail, its places, icons, labels and badges, and the rows of the list', () => {
    const wrapper = mount(MSidebar, {
      props: {
        sections,
        account: { name: 'Ada Lovelace' },
        ui: {
          rail: 'z-rail',
          railPlace: 'z-place',
          railItem: 'z-item',
          railIcon: 'z-icon',
          railLabel: 'z-label',
          railBadge: 'z-badge',
          listItemTitle: 'z-title',
          listItemIcon: 'z-row-icon',
          toggleIcon: 'z-toggle-icon',
        },
      },
      ...withMuz(),
      attachTo: document.body,
    })
    const el = wrapper.element
    expect(all(el, 'z-rail')).toHaveLength(1)
    expect(all(el, 'z-rail')[0]!.tagName).toBe('NAV')
    expect(all(el, 'z-place').length).toBeGreaterThanOrEqual(2)
    expect(all(el, 'z-place')[0]!.tagName).toBe('LI')
    expect(all(el, 'z-item').length).toBeGreaterThanOrEqual(2)
    // The rail's icons, and nothing else: not the rows' icons.
    const icons = all(el, 'z-icon')
    expect(icons.length).toBe(sections.length)
    expect(icons.every(icon => icon.hasAttribute('data-mz-icon'))).toBe(true)
    expect(all(el, 'z-label').map(label => label.textContent)).toEqual(['Analyze', 'Protect'])
    expect(all(el, 'z-badge')).toHaveLength(1)
    expect(all(el, 'z-title').map(title => title.textContent?.trim())).toEqual(['Overview', 'Reports'])
    expect(all(el, 'z-row-icon')).toHaveLength(2)
    expect(all(el, 'z-toggle-icon')).toHaveLength(1)
    // Each class is on one element only, not on a wrapper and its child as well.
    for (const icon of icons)
      expect(icon.querySelector('.z-icon')).toBeNull()
  })

  it('a row\'s own ui wins a conflict over the list\'s', () => {
    const wrapper = mount(MList, {
      props: {
        ui: { itemTitle: 'text-sm font-bold' },
      },
      slots: {
        default: () => [
          h(MListItem, { title: 'A' }),
          h(MListItem, {
            title: 'B',
            ui: { title: 'text-lg' },
          }),
        ],
      },
      ...withMuz(),
    })
    const titles = wrapper.findAll('[data-mz-action] *').filter(node => ['A', 'B'].includes(node.text()) && node.element.children.length === 0)
    const a = titles.find(node => node.text() === 'A')!
    const b = titles.find(node => node.text() === 'B')!
    expect(a.classes()).toEqual(expect.arrayContaining(['text-sm', 'font-bold']))
    expect(b.classes()).toContain('text-lg')
    expect(b.classes()).not.toContain('text-sm')
    expect(b.classes()).toContain('font-bold')
  })

  it('a user class replaces the recipe\'s conflicting one', () => {
    const wrapper = mount(MSidebar, {
      props: {
        sections,
        ui: { railLabel: 'text-2xl' },
      },
      ...withMuz(),
    })
    const label = wrapper.findAll('span').find(node => node.text() === 'Analyze')!
    expect(label.classes()).toContain('text-2xl')
    expect(label.classes().filter(cls => /^text-(?:xs|sm|base|\[)/.test(cls))).toEqual([])
  })
})
