import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { MButton, MEmptyState, MTable } from '../src/runtime'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

describe('mEmptyState', () => {
  it('says what is missing and what to do, below a picture screen readers skip', () => {
    const wrapper = mount(MEmptyState, {
      props: { title: 'No files found', description: 'Try other words.' },
      slots: {
        actions: () => h(MButton, null, () => 'Clear search'),
        default: () => h('a', { href: '/docs' }, 'Read the docs'),
      },
      ...withMuz(),
    })
    expect(wrapper.get('p').text()).toBe('No files found')
    expect(wrapper.text()).toContain('Try other words.')
    expect(wrapper.get('button').text()).toBe('Clear search')
    expect(wrapper.get('a').text()).toBe('Read the docs')
    const art = wrapper.get('[aria-hidden="true"]')
    expect(art.findAll('[data-mz-icon]')).toHaveLength(1)
    expect(wrapper.find('[aria-busy]').exists()).toBe(false)
  })

  it('makes the title a heading when asked, and leaves the picture out with no scene', () => {
    const wrapper = mount(MEmptyState, {
      props: { title: 'Deploy your first project', level: 2, scene: 'none' },
      ...withMuz(),
    })
    expect(wrapper.get('h2').text()).toBe('Deploy your first project')
    expect(wrapper.find('[aria-hidden="true"]').exists()).toBe(false)
  })

  it('puts icons and people around the middle, eight at most', () => {
    const wrapper = mount(MEmptyState, {
      props: {
        orbit: [
          'folder',
          'image',
          { name: 'Ada Lovelace' },
          'a',
          'b',
          'c',
          'd',
          'e',
          'f',
          'g',
        ],
      },
      ...withMuz(),
    })
    const art = wrapper.get('[aria-hidden="true"]')
    // The tile in the middle, and seven icons around it.
    expect(art.findAll('[data-mz-icon]')).toHaveLength(8)
    expect(art.text()).toContain('AL')
    const satellites = art.findAll('[style*="--x"]')
    expect(satellites).toHaveLength(8)
    expect(satellites[0]!.attributes('style')).toContain('opacity: 1')
    expect(satellites[7]!.attributes('style')).toContain('opacity: 0.6')
  })

  it('draws rows of which one stands out, or the bars of a chart', () => {
    const list = mount(MEmptyState, {
      props: { scene: 'list', icon: 'group' },
      ...withMuz(),
    })
    expect(list.findAll('[data-lit]')).toHaveLength(1)
    expect(list.get('[data-lit]').find('[data-mz-icon]').exists()).toBe(true)

    const chart = mount(MEmptyState, {
      props: { scene: 'chart' },
      ...withMuz(),
    })
    expect(chart.findAll('[style*="--h"]')).toHaveLength(7)
    expect(chart.findAll('[data-lit]')).toHaveLength(1)
  })

  it('sends waves out while loading, but not without animations', () => {
    const wrapper = mount(MEmptyState, {
      props: { loading: true },
      ...withMuz(),
    })
    expect(wrapper.find('[aria-busy="true"]').exists()).toBe(true)
    expect(wrapper.findAll('.animate-empty-wave')).toHaveLength(2)

    const still = mount(MEmptyState, {
      props: { loading: true, disableAnimation: true },
      ...withMuz(),
    })
    expect(still.find('.animate-empty-wave').exists()).toBe(false)
  })

  it('takes an illustration of your own, or a scene inside the rings', () => {
    const own = mount(MEmptyState, {
      props: { title: 'Nothing' },
      slots: {
        illustration: () => h('svg', { class: 'mine' }),
      },
      ...withMuz(),
    })
    expect(own.find('svg.mine').exists()).toBe(true)
    expect(own.find('[aria-hidden="true"]').exists()).toBe(false)

    const scene = mount(MEmptyState, {
      props: { scene: 'none' },
      slots: {
        scene: () => h('span', { class: 'mine' }),
      },
      ...withMuz(),
    })
    expect(scene.get('[aria-hidden="true"]').find('.mine').exists()).toBe(true)
  })

  it('is what a table without rows shows', () => {
    const wrapper = mount(MTable, {
      props: {
        rows: [],
        columns: [
          { key: 'name', label: 'Name' },
        ],
        label: 'Members',
        emptyText: 'No members yet',
      },
      ...withMuz(),
    })
    expect(wrapper.get('td p').text()).toBe('No members yet')
  })
})
