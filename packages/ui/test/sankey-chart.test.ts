import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MSankeyChart } from '../src/runtime'
import { fabTheme } from '../src/runtime/themes/fab'
import { sankeyLayout, sankeyPath } from '../src/runtime/utils/sankey'
import { withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const links = [
  { source: 'Search', target: 'Landing', value: 60 },
  { source: 'Ads', target: 'Landing', value: 40 },
  { source: 'Landing', target: 'Signup', value: 30 },
  { source: 'Landing', target: 'Left', value: 70 },
  { source: 'Signup', target: 'Paid', value: 10 },
]

function create(props = {}, options = {}, slots = {}) {
  return mount(MSankeyChart, {
    props: {
      links,
      label: 'Visitors',
      disableAnimation: true,
      ...props,
    },
    slots,
    ...withMuz({ locale: 'en-US', ...options }),
  })
}

const options = {
  width: 400,
  height: 100,
  nodeWidth: 10,
  gap: 10,
}

describe('sankey layout', () => {
  it('puts each node after the nodes that flow into it, and where the flow ends at the end', () => {
    const { nodes, columns } = sankeyLayout(links, options)
    expect(columns).toBe(4)
    const column = Object.fromEntries(nodes.map(node => [node.key, node.column]))
    expect(column).toEqual({
      Search: 0,
      Landing: 1,
      Ads: 0,
      Signup: 2,
      Left: 3,
      Paid: 3,
    })
    const x = Object.fromEntries(nodes.map(node => [node.key, node.x]))
    expect(x.Search).toBe(0)
    expect(x.Paid).toBe(390)
  })

  it('makes nodes as high as what goes through them, on one scale that fills the height', () => {
    const { nodes, links: boxes } = sankeyLayout(links, options)
    const node = (key: string) => nodes.find(entry => entry.key === key)!
    // The first column is the fullest: 100, and a gap between its two nodes. It fills the height.
    expect(node('Landing').value).toBe(100)
    expect(node('Search').h + node('Ads').h + 10).toBeCloseTo(100)
    expect(node('Landing').h).toBeCloseTo(90)
    expect(node('Search').h).toBeCloseTo(54)
    // Its links leave it one below the other, as thick as their values.
    const out = boxes.filter(link => link.source.key === 'Landing').sort((a, b) => a.sy - b.sy)
    expect(out.map(link => link.w).sort((a, b) => a - b)).toEqual([
      expect.closeTo(27),
      expect.closeTo(63),
    ])
    expect(out[1]!.sy).toBeCloseTo(out[0]!.sy + out[0]!.w)
    expect(sankeyPath(out[0]!, 10)).toMatch(/^M\d/)
  })

  it('leaves out loops, nothing and links to themselves', () => {
    const { links: boxes } = sankeyLayout([
      { source: 'a', target: 'b', value: 1 },
      { source: 'b', target: 'a', value: 1 },
      { source: 'b', target: 'b', value: 4 },
      { source: 'b', target: 'c', value: 0 },
    ], options)
    expect(boxes).toHaveLength(1)
    expect(sankeyLayout([], options).nodes).toEqual([])
  })
})

describe('mSankeyChart', () => {
  it('draws a bar for each node with its name and value, and a band for each link', () => {
    const wrapper = create({
      nodes: [
        { key: 'Left', label: 'Bounced', color: 'error' },
      ],
    })
    expect(wrapper.findAll('rect')).toHaveLength(6)
    expect(wrapper.findAll('path')).toHaveLength(5)
    expect(wrapper.text()).toContain('Bounced70')
    expect(wrapper.text()).toContain('Landing100')
    // The colours go in turn, in the order the nodes are met; a link takes its source's.
    const rect = wrapper.findAll('rect').map(element => (element.element as SVGElement).style.getPropertyValue('--mz-series'))
    expect(rect[0]).toBe('var(--mz-chart-error)')
    expect(rect[1]).toBe('var(--mz-chart-2)')
    expect((wrapper.find('path').element as SVGElement).style.getPropertyValue('--mz-series')).toBe('var(--mz-chart-2)')
    expect((create({ linkColor: 'target' }).find('path').element as SVGElement).style.getPropertyValue('--mz-series')).toBe('var(--mz-chart-2)')
  })

  it('walks the nodes and then the links with the keys, lights what belongs together, and chooses with Enter', async () => {
    const chosen: unknown[] = []
    const wrapper = create({
      onSelect: (selection: unknown) => chosen.push(selection),
    })
    const plot = wrapper.get('[role="slider"]')
    await plot.trigger('keydown', { key: 'ArrowRight' })
    expect(plot.attributes('aria-valuetext')).toBe('Landing: 100')
    // The landing page, its four links and nothing else.
    expect(wrapper.findAll('path[data-lit]')).toHaveLength(4)
    expect(wrapper.findAll('path[data-dim]')).toHaveLength(1)
    await plot.trigger('keydown', { key: 'End' })
    expect(plot.attributes('aria-valuetext')).toBe('Signup to Paid: 10, 33%')
    await plot.trigger('keydown', { key: 'Enter' })
    expect(chosen).toEqual([
      { link: links[4] },
    ])
  })

  it('takes a format, leaves out the values, and says there is nothing without links', () => {
    expect(create({
      format: { style: 'percent' },
      links: [
        { source: 'a', target: 'b', value: 0.5 },
      ],
    }).text()).toBe('a50%b50%')
    expect(create({ showValues: false }).text()).not.toContain('100')
    const empty = create({ links: [], emptyText: 'No journeys yet', emptyDescription: 'They will show here.' })
    expect(empty.text()).toBe('No journeys yetThey will show here.')
    // The drawing: a source, three ribbons of two faces each, three nodes.
    expect(empty.findAll('path')).toHaveLength(6)
    expect(empty.findAll('rect')).toHaveLength(4)
    expect(create({ links: [], emptyDescription: '' }).text()).toBe('No flows yet')
    const loading = create({
      links: null,
      loading: true,
      ui: { loadingNode: 'z-node', loadingLine: 'z-line' },
    })
    expect(loading.text()).toBe('')
    expect(loading.attributes('aria-busy')).toBe('true')
    expect(loading.findAll('.z-node')).toHaveLength(9)
    expect(loading.findAll('.z-line')).toHaveLength(18)
  })

  it('reaches every part through ui', () => {
    const ui = {
      root: 'z-root',
      plot: 'z-plot',
      svg: 'z-svg',
      link: 'z-link',
      node: 'z-node',
      label: 'z-label',
      labelName: 'z-name',
      labelValue: 'z-value',
    }
    const wrapper = create({ ui })
    for (const name of Object.values(ui))
      expect(wrapper.element.matches(`.${name}`) || !!wrapper.element.querySelector(`.${name}`), name).toBe(true)
    const emptyUi = {
      empty: 'z-empty',
      emptyArt: 'z-art',
      emptyDrawing: 'z-drawing',
      emptySource: 'z-source',
      emptyRibbon: 'z-ribbon',
      emptyRibbonBack: 'z-back',
      emptyNode: 'z-enode',
      emptyLabel: 'z-el',
      emptyText: 'z-et',
      emptyDescription: 'z-ed',
    }
    const empty = create({ links: [], ui: emptyUi })
    for (const name of Object.values(emptyUi))
      expect(!!empty.element.querySelector(`.${name}`), name).toBe(true)
    const loadingUi = {
      loading: 'z-loading',
      loadingFlows: 'z-flows',
      loadingFlow: 'z-flow',
      loadingColumn: 'z-column',
      loadingNode: 'z-lnode',
      loadingTile: 'z-tile',
      loadingLines: 'z-lines',
      loadingLine: 'z-line',
      skeleton: 'z-skeleton',
      skeletonBar: 'z-bar',
    }
    const loading = create({ links: null, loading: true, ui: loadingUi })
    for (const name of Object.values(loadingUi))
      expect(!!loading.element.querySelector(`.${name}`), name).toBe(true)
  })

  it('takes the Fab look', () => {
    const wrapper = create({ links: [] }, {
      theme: 'fab',
      addons: [fabTheme],
    })
    expect(wrapper.find('.font-semibold').classes()).toContain('tracking-tight')
  })

  it('renders identical markup on the server and hydrates cleanly', async () => {
    const App = {
      render: () => h(MSankeyChart, { links, label: 'Visitors' }),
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
