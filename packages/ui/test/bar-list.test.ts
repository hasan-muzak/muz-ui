import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { MBarList, MCard } from '../src/runtime'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const items = [
  { label: 'Germany', value: 1_840 },
  { label: 'Türkiye', value: 920 },
  { label: 'Japan', value: 0 },
]

function create(props = {}, attrs = {}) {
  return mount(MBarList, {
    props: { items, disableAnimation: true, ...props },
    attrs,
    ...withMuz(),
  })
}
const widths = (wrapper: ReturnType<typeof create>) => wrapper.findAll('li [aria-hidden=true] > span').map(bar => (bar.element as HTMLElement).style.width)

describe('mBarList', () => {
  it('fills the bar of the largest, or shows shares of a total', () => {
    expect(widths(create())).toEqual(['100%', '50%', '0%'])
    expect(widths(create({ total: 3_680 }))).toEqual(['50%', '25%', '0%'])
    // Never past the end.
    expect(widths(create({ total: 1_000 }))[0]).toBe('100%')
  })
  it('writes values short, or with a format', () => {
    expect(create().findAll('bdi').map(value => value.text())).toEqual(['1.84K', '920', '0'])
    expect(create({
      format: (value: number) => `${value} req`,
    }).find('bdi').text()).toBe('1840 req')
  })
  it('makes rows buttons only with a listener, and links with href', async () => {
    expect(create().find('button').exists()).toBe(false)
    const selected: unknown[] = []
    const onSelect = (item: unknown) => selected.push(item)
    const wrapper = create({}, { onSelect })
    await wrapper.findAll('button')[1]!.trigger('click')
    expect(selected).toEqual([items[1]])
    const link = create({
      items: [
        { label: 'Docs', value: 3, href: '/docs' },
      ],
    })
    expect(link.get('a').attributes('href')).toBe('/docs')
    expect(link.get('a').attributes('data-pressable')).toBe('')
  })
  it('has skeletons while loading without rows, and says when there are none', () => {
    const loading = create({ items: [], loading: true, placeholderRows: 4 })
    expect(loading.findAll('li')).toHaveLength(4)
    expect(loading.attributes('aria-busy')).toBe('true')
    const empty = create({ items: null, emptyText: 'Nothing', placeholderRows: 2 })
    // Two empty rows keep the height; the icon above the text is decoration.
    expect(empty.findAll('li > [aria-hidden=true]')).toHaveLength(2)
    expect(empty.text()).toContain('Nothing')
    const plain = create({
      items: null,
      emptyText: 'Nothing',
      emptyIcon: false,
      placeholderRows: 2,
    })
    expect(plain.text()).toBe('Nothing')
  })
  it('takes the size of its card', () => {
    const wrapper = mount(MCard, {
      props: { title: 'Countries', size: 'lg' },
      slots: {
        default: () => h(MBarList, { items }),
      },
      ...withMuz(),
    })
    expect(wrapper.get('ul[role=list]').classes()).toContain('text-sm/5')
  })
})
