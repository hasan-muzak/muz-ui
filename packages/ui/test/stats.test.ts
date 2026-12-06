import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { MStats } from '../src/runtime'
import { ssr } from './landing-utils'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const items = [
  {
    value: '99.99',
    unit: '%',
    label: 'Uptime',
    description: 'Last twelve months.',
    icon: 'bolt',
  },
  { value: '31', unit: 'ms', label: 'Latency' },
]

describe('mStats', () => {
  it('is a description list: each label with its figure, the figure shown first', () => {
    const wrapper = mount(MStats, {
      props: { items, title: 'In numbers' },
      ...withMuz(),
    })
    expect(wrapper.get('h2').text()).toBe('In numbers')
    const cells = wrapper.findAll('dl > div')
    expect(cells).toHaveLength(2)
    expect(cells[0]!.get('dt').text()).toBe('Uptime')
    const value = cells[0]!.findAll('dd').find(dd => dd.text().startsWith('99.99'))!
    expect(value.text()).toBe('99.99%')
    expect(value.classes()).toContain('order-first')
    expect(cells[0]!.get('[aria-hidden="true"]').find('[data-mz-icon]').exists()).toBe(true)
  })

  it('has as many columns as figures, up to four, and two beside a heading', () => {
    const row = mount(MStats, {
      props: { items },
      ...withMuz(),
    })
    expect(row.get('dl').classes()).toContain('@2xl:grid-cols-2')
    const aside = mount(MStats, {
      props: {
        items: [
          ...items,
          ...items,
          ...items,
        ],
        layout: 'aside',
      },
      ...withMuz(),
    })
    expect(aside.get('dl').classes()).not.toContain('@4xl:grid-cols-4')
  })

  it('takes Normal\'s recipe with the same parts', () => {
    const wrapper = mount(MStats, {
      props: { items, look: 'cards' },
      ...withMuz({ theme: 'normal' }),
    })
    expect(wrapper.get('dl > div').classes()).toContain('rounded-md')
  })

  it('renders on the server without marks, which are measured in the browser', async () => {
    const html = await ssr(MStats, { items })
    expect(html).toContain('99.99')
    expect(html).toContain('data-mz-frame-marks')
    expect(html).not.toContain('size-[0.5rem]')
  })
})
