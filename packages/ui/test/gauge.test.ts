import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MGauge } from '../src/runtime'
import { fabTheme } from '../src/runtime/themes/fab'
import { gaugeAngle, gaugeArc, gaugeGeometry } from '../src/runtime/utils/gauge'
import { withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

function create(props = {}, options = {}, slots = {}) {
  return mount(MGauge, {
    props: {
      value: 40,
      label: 'CPU',
      ...props,
    },
    slots,
    ...withMuz({ locale: 'en-US', ...options }),
  })
}

describe('gauge geometry', () => {
  it('draws a half circle as wide as twice its height, less the line', () => {
    const half = gaugeGeometry(100, 10, 180)
    expect(half).toMatchObject({
      width: 100,
      cx: 50,
      cy: 50,
      r: 45,
      height: 55,
      start: -90,
      end: 90,
    })
    expect(gaugeArc(half, -90, 90)).toBe('M5 50A45 45 0 0 1 95 50')
    // Three quarters reach below the middle, and take the long way round.
    const wide = gaugeGeometry(100, 10, 270)
    expect(wide.height).toBeCloseTo(50 + 45 * Math.SQRT1_2 + 5)
    expect(gaugeArc(wide, -135, 135)).toContain(' 0 1 1 ')
    expect(gaugeAngle(360)).toBe(340)
    expect(gaugeAngle(0)).toBe(30)
  })
})

describe('mGauge', () => {
  it('is a meter with its value, its limits and its name', () => {
    const meter = create().get('[role="meter"]')
    expect(meter.attributes()).toMatchObject({
      'aria-label': 'CPU',
      'aria-valuemin': '0',
      'aria-valuemax': '100',
      'aria-valuenow': '40',
      'aria-valuetext': '40',
    })
    expect(meter.text()).toBe('40CPU')
    expect((meter.element as HTMLElement).style.getPropertyValue('--mz-progress')).toBe('0.4')
    expect((meter.element as HTMLElement).style.getPropertyValue('--mz-series')).toBe('var(--mz-color-primary)')
  })

  it('keeps the arc between min and max, and writes the value with format', () => {
    const wrapper = create({
      value: 250,
      min: 100,
      max: 200,
      format: { style: 'unit', unit: 'millisecond', unitDisplay: 'narrow' },
      showLimits: true,
    })
    expect((wrapper.element as HTMLElement).style.getPropertyValue('--mz-progress')).toBe('1')
    expect(wrapper.text()).toBe('250msCPU100ms200ms')
    expect(create({ value: 120, min: 100, max: 200 }).attributes('style')).toContain('--mz-progress: 0.2')
  })

  it('colours the arc by the band the value is in, and draws the bands behind', () => {
    const bands = [
      { to: 90, color: 'error' as const, label: 'Too high' },
      { to: 60, color: 'success' as const, label: 'Fine' },
      { to: 80, color: 'warning' as const },
    ]
    const wrapper = create({ value: 70, bands })
    expect(wrapper.findAll('path[style*="--mz-band"]')).toHaveLength(3)
    expect(wrapper.attributes('style')).toContain('--mz-series: var(--mz-chart-warning)')
    expect(create({ value: 95, bands }).attributes('style')).toContain('--mz-series: var(--mz-chart-error)')
    expect(create({ value: 10, bands }).attributes('aria-valuetext')).toBe('10, Fine')
  })

  it('marks the target, and has no arc without a value', () => {
    const wrapper = create({ target: 75 })
    expect(wrapper.find('[data-target]').exists()).toBe(true)
    expect(wrapper.find('[data-bar]').exists()).toBe(true)
    const empty = create({ value: null })
    expect(empty.find('[data-bar]').exists()).toBe(false)
    expect(empty.text()).toBe('–CPU')
    expect(empty.attributes('data-empty')).toBe('')
    const loading = create({
      value: null,
      loading: true,
      ui: { skeleton: 'z-skeleton' },
    })
    expect(loading.find('.z-skeleton').exists()).toBe(true)
    expect(loading.attributes('aria-busy')).toBe('true')
  })

  it('takes slots, a size and the text of a value', () => {
    const wrapper = create({ valueText: 'Good', size: 64 }, {}, {
      label: ({ fraction }: { fraction: number }) => `at ${fraction}`,
    })
    expect(wrapper.text()).toBe('Goodat 0.4')
    expect(wrapper.attributes('aria-valuetext')).toBe('Good')
    expect(wrapper.attributes('style')).toContain('--mz-gauge: 4rem')
  })

  it('reaches every part through ui', () => {
    const ui = {
      root: 'z-root',
      dial: 'z-dial',
      svg: 'z-svg',
      track: 'z-track',
      band: 'z-band',
      bar: 'z-bar',
      target: 'z-target',
      content: 'z-content',
      value: 'z-value',
      label: 'z-label',
      limits: 'z-limits',
      limit: 'z-limit',
    }
    const wrapper = create({
      ui,
      target: 50,
      showLimits: true,
      bands: [
        { to: 50, color: 1 },
      ],
    })
    for (const name of Object.values(ui))
      expect(wrapper.element.matches(`.${name}`) || !!wrapper.element.querySelector(`.${name}`), name).toBe(true)
  })

  it('takes the Fab look', () => {
    const wrapper = create({}, {
      theme: 'fab',
      addons: [fabTheme],
    })
    expect(wrapper.find('path').classes()).toContain('stroke-on-surface/15')
  })

  it('renders identical markup on the server and hydrates cleanly', async () => {
    const App = {
      render: () => h(MGauge, {
        value: 62,
        label: 'Memory',
        bands: [
          { to: 80, color: 'success' },
          { to: 100, color: 'error' },
        ],
        target: 70,
        showLimits: true,
      }),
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
