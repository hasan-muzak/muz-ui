import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MGanttChart } from '../src/runtime'
import { fabTheme } from '../src/runtime/themes/fab'
import { ganttRange, ganttScale, ganttTicks } from '../src/runtime/utils/gantt'
import { withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const tasks = [
  {
    key: 'brief',
    label: 'Brief',
    start: '2026-12-01',
    end: '2026-12-02',
    progress: 1,
    group: 'Design',
  },
  {
    key: 'mock',
    label: 'Mockups',
    start: '2026-12-03',
    end: '2026-12-09',
    progress: 0.5,
    group: 'Design',
    dependsOn: ['brief'],
  },
  {
    key: 'api',
    label: 'API',
    start: '2026-12-07',
    end: '2026-12-16',
    group: 'Build',
  },
  {
    key: 'launch',
    label: 'Launch',
    start: '2026-12-21',
    milestone: true,
    dependsOn: ['api', 'mock'],
  },
  { label: 'No day', start: 'soon' },
]

function create(props = {}, options = {}, slots = {}) {
  return mount(MGanttChart, {
    props: {
      tasks,
      label: 'Plan',
      disableAnimation: true,
      ...props,
    },
    slots,
    ...withMuz({ locale: 'en-US', ...options }),
  })
}

describe('gantt scale', () => {
  it('chooses days, weeks or months by the length, and widens to whole ones', () => {
    expect([10, 35, 36, 210, 211].map(ganttScale)).toEqual(['day', 'day', 'week', 'week', 'month'])
    const days = ganttRange(tasks, { firstDay: 0 })!
    expect(days).toMatchObject({ scale: 'day', days: 21 })
    expect(days.from.toString()).toBe('2026-12-01')
    expect(days.to.toString()).toBe('2026-12-21')
    // 1 December 2026 is a Tuesday: the weeks begin on the Sunday before, or the Monday.
    const weeks = ganttRange(tasks, { firstDay: 1, scale: 'week' })!
    expect([
      weeks.from.toString(),
      weeks.to.toString(),
    ]).toEqual(['2026-11-30', '2026-12-27'])
    const months = ganttRange(tasks, { firstDay: 1, scale: 'month' })!
    expect([
      months.from.toString(),
      months.to.toString(),
    ]).toEqual(['2026-12-01', '2026-12-31'])
    expect(ganttRange([], { firstDay: 0 })).toBeUndefined()
  })

  it('gives each step and each month its place and width', () => {
    const range = ganttRange([], { from: '2026-11-29', to: '2026-12-02', firstDay: 0 })!
    const { ticks, periods } = ganttTicks(range, 0)
    expect(ticks.map(tick => [tick.date, tick.at, tick.width])).toEqual([
      ['2026-11-29', 0, 0.25],
      ['2026-11-30', 0.25, 0.25],
      ['2026-12-01', 0.5, 0.25],
      ['2026-12-02', 0.75, 0.25],
    ])
    expect(periods.map(period => [period.date, period.at, period.width])).toEqual([
      ['2026-11-29', 0, 0.5],
      ['2026-12-01', 0.5, 0.5],
    ])
  })
})

describe('mGanttChart', () => {
  it('draws a row for each task with a day, under the name of its group, on a scale of days', () => {
    const wrapper = create({
      ui: {
        label: 'z-label',
        groupLabel: 'z-group',
        tick: 'z-tick',
        period: 'z-period',
      },
    })
    expect(wrapper.findAll('.z-group').map(group => group.text())).toEqual(['Design', 'Build'])
    expect(wrapper.findAll('.z-label').map(label => label.text())).toEqual(['Brief', 'Mockups', 'API', 'Launch'])
    expect(wrapper.findAll('.z-tick')).toHaveLength(21)
    expect(wrapper.findAll('.z-tick')[0]!.text()).toBe('1')
    expect(wrapper.findAll('.z-period').map(period => period.text())).toEqual(['Dec 2026'])
  })

  it('places a bar from its first day to the end of its last, with what is done in it', () => {
    const wrapper = create()
    const bars = wrapper.findAll('[data-mark]').map(mark => (mark.element as HTMLElement).style)
    // Brief: 1 and 2 December of 21 days.
    expect(Number.parseFloat(bars[0]!.insetInlineStart)).toBeCloseTo(0)
    expect(Number.parseFloat(bars[0]!.width)).toBeCloseTo(2 / 21 * 100)
    expect(Number.parseFloat(bars[2]!.insetInlineStart)).toBeCloseTo(6 / 21 * 100)
    // The milestone is a diamond on its day, without a width.
    expect(bars[3]!.width).toBe('')
    const progress = wrapper.findAll('[data-mark] > span').map(part => (part.element as HTMLElement).style.width)
    expect(progress).toEqual(['100%', '50%'])
    expect(create({ showProgress: false }).findAll('[data-mark] > span')).toHaveLength(0)
  })

  it('draws an arrow from each task to the one that waits for it, and a line at today', () => {
    const wrapper = create({
      today: '2026-12-08',
      ui: { arrow: 'z-arrow' },
    })
    expect(wrapper.findAll('path')).toHaveLength(3)
    expect(wrapper.findAll('.z-arrow')).toHaveLength(3)
    expect(Number.parseFloat((wrapper.get('[data-today]').element as HTMLElement).style.insetInlineStart)).toBeCloseTo(7 / 21 * 100)
    expect(create({ showLinks: false }).findAll('path')).toHaveLength(0)
    expect(create({ today: '2027-01-01' }).find('[data-today]').exists()).toBe(false)
  })

  it('walks the tasks with the keys, says each, and chooses one with Enter', async () => {
    const chosen: unknown[] = []
    const wrapper = create({
      onSelect: (selection: unknown) => chosen.push(selection),
    })
    const plot = wrapper.get('[role="slider"]')
    await plot.trigger('keydown', { key: 'Home' })
    await plot.trigger('keydown', { key: 'ArrowDown' })
    expect(plot.attributes('aria-valuetext')).toBe('Mockups: Dec 3 – 9, 2026, 7 days, Done 50%')
    expect(wrapper.findAll('[data-dim]').length).toBeGreaterThan(0)
    await plot.trigger('keydown', { key: 'End' })
    expect(plot.attributes('aria-valuetext')).toBe('Launch: Dec 21, 2026')
    await plot.trigger('keydown', { key: 'Enter' })
    expect(chosen).toEqual([
      { task: tasks[3], index: 3 },
    ])
  })

  it('stands in made-up rows while loading, and says there is nothing without tasks', () => {
    const loading = create({
      tasks: null,
      loading: true,
      placeholderRows: 3,
      ui: { loadingRow: 'z-lrow' },
    })
    expect(loading.findAll('.z-lrow')).toHaveLength(3)
    expect(loading.text()).toBe('')
    const empty = create({ tasks: [], emptyDescription: 'Soon.' })
    expect(empty.text()).toBe('No tasks yetSoon.')
    // The drawing: four bars with their names, and an arrow between each two.
    expect(empty.findAll('rect[rx="4"]')).toHaveLength(4)
    expect(empty.findAll('g path')).toHaveLength(6)
    expect(empty.attributes('data-empty')).toBe('')
  })

  it('reaches every part through ui', () => {
    const ui = {
      root: 'z-root',
      scroll: 'z-scroll',
      plot: 'z-plot',
      corner: 'z-corner',
      scale: 'z-scale',
      periods: 'z-periods',
      period: 'z-period',
      ticks: 'z-ticks',
      tick: 'z-tick',
      groupLabel: 'z-glabel',
      groupRow: 'z-grow',
      groupBar: 'z-gbar',
      label: 'z-label',
      row: 'z-row',
      bar: 'z-bar',
      progress: 'z-progress',
      milestone: 'z-milestone',
      canvas: 'z-canvas',
      line: 'z-line',
      today: 'z-today',
      links: 'z-links',
      link: 'z-link',
      arrow: 'z-arrow',
    }
    const wrapper = create({ ui, today: '2026-12-08' })
    for (const name of Object.values(ui))
      expect(wrapper.element.matches(`.${name}`) || !!wrapper.element.querySelector(`.${name}`), name).toBe(true)
    const emptyUi = {
      empty: 'z-empty',
      emptyArt: 'z-art',
      emptyDrawing: 'z-drawing',
      emptyAccent: 'z-accent',
      emptyBar: 'z-ebar',
      emptyLine: 'z-eline',
      emptyLink: 'z-elink',
      emptyPanel: 'z-epanel',
      emptyRule: 'z-erule',
      emptyGridLine: 'z-egrid',
      emptyToday: 'z-etoday',
      emptyArrow: 'z-earrow',
      emptyLabel: 'z-el',
      emptyText: 'z-et',
      emptyDescription: 'z-ed',
    }
    const empty = create({ tasks: [], ui: emptyUi })
    for (const name of Object.values(emptyUi))
      expect(!!empty.element.querySelector(`.${name}`), name).toBe(true)
    const loadingUi = {
      loading: 'z-loading',
      loadingCorner: 'z-lcorner',
      loadingScale: 'z-lscale',
      loadingTick: 'z-ltick',
      loadingGrid: 'z-lgrid',
      loadingGridLine: 'z-lgline',
      loadingMilestone: 'z-lmilestone',
      loadingRow: 'z-lrow',
      loadingName: 'z-lname',
      loadingLine: 'z-lline',
      loadingTrack: 'z-ltrack',
      loadingBar: 'z-lbar',
      skeleton: 'z-skeleton',
      skeletonBar: 'z-sbar',
    }
    const loading = create({ tasks: null, loading: true, ui: loadingUi })
    for (const name of Object.values(loadingUi))
      expect(!!loading.element.querySelector(`.${name}`), name).toBe(true)
  })

  it('takes the Fab look', () => {
    const wrapper = create({ tasks: [] }, {
      theme: 'fab',
      addons: [fabTheme],
    })
    expect(wrapper.find('.font-semibold').classes()).toContain('tracking-tight')
  })

  it('renders identical markup on the server and hydrates cleanly', async () => {
    const App = {
      render: () => h(MGanttChart, { tasks, label: 'Plan', today: '2026-12-08' }),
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
