import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MCard, MFunnelChart } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const steps = [
  { label: 'Visited', value: 1000 },
  { label: 'Signed up', value: 400 },
  { label: 'Paid', value: 100, color: 'success' as const },
]

function create(props = {}, options = {}, slots = {}) {
  return mount(MFunnelChart, {
    props: {
      steps,
      label: 'Signups',
      disableAnimation: true,
      ...props,
    },
    slots,
    ...withMuz(options),
    attachTo: document.body,
  })
}
type Wrapper = ReturnType<typeof create>
const stepsOf = (wrapper: Wrapper) => wrapper.findAll('[data-step]')
const bars = (wrapper: Wrapper) => wrapper.findAll('[data-bar]').map(bar => bar.element as HTMLElement)
async function keyed(wrapper: Wrapper, key: string) {
  await wrapper.get('[role=slider]').trigger('keydown', { key })
  await settle()
}

describe('mFunnelChart', () => {
  it('writes each step\'s value, its share of the first and the drop from the one before', () => {
    const wrapper = create()
    expect(stepsOf(wrapper).map(step => step.text())).toEqual([
      // The first keeps an empty line where the drop is, so the bars begin at one height.
      'Visited1,000100%–',
      'Signed up40040%-60%',
      'Paid10010%-75%',
    ])
  })

  it('sizes the bars on the largest, with what dropped out behind them', () => {
    const wrapper = create()
    expect(bars(wrapper).map(bar => bar.style.height)).toEqual(['100%', '40%', '10%'])
    expect(wrapper.findAll('[data-bar]').map(bar => (bar.element.previousElementSibling as HTMLElement).style.height)).toEqual(['100%', '100%', '40%'])
    // A later step with more than the first does not stick out.
    const more = create({
      steps: [
        { label: 'A', value: 50 },
        { label: 'B', value: 100 },
      ],
    })
    expect(bars(more).map(bar => bar.style.height)).toEqual(['50%', '100%'])
  })

  it('takes a colour, chart colour 1 by default, and a step its own', () => {
    expect(stepsOf(create()).map(step => (step.element as HTMLElement).style.getPropertyValue('--mz-series'))).toEqual([
      'var(--mz-chart-1)',
      'var(--mz-chart-1)',
      'var(--mz-chart-success)',
    ])
    expect((stepsOf(create({ color: 3 }))[0]!.element as HTMLElement).style.getPropertyValue('--mz-series')).toBe('var(--mz-chart-3)')
  })

  it('shows the labels it is asked for', () => {
    expect(stepsOf(create({
      labels: ['value', 'conversion'],
    })).map(step => step.text())).toEqual([
      'Visited1,000–',
      'Signed up40040%',
      'Paid10025%',
    ])
    expect(stepsOf(create({
      labels: ['conversion', 'drop'],
    }))[1]!.text()).toBe('Signed up40% · -60%')
    expect(stepsOf(create({ labels: false })).map(step => step.text())).toEqual(['Visited', 'Signed up', 'Paid'])
  })

  it('writes values with format, as on an axis in the steps and whole in the tooltip', async () => {
    const wrapper = create({
      format: (value: number, place: string) => place === 'axis'
        ? `${value / 1000}k`
        : `${value} people`,
    })
    expect(wrapper.get('[data-step="1"]').text()).toContain('0.4k')
    await keyed(wrapper, 'ArrowRight')
    expect(document.body.textContent).toContain('400 people')
  })

  it('narrows below each other when vertical, with the bars as wide as their size', () => {
    const wrapper = create({ orientation: 'vertical' })
    expect(wrapper.attributes('data-orientation')).toBe('vertical')
    expect(bars(wrapper).map(bar => bar.style.width)).toEqual(['100%', '40%', '10%'])
    expect(bars(wrapper)[0]!.style.height).toBe('')
    // Nothing stands in for the first step's drop: it has a line of its own there.
    expect(stepsOf(wrapper)[0]!.text()).toBe('Visited1,000100%')
    expect(wrapper.get('[data-step="0"] span:last-child').attributes('style')).toBeUndefined()
  })

  it('is one tab stop, read with the arrow keys, and chosen with Enter', async () => {
    const wrapper = create()
    const plot = wrapper.get('[role=slider]')
    expect(plot.attributes('tabindex')).toBe('0')
    expect(plot.attributes('aria-label')).toBe('Signups')
    await keyed(wrapper, 'Home')
    expect(plot.attributes('aria-valuetext')).toBe('Visited: 1,000, 100%')
    await keyed(wrapper, 'ArrowRight')
    expect(plot.attributes('aria-valuetext')).toBe('Signed up: 400, 40%, From previous 40%')
    expect(wrapper.emitted('update:active')!.at(-1)).toEqual(['Signed up'])
    // One row: up and down do not leave it, and the end stays the end.
    await keyed(wrapper, 'ArrowDown')
    expect(plot.attributes('aria-valuenow')).toBe('1')
    await keyed(wrapper, 'End')
    await keyed(wrapper, 'ArrowRight')
    expect(plot.attributes('aria-valuenow')).toBe('2')
    await keyed(wrapper, 'Enter')
    expect(wrapper.emitted('select')).toEqual([
      [
        { step: steps[2], index: 2 },
      ],
    ])

    // Below each other, the arrow down is the next one.
    const vertical = create({ orientation: 'vertical' })
    await keyed(vertical, 'Home')
    await keyed(vertical, 'ArrowDown')
    expect(vertical.get('[role=slider]').attributes('aria-valuenow')).toBe('1')
  })

  it('shows the tooltip with the value, the share and the step before, and steps the others back', async () => {
    const wrapper = create()
    await keyed(wrapper, 'Home')
    await keyed(wrapper, 'ArrowRight')
    const tooltip = document.querySelector('.fixed')!
    expect(tooltip.textContent).toContain('Signed up')
    expect(tooltip.textContent).toContain('400 (40%)')
    expect(tooltip.textContent).toContain('From previous')
    expect(stepsOf(wrapper).map(step => step.attributes('data-dim') !== undefined)).toEqual([true, false, true])
    // Pointed at with the pointer, on the step it is over.
    await wrapper.get('[data-step="2"] [data-bar]').trigger('pointermove', { pointerType: 'mouse', clientX: 10, clientY: 10 })
    expect(wrapper.emitted('update:active')!.at(-1)).toEqual(['Paid'])
    await wrapper.get('[role=slider]').trigger('pointerleave', { pointerType: 'mouse' })
    expect(stepsOf(wrapper).every(step => step.attributes('data-dim') === undefined)).toBe(true)
  })

  it('gives the tooltip slot the step and the share of the one before', async () => {
    const wrapper = create({}, {}, {
      tooltip: ({ row, total }: any) => `${row.label} ${total}`,
    })
    await keyed(wrapper, 'End')
    expect(document.body.textContent).toContain('Paid 25%')
  })

  it('has skeletons while loading, and made-up steps with a text without values', () => {
    const loading = create({ steps: null, loading: true, placeholderSteps: 3 })
    expect(loading.attributes('aria-busy')).toBe('true')
    expect(loading.find('[role=slider]').exists()).toBe(false)
    expect(loading.findAll('[aria-hidden=true] > div')).toHaveLength(3)

    const empty = create({ steps: [] })
    expect(empty.attributes('data-empty')).toBe('')
    expect(empty.text()).toBe('No data')
    expect(create({
      steps: [
        { label: 'A', value: 0 },
      ],
      emptyText: 'Nothing yet',
    }).text()).toBe('Nothing yet')
  })

  it('takes ui per part, and a step\'s own ui wins over the funnel\'s', () => {
    const wrapper = create({
      steps: [
        steps[0],
        {
          ...steps[1],
          ui: { label: 'font-normal', bar: 'z-own' },
        },
      ],
      ui: {
        root: 'z-root',
        label: 'font-bold',
        bar: 'z-bar',
        dropped: 'z-dropped',
        conversion: 'z-conv',
        tooltip: 'z-tip',
      },
    })
    expect(wrapper.classes()).toContain('z-root')
    const labels = wrapper.findAll('[data-step] > span:first-child')
    expect(labels[0]!.classes()).toContain('font-bold')
    expect(labels[1]!.classes()).toContain('font-normal')
    expect(labels[1]!.classes()).not.toContain('font-bold')
    expect(wrapper.findAll('.z-bar')).toHaveLength(2)
    expect(wrapper.findAll('.z-own')).toHaveLength(1)
    expect(wrapper.findAll('.z-dropped')).toHaveLength(2)
    expect(wrapper.findAll('.z-conv')).toHaveLength(2)
  })

  it('takes the tooltip\'s and the skeleton\'s parts', async () => {
    const wrapper = create({
      ui: { tooltip: 'z-tip', tooltipValue: 'z-tip-value' },
    })
    await keyed(wrapper, 'Home')
    expect(document.querySelector('.z-tip')).not.toBeNull()
    expect(document.querySelector('.z-tip-value')!.textContent).toContain('1,000')
    const loading = create({
      steps: null,
      loading: true,
      ui: { skeleton: 'z-skeleton', skeletonBar: 'z-skeleton-bar' },
    })
    expect(loading.findAll('.z-skeleton').length).toBeGreaterThan(0)
  })

  it('is as large as its size, or its card\'s, in both themes', () => {
    for (const theme of ['material', 'normal']) {
      const text = (['xs', 'sm', 'md', 'lg', 'xl'] as const).map(size => create({ size }, { theme }).classes().find(cls => cls.startsWith('text-') && cls.includes('/')))
      expect(text).toEqual([
        'text-[0.6875rem]/4',
        'text-xs/4',
        'text-sm/5',
        'text-sm/5',
        'text-base/6',
      ])
      const thick = (['xs', 'xl'] as const).map(size => create({ size, orientation: 'vertical' }, { theme }).get('[data-bar]').element.parentElement!.className)
      expect(thick[0]).toContain('min-h-5')
      expect(thick[1]).toContain('min-h-12')
    }
    const inCard = mount(MCard, {
      props: { size: 'lg', title: 'Funnel' },
      slots: {
        default: () => h(MFunnelChart, { steps }),
      },
      ...withMuz(),
    })
    expect(inCard.get('figure').classes()).toContain('text-sm/5')
    expect(inCard.get('figure').classes()).not.toContain('text-xs/4')
  })

  it('takes the height of its bars and their corners', () => {
    const wrapper = create({ height: 120, radius: 'none' })
    expect((wrapper.get('[data-bar]').element.parentElement as HTMLElement).style.height).toBe('7.5rem')
    expect((wrapper.element as HTMLElement).style.getPropertyValue('--mz-bar-radius')).toBe('0px')
  })

  it('takes defaults from the provider', () => {
    const wrapper = create({}, {
      defaults: {
        MFunnelChart: {
          orientation: 'vertical',
          labels: ['value'],
        },
      },
    })
    expect(wrapper.attributes('data-orientation')).toBe('vertical')
    expect(stepsOf(wrapper)[1]!.text()).toBe('Signed up400')
  })

  it('renders on the server', async () => {
    const app = createSSRApp({
      render: () => h(MFunnelChart, { steps, label: 'Signups' }),
    })
    app.use(createMuz({ syncRoot: false }))
    const html = await renderToString(app)
    expect(html).toContain('role="slider"')
    expect(html).toContain('Signed up')
    expect(html).toContain('height:40%')
  })
})
