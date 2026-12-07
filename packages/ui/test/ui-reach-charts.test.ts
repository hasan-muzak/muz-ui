import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import {
  MAreaChart,
  MBarList,
  MCard,
  MChartCard,
  MDonutChart,
  MHeatmapChart,
  MHistogram,
  MMetric,
  MRadarChart,
} from '../src/runtime'
import { MCodeBlock } from '../src/runtime/code'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

/** Every element that carries `cls`. */
function all(root: Element, cls: string): Element[] {
  return [
    ...root.querySelectorAll(`.${CSS.escape(cls)}`),
  ]
}

const rows = [
  { time: '2026-12-05T10:00:00Z', bandwidth: 42, other: 12 },
  { time: '2026-12-05T11:00:00Z', bandwidth: 64, other: 20 },
  { time: '2026-12-05T12:00:00Z', bandwidth: 38, other: 8 },
]

describe('ui reaches the parts of the charts and what they are in', () => {
  it('area chart: axes, plot, lines, gradient, legend', () => {
    const wrapper = mount(MAreaChart, {
      props: {
        label: 'Bandwidth',
        data: rows,
        x: 'time',
        series: ['bandwidth', 'other'],
        gradient: true,
        disableAnimation: true,
        ui: {
          root: 'z-root',
          plot: 'z-plot',
          yAxis: 'z-y',
          xAxis: 'z-x',
          tick: 'z-tick',
          line: 'z-line',
          area: 'z-area',
          gradientStart: 'z-stop',
          legend: 'z-legend',
          legendEntry: 'z-entry',
          legendItem: 'z-item',
          legendName: 'z-name',
          swatch: 'z-swatch',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    expect(el.classList).toContain('z-root')
    expect(all(el, 'z-plot')).toHaveLength(1)
    expect(all(el, 'z-plot')[0]!.getAttribute('aria-label')).toBe('Bandwidth')
    expect(all(el, 'z-y')).toHaveLength(1)
    expect(all(el, 'z-x')).toHaveLength(1)
    expect(all(el, 'z-tick').length).toBeGreaterThan(2)
    expect(all(el, 'z-line').map(line => line.tagName.toLowerCase())).toEqual(['path', 'path'])
    expect(all(el, 'z-area').map(area => area.tagName.toLowerCase())).toEqual(['path', 'path'])
    expect(all(el, 'z-stop').map(stop => stop.tagName.toLowerCase())).toEqual(['stop', 'stop'])
    expect(all(el, 'z-legend')[0]!.tagName).toBe('UL')
    expect(all(el, 'z-entry').every(entry => entry.tagName === 'LI')).toBe(true)
    expect(all(el, 'z-item').every(item => item.tagName === 'BUTTON')).toBe(true)
    expect(all(el, 'z-name').map(name => name.textContent)).toEqual(['Bandwidth', 'Other'])
    expect(all(el, 'z-swatch')).toHaveLength(2)
  })

  it('a user class replaces the theme\'s conflicting one', () => {
    const wrapper = mount(MAreaChart, {
      props: {
        label: 'Bandwidth',
        data: rows,
        x: 'time',
        series: 'bandwidth',
        ui: { tick: 'text-primary' },
      },
      ...withMuz(),
    })
    const tick = all(wrapper.element, 'text-primary')[0]!
    expect(tick.classList).not.toContain('text-on-surface-variant')
  })

  // The example of the request: `MAreaChart` itself has no title on the screen (`label` names it
  // for screen readers), so the title is that of the card around it.
  it('chart card: the card\'s title as in MCard, and the chart\'s parts under `chart`', () => {
    const wrapper = mount(MChartCard, {
      props: {
        title: 'Bandwidth',
        chart: 'area',
        data: rows,
        x: 'time',
        series: 'bandwidth',
        format: { style: 'unit', unit: 'gigabyte' },
        disableAnimation: true,
        ui: {
          title: 'font-bold pl-6',
          chart: 'z-chart',
          chartPlot: 'z-plot',
          chartLine: 'z-line',
          chartArea: 'z-area',
          chartLegendItem: 'z-item',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    const title = wrapper.find('h3')
    expect(title.text()).toBe('Bandwidth')
    expect(title.classes()).toEqual(expect.arrayContaining(['font-bold', 'pl-6']))
    expect(all(el, 'z-chart')).toHaveLength(1)
    expect(all(el, 'z-chart')[0]!.tagName).toBe('FIGURE')
    // The chart's root is the card's `chart` part, and not twice.
    expect(all(all(el, 'z-chart')[0]!, 'z-chart')).toHaveLength(0)
    expect(all(el, 'z-plot')).toHaveLength(1)
    expect(all(el, 'z-line')).toHaveLength(1)
    expect(all(el, 'z-area')).toHaveLength(1)
    expect(all(el, 'z-item')).toHaveLength(1)
  })

  it('donut: slices, the middle and the legend', () => {
    const wrapper = mount(MDonutChart, {
      props: {
        label: 'Visits',
        data: [
          { name: 'A', value: 3 },
          { name: 'B', value: 1 },
        ],
        disableAnimation: true,
        ui: {
          plot: 'z-plot',
          slice: 'z-slice',
          centerValue: 'z-value',
          legendName: 'z-name',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    expect(all(el, 'z-plot')).toHaveLength(1)
    expect(all(el, 'z-slice')).toHaveLength(2)
    expect(all(el, 'z-value')).toHaveLength(1)
    expect(all(el, 'z-name').map(name => name.textContent)).toEqual(['A', 'B'])
  })

  it('radar: the web is `grid`, the names `xAxis`', () => {
    const wrapper = mount(MRadarChart, {
      props: {
        label: 'Scores',
        data: [
          { k: 'a', v: 1 },
          { k: 'b', v: 2 },
          { k: 'c', v: 3 },
        ],
        x: 'k',
        series: 'v',
        disableAnimation: true,
        ui: {
          grid: 'z-web',
          xAxis: 'z-name',
          line: 'z-line',
          frame: 'z-frame',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    expect(all(el, 'z-web').length).toBeGreaterThan(3)
    expect(all(el, 'z-name').map(name => name.textContent?.trim())).toEqual(['a', 'b', 'c'])
    expect(all(el, 'z-line')).toHaveLength(1)
    expect(all(el, 'z-frame')).toHaveLength(1)
  })

  it('heatmap: tiles, names and the scale', () => {
    const wrapper = mount(MHeatmapChart, {
      props: {
        label: 'Requests',
        data: [
          { x: 'a', y: 'r', v: 1 },
          { x: 'b', y: 'r', v: 4 },
        ],
        x: 'x',
        y: 'y',
        value: 'v',
        ui: {
          tile: 'z-tile',
          xAxis: 'z-col',
          legendTile: 'z-key',
          legendLow: 'z-low',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    expect(all(el, 'z-tile')).toHaveLength(2)
    expect(all(el, 'z-col').map(name => name.textContent?.trim())).toEqual(['a', 'b'])
    expect(all(el, 'z-key').length).toBeGreaterThan(1)
    // The tiles of the scale are not tiles of the plot.
    expect(all(el, 'z-key').some(key => key.classList.contains('z-tile'))).toBe(false)
    expect(all(el, 'z-low')).toHaveLength(1)
  })

  it('metric: its parts, the card\'s, and those of the components in it', () => {
    const wrapper = mount(MMetric, {
      props: {
        title: 'Requests',
        value: 1012,
        previous: 900,
        max: 2000,
        trend: [1, 3, 2],
        info: 'How it is counted',
        ui: {
          title: 'z-title',
          info: 'z-info',
          content: 'z-content',
          value: 'z-value',
          change: 'z-change',
          changeIcon: 'z-arrow',
          meter: 'z-meter',
          meterBar: 'z-meter-bar',
          chart: 'z-chart',
          chartArea: 'z-area',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    expect(all(el, 'z-title')[0]!.textContent).toContain('Requests')
    expect(all(el, 'z-info')[0]!.tagName).toBe('BUTTON')
    expect(all(el, 'z-content')).toHaveLength(1)
    expect(all(el, 'z-value')).toHaveLength(1)
    expect(all(el, 'z-change')).toHaveLength(1)
    expect(all(el, 'z-arrow')[0]!.closest('.z-change')).not.toBeNull()
    expect(all(el, 'z-meter')).toHaveLength(1)
    expect(all(el, 'z-meter-bar').length).toBeGreaterThanOrEqual(1)
    expect(all(all(el, 'z-meter')[0]!, 'z-meter')).toHaveLength(0)
    expect(all(el, 'z-chart')).toHaveLength(1)
    expect(all(el, 'z-area')).toHaveLength(1)
  })

  it('bar list: rows and the skeletons while loading', () => {
    const items = [
      { label: 'A', value: 3 },
      { label: 'B', value: 1 },
    ]
    const list = mount(MBarList, {
      props: {
        items,
        ui: { item: 'z-item', bar: 'z-bar', value: 'z-value' },
      },
      ...withMuz(),
    })
    expect(all(list.element, 'z-item').every(item => item.tagName === 'LI')).toBe(true)
    expect(all(list.element, 'z-item')).toHaveLength(2)
    expect(all(list.element, 'z-bar')).toHaveLength(2)
    const loading = mount(MBarList, {
      props: {
        items: null,
        loading: true,
        ui: { skeleton: 'z-skeleton', skeletonBar: 'z-skeleton-bar' },
      },
      ...withMuz(),
    })
    expect(all(loading.element, 'z-skeleton').length).toBeGreaterThan(0)
    expect(all(loading.element, 'z-skeleton-bar').length).toBeGreaterThan(0)
  })

  it('histogram: its parts, the arrows under `pan`, the buttons under `controls`', () => {
    const start = Date.parse('2026-12-05T14:42:00Z')
    const data = Array.from({ length: 20 }, (_, minute) => ({
      time: new Date(start + minute * 60_000).toISOString(),
      count: minute % 4,
      errors: minute % 2,
    }))
    const wrapper = mount(MHistogram, {
      props: {
        label: 'Logs',
        data,
        series: ['count', 'errors'],
        controls: true,
        ui: {
          segment: 'z-segment',
          pan: 'z-pan',
          panIcon: 'z-pan-icon',
          controlsZoomIn: 'z-zoom',
          legendItem: 'z-item',
          handleKnob: 'z-knob',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    expect(all(el, 'z-segment').length).toBeGreaterThan(0)
    expect(all(el, 'z-pan').map(pan => pan.tagName)).toEqual(['BUTTON', 'BUTTON'])
    expect(all(el, 'z-pan-icon')).toHaveLength(2)
    expect(all(el, 'z-zoom')).toHaveLength(1)
    expect(all(el, 'z-zoom')[0]!.getAttribute('aria-label')).toBe('Zoom in')
    expect(all(el, 'z-item')).toHaveLength(2)
    expect(all(el, 'z-knob')).toHaveLength(2)
  })

  it('card: the loading line\'s parts under `loader`', () => {
    const wrapper = mount(MCard, {
      props: {
        title: 'Storage',
        loading: true,
        ui: {
          wrapper: 'z-wrapper',
          text: 'z-text',
          loader: 'z-loader',
          loaderBar: 'z-loader-bar',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    expect(all(el, 'z-wrapper')).toHaveLength(1)
    expect(all(el, 'z-text')[0]!.textContent?.trim()).toBe('Storage')
    expect(all(el, 'z-loader')).toHaveLength(1)
    expect(all(el, 'z-loader-bar').length).toBeGreaterThanOrEqual(1)
  })

  it('code block: the copy button and the button in it', () => {
    const wrapper = mount(MCodeBlock, {
      props: {
        code: 'let a = 1',
        lang: 'ts',
        ui: { copy: 'z-copy', copyButton: 'z-button' },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    expect(all(el, 'z-copy')).toHaveLength(1)
    expect(all(el, 'z-button')).toHaveLength(1)
    expect(all(el, 'z-button')[0]!.tagName).toBe('BUTTON')
    // The theme's own look of the button stays.
    expect(all(el, 'z-button')[0]!.classList).toContain('bg-surface-container-highest')
  })
})
