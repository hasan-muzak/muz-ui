import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MCard, MCategoryBar } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const items = [
  { label: 'Photos', value: 40 },
  { label: 'Apps', value: 30, color: 'error' as const },
  { label: 'Mail', value: 10 },
  { label: 'Music', value: 0 },
]

function create(props = {}, options = {}) {
  return mount(MCategoryBar, {
    props: { items, disableAnimation: true, ...props },
    ...withMuz(options),
  })
}
const parts = (wrapper: ReturnType<typeof create>) => wrapper.findAll('[data-part]').map(part => part.element as HTMLElement)
const grow = (wrapper: ReturnType<typeof create>) => wrapper.findAll('ul[role=list] > li').map(li => (li.element as HTMLElement).style.flexGrow)

describe('mCategoryBar', () => {
  it('splits the bar by value, skipping parts of nothing, and reads each with its share', () => {
    const wrapper = create()
    expect(grow(wrapper)).toEqual(['40', '30', '10'])
    expect(parts(wrapper).map(part => part.textContent)).toEqual([
      'Photos: 40, 50%',
      'Apps: 30, 38%',
      'Mail: 10, 13%',
    ])
    // The charts' colours in order, or the item's own.
    expect(parts(wrapper).map(part => part.style.getPropertyValue('--mz-series'))).toEqual([
      'var(--mz-chart-1)',
      'var(--mz-chart-error)',
      'var(--mz-chart-3)',
    ])
  })

  it('leaves the rest of max empty, or makes it a part with a name', () => {
    const track = create({ max: 160 })
    expect(grow(track)).toEqual(['40', '30', '10', '80'])
    expect(parts(track)).toHaveLength(3)
    expect(track.find('ul > li[aria-hidden=true]').exists()).toBe(true)
    expect(parts(track)[0]!.textContent).toBe('Photos: 40, 25%')

    const named = create({ max: 160, restLabel: 'Free', legend: true })
    expect(parts(named).map(part => part.textContent)).toContain('Free: 80, 50%')
    expect(named.findAll('[aria-hidden=true] li').map(li => li.text())).toContain('Free50%')

    // A max below the sum is not taken: the parts are never cut off.
    expect(grow(create({ max: 10 }))).toEqual(['40', '30', '10'])
  })

  it('points a marker at a value, and says it in its name', () => {
    const wrapper = create({
      max: 200,
      marker: { value: 150, label: 'Limit' },
    })
    const marker = wrapper.get('[role=img]')
    expect((marker.element as HTMLElement).style.insetInlineStart).toBe('75%')
    expect(marker.attributes('aria-label')).toBe('Limit: 150')
    // Never past the ends.
    expect((create({
      marker: { value: 500 },
    }).get('[role=img]').element as HTMLElement).style.insetInlineStart).toBe('100%')
  })

  it('shows a legend with values and shares, and ticks at the ends of the parts', () => {
    const wrapper = create({ legend: true, legendValue: 'both', ticks: true })
    const legend = wrapper.findAll('[aria-hidden=true] li')
    expect(legend.map(li => li.findAll('span, bdi').map(node => node.text()).filter(Boolean))).toEqual([
      ['Photos', '40', '50%'],
      ['Apps', '30', '38%'],
      ['Mail', '10', '13%'],
      ['Music', '0', '0%'],
    ])
    const ticks = wrapper.findAll('[data-edge], div[aria-hidden=true] > span')
    expect([
      ...new Set(ticks.map(tick => tick.text())),
    ]).toEqual(['0', '40', '70', '80'])
    expect(wrapper.get('[data-edge=start]').text()).toBe('0')
    expect(wrapper.get('[data-edge=end]').text()).toBe('80')
    expect(create({
      ticks: [0, 50],
    }).findAll('div[aria-hidden=true] > span').map(tick => tick.text())).toEqual(['0', '50'])
  })

  it('writes values with format, the ticks as on an axis', () => {
    const wrapper = create({
      ticks: true,
      format: (value: number, place: string) => place === 'axis'
        ? `${value}`
        : `${value} GB`,
    })
    expect(parts(wrapper)[0]!.textContent).toBe('Photos: 40 GB, 50%')
    expect(wrapper.get('[data-edge=end]').text()).toBe('80')
  })

  it('steps the others back while one is pointed at, here or in the legend', async () => {
    const wrapper = create({ legend: true })
    await wrapper.findAll('[data-part]')[1]!.trigger('pointerenter')
    expect(wrapper.emitted('update:active')![0]).toEqual(['Apps'])
    await wrapper.setProps({ active: 'Apps' })
    expect(parts(wrapper).map(part => part.hasAttribute('data-dim'))).toEqual([true, false, true])
    await wrapper.findAll('[aria-hidden=true] li')[0]!.trigger('pointerenter')
    expect(wrapper.emitted('update:active')!.at(-1)).toEqual(['Photos'])
  })

  it('is one tab stop, moved with the arrow keys, and opens the tooltip of the part it is on', async () => {
    const wrapper = create({ max: 100, restLabel: 'Free' })
    expect(parts(wrapper).map(part => part.tabIndex)).toEqual([0, -1, -1, -1])
    parts(wrapper)[0]!.focus()
    await wrapper.get('ul').trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(parts(wrapper)[1])
    expect(parts(wrapper).map(part => part.tabIndex)).toEqual([-1, 0, -1, -1])
    await wrapper.get('ul').trigger('keydown', { key: 'End' })
    expect(document.activeElement).toBe(parts(wrapper)[3])
    await wrapper.get('ul').trigger('keydown', { key: 'Home' })
    expect(document.activeElement).toBe(parts(wrapper)[0])
    await vi.waitFor(() => expect(document.querySelector('[role=tooltip]')?.textContent).toContain('Photos'))
  })

  it('opens a tooltip with the name, value and share on hover', async () => {
    const wrapper = create({
      ui: { tooltip: 'x-tip', tipValue: 'x-value' },
    })
    const part = parts(wrapper)[2]!
    part.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }))
    await settle()
    part.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', bubbles: true }))
    await vi.waitFor(() => expect(document.querySelector('.x-tip')).not.toBeNull())
    expect(document.querySelector('.x-tip')!.textContent).toContain('Mail')
    expect(document.querySelector('.x-value')!.textContent).toBe('10')
  })

  it('has a skeleton while loading, and an empty bar without values', () => {
    const loading = create({
      items: [],
      loading: true,
      ui: { skeleton: 'x-skeleton', skeletonBar: 'x-bar' },
    })
    expect(loading.attributes('aria-busy')).toBe('true')
    expect(loading.get('.x-skeleton').find('.x-bar').exists()).toBe(true)
    expect(loading.find('[data-part]').exists()).toBe(false)

    const empty = create({ items: null, emptyText: 'Nothing yet' })
    expect(empty.text()).toBe('Nothing yet')
    expect(empty.attributes('data-empty')).toBe('')
    expect(grow(empty)).toEqual(['1'])
    expect(create({
      items: [
        { label: 'A', value: 0 },
      ],
    }).text()).toBe('No data')
  })

  it('takes ui per part, and an item\'s own ui wins over the bar\'s', () => {
    const wrapper = create({
      legend: true,
      marker: { value: 20 },
      ticks: true,
      items: [
        {
          label: 'A',
          value: 1,
          ui: { part: 'x-own', legendName: 'font-bold' },
        },
        { label: 'B', value: 1 },
      ],
      ui: {
        root: 'x-root',
        bar: 'h-6',
        part: 'x-part',
        markerTrack: 'x-track',
        marker: 'x-marker',
        markerIcon: 'x-icon',
        ticks: 'x-ticks',
        tick: 'x-tick',
        legend: 'x-legend',
        legendItem: 'x-item',
        swatch: 'x-swatch',
        legendName: 'font-normal',
        legendShare: 'x-share',
      },
    })
    expect(wrapper.classes()).toContain('x-root')
    expect(wrapper.get('ul').classes()).toContain('h-6')
    expect(wrapper.get('ul').classes()).not.toContain('h-2')
    expect(parts(wrapper)[0]!.className).toContain('x-own')
    expect(wrapper.findAll('.x-part')).toHaveLength(2)
    expect(wrapper.get('.x-track .x-marker .x-icon').element.tagName).toBe('svg')
    expect(wrapper.findAll('.x-ticks .x-tick').length).toBeGreaterThan(1)
    expect(wrapper.findAll('.x-legend .x-item .x-swatch')).toHaveLength(2)
    expect(wrapper.findAll('.x-share')).toHaveLength(2)
    const names = wrapper.findAll('.x-item > span:nth-child(2)')
    expect(names[0]!.classes()).toContain('font-bold')
    expect(names[0]!.classes()).not.toContain('font-normal')
    expect(names[1]!.classes()).toContain('font-normal')
  })

  it('is as large as its size, or its card\'s, in both themes', () => {
    for (const theme of ['material', 'normal']) {
      const heights = (['xs', 'sm', 'md', 'lg', 'xl'] as const).map(size => create({ size }, { theme }).get('ul').classes().find(cls => cls.startsWith('h-')))
      expect(heights).toEqual(['h-1', 'h-1.5', 'h-2', 'h-3', 'h-4'])
    }
    const inCard = mount(MCard, {
      props: { size: 'lg', title: 'Storage' },
      slots: {
        default: () => h(MCategoryBar, { items }),
      },
      ...withMuz(),
    })
    expect(inCard.get('ul').classes()).toContain('h-3')
  })

  it('takes defaults from the provider', () => {
    const wrapper = create({}, {
      defaults: {
        MCategoryBar: { legend: true, legendValue: 'value', radius: 'none' },
      },
    })
    expect(wrapper.get('ul').classes()).toContain('rounded-none')
    expect(wrapper.findAll('[aria-hidden=true] li bdi').map(value => value.text())).toEqual(['40', '30', '10', '0'])
  })

  it('renders on the server', async () => {
    const app = createSSRApp({
      render: () => h(MCategoryBar, {
        items,
        max: 100,
        marker: { value: 50 },
        legend: true,
        ticks: true,
      }),
    })
    app.use(createMuz({ syncRoot: false }))
    const html = await renderToString(app)
    expect(html).toContain('Photos: 40, 40%')
    expect(html).toContain('inset-inline-start:50%')
  })
})
