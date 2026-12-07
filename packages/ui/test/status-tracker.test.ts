import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MStatusTracker } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const items = [
  { status: 'operational', date: 'Dec 4' },
  { status: 'degraded', date: 'Dec 5', label: '12 min degraded' },
  { status: 'down', date: 'Dec 6', label: '1 incident' },
  { color: 'tertiary', label: 'Custom' },
  {},
] as const

function create(props: object = {}, options: object = {}) {
  return mount(MStatusTracker, {
    props: {
      items: [...items],
      disableAnimation: true,
      ...props,
    } as any,
    ...withMuz(options),
  })
}
const bars = (wrapper: ReturnType<typeof create>) => wrapper.findAll('[role=img]')
const bubble = () => document.querySelector<HTMLElement>('[data-reka-popper-content-wrapper] > [data-variant]')

describe('mStatusTracker', () => {
  it('draws a bar per item in the colour of its status, in both themes', () => {
    for (const theme of ['material', 'normal'] as const) {
      const wrapper = create({}, { theme })
      const found = bars(wrapper)
      expect(found).toHaveLength(5)
      expect(found.map(bar => bar.classes().find(cls => cls.startsWith('tone-')))).toEqual([
        'tone-success',
        'tone-warning',
        'tone-error',
        'tone-tertiary',
        'tone-neutral',
      ])
      expect(found.map(bar => bar.attributes('data-status'))).toEqual([
        'operational',
        'degraded',
        'down',
        'unknown',
        'unknown',
      ])
    }
  })

  it('names each bar: when, then what', () => {
    expect(bars(create()).map(bar => bar.attributes('aria-label'))).toEqual([
      'Dec 4: Operational',
      'Dec 5: 12 min degraded',
      'Dec 6: 1 incident',
      'Custom',
      'No data',
    ])
  })

  it('is one tab stop on the latest bar, and the arrow keys go from bar to bar', async () => {
    const wrapper = create()
    await settle()
    const found = bars(wrapper).map(bar => bar.element as HTMLElement)
    expect(found.filter(bar => bar.tabIndex === 0)).toEqual([found[4]])
    found[4]!.focus()
    found[4]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true }))
    await settle()
    expect(document.activeElement).toBe(found[3])
    found[3]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true }))
    await settle()
    expect(document.activeElement).toBe(found[0])
    expect(found.filter(bar => bar.tabIndex === 0)).toEqual([found[0]])
    expect(found[1]!.hasAttribute('data-dimmed')).toBe(true)
    expect(found[0]!.hasAttribute('data-dimmed')).toBe(false)
  })

  it('dims the other bars while one is pointed at or focused', async () => {
    const wrapper = create()
    const found = bars(wrapper)
    await found[1]!.trigger('pointerenter')
    expect(found.map(bar => bar.attributes('data-dimmed') !== undefined)).toEqual([true, false, true, true, true])
    await wrapper.get('[role=img]').element.parentElement!.dispatchEvent(new PointerEvent('pointerleave'))
    await wrapper.vm.$nextTick()
    expect(bars(wrapper).some(bar => bar.attributes('data-dimmed') !== undefined)).toBe(false)
  })

  it('shows a tooltip with the date and the label', async () => {
    const wrapper = create()
    const bar = bars(wrapper)[2]!.element
    bar.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }))
    await settle()
    bar.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', bubbles: true }))
    await vi.waitFor(() => expect(bubble()).not.toBeNull(), { timeout: 1000 })
    expect(bubble()!.textContent).toContain('Dec 6')
    expect(bubble()!.textContent).toContain('1 incident')
    expect(bubble()!.querySelector('[data-status=down]')).not.toBeNull()
  })

  it('has a header and captions, and names the group by its title', () => {
    const wrapper = create({
      title: 'API',
      summary: '99.9% uptime',
      start: '90 days ago',
      end: 'Today',
    })
    const title = wrapper.get(`#${wrapper.attributes('aria-labelledby')}`)
    expect(title.text()).toBe('API')
    expect(wrapper.text()).toContain('99.9% uptime')
    expect(wrapper.text()).toContain('90 days ago')
    expect(wrapper.text()).toContain('Today')
    expect(create().text()).toBe('')
  })

  it('has skeletons while loading, and says when there are none', () => {
    const loading = create({ items: [], loading: true, placeholderBars: 12 })
    expect(loading.attributes('aria-busy')).toBe('true')
    expect(loading.get('[aria-hidden=true]').element.children).toHaveLength(12)
    expect(bars(loading)).toHaveLength(0)
    const empty = create({ items: null, placeholderBars: 7, emptyText: 'Nothing yet' })
    expect(empty.text()).toBe('Nothing yet')
    expect(empty.findAll('span[aria-hidden=true]')).toHaveLength(7)
    // Bars that are there stay while more load.
    expect(bars(create({ loading: true }))).toHaveLength(5)
  })

  it('grows with its size, and takes defaults from the provider', () => {
    const height = (wrapper: ReturnType<typeof create>) => (wrapper.get('[role=img]').element.parentElement!.className.match(/\bh-\d+\b/) ?? [])[0]
    expect(height(create({ size: 'xs' }))).toBe('h-4')
    expect(height(create({ size: 'xl' }))).toBe('h-12')
    expect(height(create({}, {
      defaults: {
        MStatusTracker: { size: 'lg' },
      },
    }))).toBe('h-10')
    expect(bars(create({ radius: 'full' }))[0]!.classes()).toContain('rounded-pill')
  })

  it('reaches every part with ui, and a bar\'s own ui after it', async () => {
    const wrapper = create({
      title: 'T',
      summary: 'S',
      start: 'A',
      end: 'B',
      items: [
        {
          status: 'down',
          date: 'Dec 6',
          ui: { bar: 'x-own', tooltipArrow: 'x-own-arrow', dotLabel: 'x-own-label' },
        },
        { status: 'operational' },
      ],
      ui: {
        root: 'x-root',
        header: 'x-header',
        title: 'x-title',
        summary: 'x-summary',
        bars: 'x-bars',
        bar: 'x-bar',
        footer: 'x-footer',
        start: 'x-start',
        end: 'x-end',
        detailDate: 'x-date',
        tooltip: 'x-tooltip',
        dot: 'x-dot',
        dotLabel: 'x-dot-label',
      },
    })
    for (const cls of [
      'x-root',
      'x-header',
      'x-title',
      'x-summary',
      'x-bars',
      'x-footer',
      'x-start',
      'x-end',
    ])
      expect(wrapper.find(`.${cls}`).exists() || wrapper.classes().includes(cls), cls).toBe(true)
    expect(wrapper.findAll('.x-bar')).toHaveLength(2)
    expect(wrapper.findAll('.x-own')).toHaveLength(1)
    const bar = wrapper.get('.x-own').element
    bar.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }))
    await settle()
    bar.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', bubbles: true }))
    await vi.waitFor(() => expect(document.querySelector('.x-tooltip')).not.toBeNull(), { timeout: 1000 })
    expect(document.querySelector('.x-date')!.textContent).toBe('Dec 6')
    expect(document.querySelector('.x-dot')!.getAttribute('data-status')).toBe('down')
    const label = document.querySelector('.x-dot-label')!
    expect(label.classList.contains('x-own-label')).toBe(true)
    expect(label.textContent).toBe('Down')
  })

  it('reaches the skeletons while loading', () => {
    const wrapper = create({
      items: [],
      loading: true,
      placeholderBars: 2,
      ui: { skeleton: 'x-skeleton', skeletonBar: 'x-skeleton-bar' },
    })
    expect(wrapper.findAll('.x-skeleton')).toHaveLength(2)
    expect(wrapper.findAll('.x-skeleton-bar')).toHaveLength(2)
  })

  it('renders on the server', async () => {
    const app = createSSRApp({
      render: () => h(MStatusTracker, {
        items: [...items] as any,
        title: 'API',
      }),
    })
    app.use(createMuz())
    const html = await renderToString(app)
    expect(html).toContain('Dec 6: 1 incident')
    expect(html).toContain('tone-error')
  })
})
