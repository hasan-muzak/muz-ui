import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { MTestimonials } from '../src/runtime'
import { ssr } from './landing-utils'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const items = [
  {
    quote: 'It just works.',
    name: 'Ada Lovelace',
    role: 'CTO',
    company: 'Acme',
    rating: 4.5,
    metric: { value: '40%', label: 'lower costs' },
  },
  {
    quote: 'Shipped on day one.',
    name: 'Grace Hopper',
    handle: '@grace',
    platform: 'x',
    date: 'Mar 3, 2026',
    datetime: '2026-03-03',
  },
  { quote: 'Support is fast.', name: 'Mira Okafor' },
]

describe('mTestimonials', () => {
  it('is a figure per quote, with its author in the caption and stars read as a number', () => {
    const wrapper = mount(MTestimonials, {
      props: { items },
      ...withMuz(),
    })
    const first = wrapper.findAll('figure')[0]!
    expect(first.get('blockquote').text()).toBe('It just works.')
    expect(first.get('figcaption').text()).toContain('Ada Lovelace')
    expect(first.get('figcaption').text()).toContain('CTO, Acme')
    expect(first.get('[role="img"]').attributes('aria-label')).toBe('4.5 out of 5')
    expect(first.text()).toContain('40%')
  })

  it('shows a quote with a platform as a post', () => {
    const wrapper = mount(MTestimonials, {
      props: { items },
      ...withMuz(),
    })
    const post = wrapper.findAll('figure')[1]!
    expect(post.find('figcaption').exists()).toBe(false)
    expect(post.text()).toContain('@grace')
    expect(post.get('.sr-only').text()).toBe('Posted on X')
    expect(post.get('time').attributes('datetime')).toBe('2026-03-03')
  })

  it('moves the carousel with its buttons and makes the others inert', async () => {
    const wrapper = mount(MTestimonials, {
      props: { items, layout: 'carousel' },
      ...withMuz(),
    })
    const slides = () => wrapper.findAll('[aria-roledescription="slide"]')
    expect(slides()).toHaveLength(3)
    expect(slides()[0]!.attributes('aria-label')).toBe('1 of 3')
    expect(slides()[1]!.attributes('inert')).toBeDefined()
    await wrapper.get('button[aria-label="Next testimonial"]').trigger('click')
    await nextTick()
    expect(wrapper.emitted('update:current')![0]).toEqual([1])
    await wrapper.get('button[aria-label="Previous testimonial"]').trigger('click')
    await wrapper.get('button[aria-label="Previous testimonial"]').trigger('click')
    expect(wrapper.emitted('update:current')!.at(-1)).toEqual([2])
  })

  it('puts media beside one big quote', () => {
    const wrapper = mount(MTestimonials, {
      props: { items, layout: 'single' },
      slots: {
        media: () => h('video'),
      },
      ...withMuz(),
    })
    expect(wrapper.findAll('figure')).toHaveLength(1)
    expect(wrapper.get('figure').classes()).toContain('@3xl:grid')
    expect(wrapper.find('video').exists()).toBe(true)
  })

  it('deals the marquee into columns that stand still without animations', () => {
    const wrapper = mount(MTestimonials, {
      props: {
        items,
        layout: 'marquee',
        columns: 2,
        disableAnimation: true,
      },
      ...withMuz(),
    })
    const columns = wrapper.findAll('[data-mz-marquee]')
    expect(columns).toHaveLength(2)
    expect(columns[0]!.findAll('figure')).toHaveLength(2)
    expect(columns[0]!.attributes('data-still')).toBe('')
  })

  it('renders on the server in every layout', async () => {
    for (const layout of [
      'grid',
      'masonry',
      'single',
      'marquee',
      'carousel',
    ])
      expect(await ssr(MTestimonials, { items, layout })).toContain('Ada Lovelace')
  })
})
