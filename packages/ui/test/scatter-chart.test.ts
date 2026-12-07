import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MScatterChart } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const SERVICES = [
  {
    name: 'API',
    team: 'Core',
    latency: 120,
    errors: 2,
    calls: 9000,
  },
  {
    name: 'Auth',
    team: 'Core',
    latency: 40,
    errors: 0.5,
    calls: 2250,
  },
  {
    name: 'Search',
    team: 'Growth',
    latency: 300,
    errors: 4,
    calls: 1000,
  },
  {
    name: 'Mail',
    team: 'Growth',
    latency: 80,
    errors: null,
    calls: 500,
  },
]

function chart(props: Record<string, unknown> = {}, muz = {}) {
  return mount(MScatterChart, {
    props: {
      data: SERVICES,
      x: 'latency',
      y: 'errors',
      name: 'name',
      label: 'Services',
      disableAnimation: true,
      ...props,
    },
    ...withMuz(muz),
  })
}
/** The points, in the order they are drawn. */
function points(wrapper: ReturnType<typeof chart>) {
  return wrapper.findAll('[data-mz-motion] span[style*="--mz-series"]')
    .filter(node => node.attributes('style')!.includes('width'))
}
function styleOf(node: { attributes: (name: string) => string | undefined }, key: string): string | undefined {
  return node.attributes('style')!.match(new RegExp(`(?:^|;)\\s*${key}:\\s*([^;]+)`))?.[1]?.trim()
}

describe('mScatterChart', () => {
  it('places each point by both values, and leaves out a point without one', () => {
    const wrapper = chart({ xMin: 0, xMax: 400, min: 0, max: 4 })
    const all = points(wrapper)
    expect(all).toHaveLength(3)
    const search = all.find(node => styleOf(node, 'left') === '75%')!
    expect(styleOf(search, 'bottom')).toBe('100%')
    const auth = all.find(node => styleOf(node, 'left') === '10%')!
    expect(styleOf(auth, 'bottom')).toBe('12.5%')
  })

  it('sizes bubbles by area, the largest at maxRadius', () => {
    const wrapper = chart({ size: 'calls', maxRadius: 20, minRadius: 2 })
    const widths = points(wrapper).map(node => styleOf(node, 'width'))
    // 9000 → 20, 2250 is a quarter of the area → 10, 1000 → 20 × √(1/9) ≈ 6.67. Large ones first.
    expect(widths).toEqual(['40px', '20px', '13.34px'])
  })

  it('draws points without size at minRadius', () => {
    expect(points(chart({ minRadius: 5 })).map(node => styleOf(node, 'width'))).toEqual(['10px', '10px', '10px'])
  })

  it('is read with the keys from the least x, and says the point', async () => {
    const wrapper = chart({
      size: 'calls',
      xLabel: 'Latency',
      yLabel: 'Errors',
      sizeLabel: 'Calls',
    })
    const plot = wrapper.get('[role=slider]')
    expect(plot.attributes('aria-label')).toBe('Services')
    await plot.trigger('keydown', { key: 'Home' })
    await settle()
    expect(plot.attributes('aria-valuetext')).toBe('Auth: Latency 40, Errors 0.5, Calls 2,250')
    expect(document.body.textContent).toContain('2,250')
    await plot.trigger('keydown', { key: 'ArrowRight' })
    expect(plot.attributes('aria-valuetext')).toBe('API: Latency 120, Errors 2, Calls 9,000')
    expect(wrapper.emitted('update:active')!.at(-1)).toEqual([1])
    await plot.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('select')).toEqual([
      [
        {
          index: 1,
          row: SERVICES[0],
          series: 'errors',
          x: 120,
          y: 2,
          size: 9000,
        },
      ],
    ])
  })

  it('points at the nearest point under the pointer, and at none far from all', async () => {
    const wrapper = chart({ xMin: 0, xMax: 400, min: 0, max: 4 })
    const plot = wrapper.get('[role=slider]')
    plot.element.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      right: 400,
      bottom: 200,
      width: 400,
      height: 200,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    })
    // Search is at 75% across and at the top: (300, 0).
    await plot.trigger('pointermove', { clientX: 303, clientY: 4, pointerType: 'mouse' })
    expect(wrapper.emitted('update:active')!.at(-1)).toEqual([2])
    expect(document.body.textContent).toContain('Search')
    await plot.trigger('pointermove', { clientX: 200, clientY: 20, pointerType: 'mouse' })
    expect(wrapper.emitted('update:active')!.at(-1)).toEqual([null])
  })

  it('dims the other points and crosses the one that is pointed at', async () => {
    const wrapper = chart({ active: 0 })
    await settle()
    const all = points(wrapper)
    expect(all.filter(node => node.classes().includes('opacity-40'))).toHaveLength(2)
    expect(all.filter(node => node.attributes('data-active') !== undefined)).toHaveLength(1)
    expect(wrapper.findAll('.border-dashed')).toHaveLength(2)
  })

  it('makes a series of each group, which the legend hides', async () => {
    const wrapper = chart({
      groupBy: 'team',
      series: [
        { key: 'Growth', color: 'error' },
      ],
    })
    const legend = wrapper.findAll('button[aria-pressed]')
    expect(legend.map(node => node.text())).toEqual(['Growth', 'Core'])
    const colours = points(wrapper).map(node => styleOf(node, '--mz-series'))
    expect(colours).toContain('var(--mz-chart-error)')
    expect(colours).toContain('var(--mz-chart-2)')
    await legend[0]!.trigger('click')
    expect(wrapper.emitted('update:hidden')).toEqual([
      [
        ['Growth'],
      ],
    ])
    await wrapper.setProps({
      hidden: ['Growth'],
    })
    expect(points(wrapper)).toHaveLength(2)
    const plot = wrapper.get('[role=slider]')
    await plot.trigger('keydown', { key: 'End' })
    expect(plot.attributes('aria-valuetext')).toBe('API · Core: Latency 120, Errors 2')
  })

  it('writes the values with their formats and puts the titles at the axes', () => {
    const wrapper = chart({
      xFormat: { style: 'unit', unit: 'millisecond' },
      format: (value: number) => `${value} %`,
      xLabel: 'Latency',
      yLabel: 'Error rate',
      active: 0,
    })
    const text = wrapper.text()
    expect(text).toContain('Latency')
    expect(text).toContain('Error rate')
    expect(text).toMatch(/\d+ ms/)
    expect(text).toContain('%')
  })

  it('draws reference lines at a value of either axis', () => {
    const wrapper = chart({
      xMin: 0,
      xMax: 400,
      min: 0,
      max: 4,
      references: [
        { y: 1, label: 'Budget' },
        { x: 200 },
      ],
    })
    expect(wrapper.text()).toContain('Budget')
    const lines = wrapper.findAll('.border-dashed')
    expect(lines.map(node => styleOf(node, 'bottom') ?? styleOf(node, 'left'))).toEqual(['25%', '50%'])
  })

  it('says that there is nothing, and nothing while loading', () => {
    expect(chart({ data: [] }).text()).toBe('No data')
    expect(chart({ data: null, loading: true }).text()).toBe('')
    expect(chart({ data: [], emptyText: 'Nothing yet' }).text()).toBe('Nothing yet')
  })

  it('takes defaults from the provider, and the look of both themes', () => {
    for (const theme of ['material', 'normal'] as const) {
      const wrapper = chart({}, {
        theme,
        defaults: {
          MScatterChart: { minRadius: 7 },
        },
      })
      expect(points(wrapper).map(node => styleOf(node, 'width'))).toEqual(['14px', '14px', '14px'])
      expect(wrapper.get('figure').classes()).toContain('text-on-surface')
    }
  })

  it('takes classes per part', () => {
    const wrapper = chart({
      groupBy: 'team',
      ui: {
        point: 'z-point',
        plot: 'z-plot',
        grid: 'z-grid',
        legendItem: 'z-item',
        tick: 'z-tick',
        axisTitle: 'z-title',
      },
      xLabel: 'Latency',
    })
    expect(wrapper.findAll('.z-point')).toHaveLength(3)
    expect(wrapper.get('.z-plot').attributes('role')).toBe('slider')
    expect(wrapper.findAll('.z-grid').length).toBeGreaterThan(4)
    expect(wrapper.findAll('.z-item')).toHaveLength(2)
    expect(wrapper.findAll('.z-tick').length).toBeGreaterThan(3)
    expect(wrapper.get('.z-title').text()).toBe('Latency')
  })

  it('renders the same on the server and hydrates without warnings', async () => {
    const component = {
      render: () => h(MScatterChart, {
        data: SERVICES,
        x: 'latency',
        y: 'errors',
        size: 'calls',
        label: 'Services',
      }),
    }
    const server = createSSRApp(component)
    server.use(createMuz())
    const html = await renderToString(server)
    expect(html).toContain('role="slider"')
    expect(html).toMatch(/width: ?48px/)
    const root = document.createElement('div')
    root.innerHTML = html
    document.body.append(root)
    const app = createSSRApp(component)
    app.use(createMuz({ syncRoot: false }))
    const warnings: unknown[] = []
    app.config.warnHandler = message => warnings.push(message)
    app.mount(root)
    await settle()
    expect(warnings).toEqual([])
    app.unmount()
    root.remove()
  })
})
