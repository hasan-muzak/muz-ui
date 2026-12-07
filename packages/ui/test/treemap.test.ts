import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MTreemap } from '../src/runtime'
import { fabTheme } from '../src/runtime/themes/fab'
import { squarify } from '../src/runtime/utils/treemap'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const data = [
  {
    label: 'runtime',
    children: [
      { label: 'components', value: 600 },
      { label: 'utils', value: 200 },
      { label: 'empty', value: 0 },
    ],
  },
  { label: 'docs', value: 150 },
  { label: 'test', value: 50, color: 'success' as const },
]

function create(props = {}, options = {}, slots = {}) {
  return mount(MTreemap, {
    props: {
      data,
      label: 'Files',
      disableAnimation: true,
      ...props,
    },
    slots,
    ...withMuz({ locale: 'en-US', ...options }),
  })
}
type Wrapper = ReturnType<typeof create>
const tiles = (wrapper: Wrapper) => wrapper.findAll('[data-leaf]')

describe('squarify', () => {
  it('fills the box with one box per value, as large as the value', () => {
    const values = [6, 6, 4, 3, 2, 2, 1]
    const boxes = squarify(values, 6, 4)
    expect(boxes).toHaveLength(7)
    boxes.forEach((box, index) => expect(box.w * box.h).toBeCloseTo(values[index]!))
    for (const box of boxes) {
      expect(box.x).toBeGreaterThanOrEqual(-1e-9)
      expect(box.y).toBeGreaterThanOrEqual(-1e-9)
      expect(box.x + box.w).toBeLessThanOrEqual(6 + 1e-9)
      expect(box.y + box.h).toBeLessThanOrEqual(4 + 1e-9)
    }
    // The paper's example: the first two are squares side by side.
    expect(boxes[0]).toMatchObject({ x: 0, y: 0, w: 3, h: 2 })
    expect(boxes[1]).toMatchObject({ x: 0, y: 2, w: 3, h: 2 })
  })

  it('gives nothing an empty box, and keeps the order', () => {
    const boxes = squarify([1, 0, -4, 3], 4, 1)
    expect(boxes[1]).toEqual({ x: 0, y: 0, w: 0, h: 0 })
    expect(boxes[2]).toEqual({ x: 0, y: 0, w: 0, h: 0 })
    expect(boxes[3]!.w * boxes[3]!.h).toBeCloseTo(3)
    expect(squarify([0, 0], 4, 1).every(box => box.w === 0)).toBe(true)
  })
})

describe('mTreemap', () => {
  it('draws a box for each item with a value, and groups with their name and total', () => {
    const wrapper = create()
    expect(tiles(wrapper).map(tile => tile.text())).toEqual([
      'docs150',
      'test50',
      'components600',
      'utils200',
    ])
    expect(wrapper.text()).toContain('runtime800')
    const styles = tiles(wrapper).map(tile => (tile.element as HTMLElement).style)
    // Children take their group's colour, the rest the charts' in turn or their own.
    expect(styles.map(style => style.getPropertyValue('--mz-series'))).toEqual([
      'var(--mz-chart-2)',
      'var(--mz-chart-success)',
      'var(--mz-chart-1)',
      'var(--mz-chart-1)',
    ])
    expect(Number.parseFloat(styles[2]!.width) * Number.parseFloat(styles[2]!.height)).toBeCloseTo(3 * Number.parseFloat(styles[3]!.width) * Number.parseFloat(styles[3]!.height), 0)
  })

  it('walks the boxes with the keys, says each, and chooses one with Enter', async () => {
    const chosen: unknown[] = []
    const wrapper = create({
      onSelect: (selection: unknown) => chosen.push(selection),
    })
    const plot = wrapper.get('[role="slider"]')
    await plot.trigger('keydown', { key: 'ArrowRight' })
    await settle()
    // In the order of the data, from the first after the last.
    expect(plot.attributes('aria-valuetext')).toBe('runtime, utils: 200, 20%')
    await plot.trigger('keydown', { key: 'ArrowLeft' })
    expect(plot.attributes('aria-valuetext')).toBe('runtime, components: 600, 60%')
    expect(wrapper.findAll('[data-dim]')).toHaveLength(3)
    await plot.trigger('keydown', { key: 'Enter' })
    expect(chosen).toEqual([
      { item: data[0]!.children![0], group: data[0] },
    ])
  })

  it('takes a format, and leaves out the values', () => {
    expect(tiles(create({
      format: { notation: 'compact' },
      data: [
        { label: 'a', value: 12000 },
      ],
    }))[0]!.text()).toBe('a12K')
    expect(tiles(create({ showValues: false }))[0]!.text()).toBe('docs')
  })

  it('stands in made-up boxes while loading, and says there is nothing without items', () => {
    const loading = create({ data: null, loading: true })
    expect(loading.findAll('[class*="before:bg-on-surface"]').length).toBeGreaterThan(3)
    expect(loading.text()).toBe('')
    expect(loading.attributes('aria-busy')).toBe('true')
    const empty = create({
      data: [
        { label: 'a', value: 0 },
      ],
      emptyText: 'Nothing yet',
    })
    expect(empty.text()).toBe('Nothing yet')
    expect(empty.attributes('data-empty')).toBe('')
  })

  it('reaches every part through ui', () => {
    const ui = {
      root: 'z-root',
      plot: 'z-plot',
      group: 'z-group',
      groupHeader: 'z-header',
      groupLabel: 'z-glabel',
      groupValue: 'z-gvalue',
      groupBody: 'z-body',
      tile: 'z-tile',
      tileBox: 'z-box',
      tileLabel: 'z-label',
      tileValue: 'z-value',
    }
    const wrapper = create({ ui })
    for (const name of Object.values(ui))
      expect(wrapper.element.matches(`.${name}`) || !!wrapper.element.querySelector(`.${name}`), name).toBe(true)
    const empty = create({
      data: [],
      ui: {
        ghost: 'z-ghost',
        empty: 'z-empty',
        emptyLabel: 'z-el',
        emptyText: 'z-et',
      },
    })
    for (const name of ['z-ghost', 'z-empty', 'z-el', 'z-et'])
      expect(!!empty.element.querySelector(`.${name}`), name).toBe(true)
  })

  it('takes the Fab look', () => {
    const wrapper = create({ data: [] }, {
      theme: 'fab',
      addons: [fabTheme],
    })
    expect(wrapper.find('[class*="before:bg-on-surface"]').classes()).toContain('before:bg-on-surface/10')
  })

  it('renders identical markup on the server and hydrates cleanly', async () => {
    const App = {
      render: () => h(MTreemap, { data, label: 'Files' }),
    }
    const server = createSSRApp(App)
    server.use(createMuz())
    const container = document.createElement('div')
    container.innerHTML = await renderToString(server)
    document.body.appendChild(container)
    const warnings: unknown[][] = []
    const client = createSSRApp(App)
    client.config.warnHandler = (...args) => {
      warnings.push(args)
    }
    client.use(createMuz())
    client.mount(container)
    await nextTick()
    expect(warnings).toEqual([])
    client.unmount()
    container.remove()
  })
})
