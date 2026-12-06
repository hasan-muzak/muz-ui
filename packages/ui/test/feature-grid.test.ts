import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { MFeatureGrid } from '../src/runtime'
import { ssr } from './landing-utils'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const items = [
  {
    title: 'Fast',
    description: 'From the nearest region.',
    icon: 'bolt',
    label: 'Speed',
    link: { label: 'Benchmarks', href: '/bench' },
  },
  {
    title: 'Private',
    description: 'Keys stay yours.',
    colSpan: 2 as const,
    rowSpan: 2 as const,
    featured: true,
  },
  { title: 'Steady', image: '/steady.png', imageAlt: 'A graph' },
]

describe('mFeatureGrid', () => {
  it('is a list of features, each titled one level below the block', () => {
    const wrapper = mount(MFeatureGrid, {
      props: { items, title: 'Features' },
      ...withMuz(),
    })
    expect(wrapper.get('h2').text()).toBe('Features')
    expect(wrapper.findAll('ul[role="list"] > li')).toHaveLength(3)
    expect(wrapper.findAll('h3').map(h => h.text())).toEqual(['Fast', 'Private', 'Steady'])
    expect(wrapper.get('a[href="/bench"]').text()).toContain('Benchmarks')
    expect(wrapper.get('img').attributes('alt')).toBe('A graph')
  })

  it('runs the title into the description with inline', () => {
    const wrapper = mount(MFeatureGrid, {
      props: {
        items: [items[0]!],
        inline: true,
      },
      ...withMuz(),
    })
    const text = wrapper.get('h3').element.parentElement!
    expect(text.textContent!.replace(/\s+/g, ' ').trim()).toBe('Fast From the nearest region.')
  })

  it('spans cells only in bento, and never more columns than there are', () => {
    const grid = mount(MFeatureGrid, {
      props: { items },
      ...withMuz(),
    })
    expect(grid.findAll('li')[1]!.classes()).not.toContain('@2xl:row-span-2')
    const bento = mount(MFeatureGrid, {
      props: { items, layout: 'bento', columns: 2 },
      ...withMuz(),
    })
    const cell = bento.findAll('li')[1]!
    expect(cell.classes()).toContain('@2xl:col-span-2')
    expect(cell.classes()).toContain('@2xl:row-span-2')
    expect(cell.classes()).not.toContain('@4xl:col-span-3')
  })

  it('makes a featured cell dark, and light in the dark band', () => {
    const lined = mount(MFeatureGrid, {
      props: { items },
      ...withMuz(),
    })
    expect(lined.findAll('li')[1]!.attributes('data-mz-scheme')).toBe('dark')
    const contrast = mount(MFeatureGrid, {
      props: { items, look: 'contrast' },
      ...withMuz(),
    })
    expect(contrast.findAll('li')[1]!.attributes('data-mz-scheme')).toBe('light')
  })

  it('leaves no empty box for an item the media slot draws nothing for', () => {
    const wrapper = mount(MFeatureGrid, {
      props: {
        items: [
          { title: 'A' },
          { title: 'B' },
        ],
      },
      slots: {
        media: ({ index }: { index: number }) => index === 0
          ? h('canvas')
          : null,
      },
      ...withMuz(),
    })
    expect(wrapper.findAll('[data-mz-media]')).toHaveLength(1)
  })

  it('renders on the server in every layout', async () => {
    for (const layout of ['grid', 'bento', 'rows', 'list'])
      expect(await ssr(MFeatureGrid, { items, layout })).toContain('Private')
  })
})
