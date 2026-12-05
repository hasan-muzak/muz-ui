import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { MAreaChart, MBarChart, MDonutChart, MLineChart, MRadarChart } from '../src/runtime'
import { alone, createScale, drawSeries, layOut, nearest, readRows, readSeries, rowLabels, titleText, valueText } from '../src/runtime/utils/chart'
import { drawSlices, readSlices, visibleShares } from '../src/runtime/utils/donut'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const DAYS = [
  { date: '2026-12-01', a: 1200, b: 300 },
  { date: '2026-12-02', a: 1400, b: 500 },
  { date: '2026-12-03', a: 900, b: 400 },
]
const base = {
  data: DAYS,
  x: 'date',
  series: ['a', 'b'],
  label: 'Visits',
}

describe('scale of a chart', () => {
  const scale = (values: (number | null)[], options = {}) => createScale(layOut([values], false), { count: 4, ...options })

  it('begins at zero and ends at a round number', () => {
    expect(scale([620, 1250]).ticks).toEqual([0, 500, 1000, 1500])
    expect(scale([-20, 30]).min).toBe(-20)
  })
  it('can begin close to the smallest value', () => {
    expect(scale([620, 1080], { min: 'auto' }).min).toBeGreaterThan(0)
  })
  it('has no half steps between whole numbers', () => {
    expect(scale([1, 2]).ticks).toEqual([0, 1, 2])
  })
  it('has a height without values, and when all are zero', () => {
    expect(scale([]).at(0)).toBe(0)
    expect(scale([0, 0]).max).toBeGreaterThan(0)
  })
  it('puts values on each other, below zero apart', () => {
    expect(layOut([
      [5],
      [-2],
      [3],
    ], true)).toEqual([
      [
        [0, 5],
      ],
      [
        [0, -2],
      ],
      [
        [5, 8],
      ],
    ])
    expect(layOut([
      [30],
      [10],
    ], 'percent')).toEqual([
      [
        [0, 0.75],
      ],
      [
        [0.75, 1],
      ],
    ])
  })
})

describe('rows of a chart', () => {
  const rows = (values: any[], options = {}) => readRows(values.map(x => ({ x })), 'x', { zone: 'UTC', bands: false, ...options })

  it('finds out what they are', () => {
    expect(rows(['2026-12-01', '2026-12-02']).type).toBe('time')
    expect(rows([1, 2]).type).toBe('number')
    expect(rows(['Ankara', 'Istanbul']).type).toBe('category')
  })
  it('places times by how far apart they are', () => {
    expect(rows(['2026-12-01', '2026-12-02', '2026-12-05']).at).toEqual([0, 25, 100])
    expect(nearest([0, 25, 100], 55)).toBe(1)
  })
  it('writes as many labels as fit', () => {
    const month = rows(Array.from({ length: 30 }, (_, day) => `2026-11-${String(day + 1).padStart(2, '0')}`))
    const many = rowLabels(month, { width: 1000, locale: 'en', bands: false })
    const few = rowLabels(month, { width: 300, locale: 'en', bands: false })
    expect(many.length).toBeGreaterThan(few.length)
    expect(few.length).toBeGreaterThan(1)
  })
  it('has nothing between whole numbers', () => {
    expect(rowLabels(rows([0, 1, 2]), { width: 900, locale: 'en', bands: false }).map(({ text }) => text)).toEqual(['0', '1', '2'])
  })
  it('shows moments in the time zone', () => {
    const at = (zone: string) => titleText(readRows([
      { x: '2026-12-01T22:00:00Z' },
      { x: '2026-12-01T23:00:00Z' },
    ], 'x', { zone, bands: false }), 'en')(0)
    expect(at('UTC')).toContain('10:00')
    expect(at('Europe/Istanbul')).toContain('1:00')
  })
})

describe('lines, colours and text of a chart', () => {
  const scale = createScale([
    [
      [0, 10],
    ],
  ], { count: 4 })

  it('stops where a value is missing, unless connected', () => {
    const spans = layOut([
      [5, null, 10],
    ], false)[0]!
    expect(drawSeries([0, 50, 100], spans, scale, { curve: 'linear', connect: false }).line.match(/M/g)).toHaveLength(2)
    expect(drawSeries([0, 50, 100], spans, scale, { curve: 'linear', connect: true }).line.match(/M/g)).toHaveLength(1)
    expect(alone(spans)).toEqual([0, 2])
  })
  it('gives a series that is alone the primary colour, and several their own', () => {
    expect(readSeries('a')[0]!.css).toBe('var(--mz-color-primary)')
    expect(readSeries(['a', 'b']).map(({ css }) => css)).toEqual(['var(--mz-chart-1)', 'var(--mz-chart-2)'])
    expect(readSeries([
      { key: 'a', color: 'error' },
    ])[0]!.css).toBe('var(--mz-chart-error)')
    expect(readSeries([
      { key: 'a', color: '#123456' },
    ])[0]!.css).toBe('#123456')
  })
  it('is short on the axis and whole in the tooltip', () => {
    const text = valueText(undefined, 'en', createScale([
      [
        [0, 15_000],
      ],
    ], { count: 4 }))
    expect(text.axis(5000)).toBe('5K')
    expect(text.full(5120)).toBe('5,120')
  })
})

describe.each([
  ['MLineChart', MLineChart],
  ['MAreaChart', MAreaChart],
  ['MBarChart', MBarChart],
])('%s', (name, component: any) => {
  const chart = (props = {}, slots = {}) => mount(component, {
    props: {
      ...base,
      ...props,
    },
    slots,
    ...withMuz(),
  })
  const keyed = async (wrapper: ReturnType<typeof chart>, key: string) => {
    await wrapper.get('[role=slider]').trigger('keydown', { key })
    await settle()
  }

  it('can be read with the keys', async () => {
    const wrapper = chart()
    const plot = wrapper.get('[role=slider]')
    expect(plot.attributes('aria-label')).toBe('Visits')
    await keyed(wrapper, 'Home')
    expect(plot.attributes('aria-valuetext')).toBe('Tue, Dec 1, 2026: A 1,200, B 300')
    expect(document.body.textContent).toContain('1,200')
    await keyed(wrapper, 'ArrowRight')
    expect(wrapper.emitted('update:active')!.at(-1)).toEqual([1])
    await keyed(wrapper, 'Enter')
    expect(wrapper.emitted('select')).toEqual([
      [
        { index: 1, row: DAYS[1] },
      ],
    ])
    await keyed(wrapper, 'Escape')
    expect(wrapper.emitted('update:active')!.at(-1)).toEqual([null])
  })

  it('hides a series in the legend, and shows all again after the last one', async () => {
    const wrapper = chart()
    const [a, b] = wrapper.findAll('button')
    await a!.trigger('click')
    expect(wrapper.emitted('update:hidden')!.at(-1)).toEqual([
      ['a'],
    ])
    expect(a!.attributes('aria-pressed')).toBe('false')
    await b!.trigger('click')
    expect(wrapper.emitted('update:hidden')!.at(-1)).toEqual([[]])
  })

  it('keeps the room of the longest value when its series is hidden', async () => {
    const wrapper = chart({
      hidden: ['a'],
    })
    expect(wrapper.findAll('.invisible').map(el => el.text())).toContain('1,500')
  })

  it('has no legend for one series, and nothing around a sparkline', () => {
    expect(chart({ series: 'a' }).find('button').exists()).toBe(false)
    const wrapper = chart({ sparkline: true })
    expect(wrapper.find('button').exists()).toBe(false)
    expect(wrapper.text()).toBe('')
  })

  it('says that there is nothing, but not while it is loading', () => {
    expect(chart({ data: [] }).text()).toContain('No data')
    expect(chart({ data: null, loading: true }).text()).not.toContain('No data')
    expect(chart({ data: [] }).find('[role=slider]').exists()).toBe(false)
  })

  it('only points where the pointer is, when several share a row', async () => {
    const wrapper = chart({ active: 1 })
    await settle()
    expect(wrapper.get('[role=slider]').attributes('aria-valuenow')).toBe('1')
    expect(document.querySelector('.fixed')).toBeNull()
  })

  it('gives the tooltip slot the row', async () => {
    const wrapper = chart({ stacked: true }, {
      tooltip: ({ row, total }: any) => `${row.date} ${total}`,
    })
    await keyed(wrapper, 'End')
    expect(document.body.textContent).toContain(name === 'MLineChart'
      ? '2026-12-03 undefined'
      : '2026-12-03 1,300')
  })
})

describe('lines', () => {
  it('have the thickness they are given, and a series its own', () => {
    const wrapper = mount(MLineChart, {
      props: {
        ...base,
        lineWidth: 3,
        series: [
          'a',
          { key: 'b', width: 1, dashed: true },
        ],
      },
      ...withMuz(),
    })
    const lines = wrapper.findAll('path[stroke-width]')
    expect(lines.map(line => line.attributes('stroke-width'))).toEqual(['3', '1'])
    expect(lines[1]!.attributes('stroke-dasharray')).toBe('2.5 2.5')
  })
})

describe('mDonutChart', () => {
  const VISITS = [
    { name: 'Chrome', value: 600 },
    { name: 'Safari', value: 300 },
    { name: 'Firefox', value: 100 },
  ]
  const read = (data: any[], options = {}) => readSlices(data, {
    x: 'name',
    series: 'value',
    max: 8,
    othersLabel: 'Others',
    ...options,
  })
  const donut = (props = {}, slots = {}) => mount(MDonutChart, {
    props: { data: VISITS, disableAnimation: true, ...props },
    slots,
    ...withMuz(),
  })

  it('puts rows with the same name together, and the smallest in one slice', () => {
    expect(read([
      ...VISITS,
      { name: 'Chrome', value: 50 },
    ])[0]!.value).toBe(650)
    const few = read([
      { name: 'Small', value: 5 },
      ...VISITS,
    ], { max: 3 })
    expect(few.map(({ name, value }) => [name, value])).toEqual([
      ['Chrome', 600],
      ['Safari', 300],
      ['Others', 105],
    ])
    expect(few[2]!.css).toBe('var(--mz-chart-neutral)')
    expect(few[2]!.row).toBeUndefined()
  })
  it('takes colours in order or by name', () => {
    expect(read(VISITS, {
      colors: ['primary'],
    }).map(({ css }) => css)).toEqual(['var(--mz-color-primary)', 'var(--mz-chart-2)', 'var(--mz-chart-3)'])
    expect(read(VISITS, {
      colors: { Firefox: 'error' },
    })[2]!.css).toBe('var(--mz-chart-error)')
  })
  it('leaves room for what is almost nothing', () => {
    const shares = visibleShares([0.999, 0.001, 0], 0.01)
    expect(shares[1]).toBe(0.01)
    expect(shares[2]).toBe(0)
    expect(shares[0]! + shares[1]!).toBeCloseTo(1)
    expect(drawSlices(shares, {
      thickness: 30,
      half: false,
      gap: 1,
      corner: 0,
    }).map(({ d }) => !!d)).toEqual([true, true, false])
  })

  it('shows the whole in the middle and the shares in the legend', () => {
    const wrapper = donut()
    expect(wrapper.text()).toContain('1,000')
    expect(wrapper.findAll('button').map(el => el.text())).toEqual(['Chrome60%', 'Safari30%', 'Firefox10%'])
    expect(donut({ thickness: 100, legend: false }).text()).toBe('')
  })
  it('counts again without what is hidden', async () => {
    const wrapper = donut()
    await wrapper.findAll('button')[0]!.trigger('click')
    expect(wrapper.emitted('update:hidden')).toEqual([
      [
        ['Chrome'],
      ],
    ])
    expect(wrapper.findAll('button').map(el => el.text())).toEqual(['Chrome–', 'Safari75%', 'Firefox25%'])
    expect(wrapper.text()).toContain('400')
  })
  it('goes round with the keys, and says what it is at', async () => {
    const wrapper = donut()
    const plot = wrapper.get('[role=slider]')
    await plot.trigger('keydown', { key: 'ArrowLeft' })
    expect(plot.attributes('aria-valuetext')).toBe('Firefox: 100, 10%')
    await plot.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:active')).toEqual([
      ['Firefox'],
      ['Chrome'],
    ])
    await plot.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('select')).toEqual([
      [
        { ...VISITS[0], row: VISITS[0] },
      ],
    ])
  })
  it('reads a slice in the middle when there is no tooltip', async () => {
    const wrapper = donut({ tooltip: false, legend: false })
    await wrapper.get('[role=slider]').trigger('keydown', { key: 'End' })
    expect(wrapper.text()).toBe('100Firefox')
  })
  it('says that there is nothing', () => {
    expect(donut({ data: [] }).text()).toBe('No data')
    expect(donut({ data: null, loading: true }).text()).toBe('')
  })
})

describe('mRadarChart', () => {
  const SCORES = ['Speed', 'Search', 'Privacy', 'Design'].map((name, index) => ({
    name,
    a: 80 - index * 10,
    b: index === 2
      ? null
      : 20,
  }))
  const radar = (props = {}) => mount(MRadarChart, {
    props: {
      data: SCORES,
      x: 'name',
      series: ['a', 'b'],
      max: 100,
      ...props,
    },
    ...withMuz(),
  })
  const lines = (wrapper: ReturnType<typeof radar>) => wrapper.findAll('path[stroke-width]').map(line => line.attributes('d'))

  it('draws each series around the middle, without what is missing', () => {
    const [a, b] = lines(radar())
    expect(a).toBe('M50.00 10.00L85.00 50.00L50.00 80.00L25.00 50.00Z')
    expect(b!.match(/[ML]/g)).toHaveLength(3)
  })
  it('keeps its scale when a series is hidden', () => {
    const before = lines(radar({ max: undefined }))
    expect(lines(radar({
      max: undefined,
      hidden: ['a'],
    }))).toEqual([before[1]])
  })
  it('goes round with the keys', async () => {
    const wrapper = radar()
    const plot = wrapper.get('[role=slider]')
    await plot.trigger('keydown', { key: 'ArrowUp' })
    expect(plot.attributes('aria-valuetext')).toBe('Design: A 50, B 20')
    await plot.trigger('keydown', { key: 'ArrowUp' })
    expect(plot.attributes('aria-valuetext')).toBe('Privacy: A 60, B –')
  })
  it('says that there is nothing', () => {
    expect(radar({ data: [], legend: false }).text()).toBe('No data')
  })
})
