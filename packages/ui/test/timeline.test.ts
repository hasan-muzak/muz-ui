import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { MTimeline, MTimelineItem } from '../src/runtime'
import { withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const items = [
  {
    title: 'Placed',
    description: 'By phone',
    time: '09:30',
    datetime: '2026-12-05T09:30',
  },
  {
    title: 'Sent',
    time: '10:00',
    icon: 'local_shipping',
    color: 'success' as const,
    lineColor: 'success' as const,
    line: 'dashed' as const,
  },
  { title: 'Delivered' },
]
function timeline(props: object = {}, slots: object = {}) {
  const wrapper = mount(MTimeline, {
    ...withMuz(),
    props: { items, ...props } as any,
    slots,
  })
  return {
    wrapper,
    events: () => wrapper.findAll('ol > li'),
  }
}

describe('mTimeline', () => {
  it('is a list of what happened, with the time before the text when it is opposite', () => {
    const { wrapper, events } = timeline()
    expect(wrapper.find('ol').attributes('role')).toBe('list')
    expect(events().map(event => event.text().replace(/\s+/g, ' '))).toEqual(['Placed09:30By phone', 'local_shippingSent10:00', 'Delivered'])
    expect(timeline({ timePlacement: 'opposite' }).events()[0]!.text()).toMatch(/^09:30/)
    expect(timeline({ side: 'alternate' }).events()[0]!.text()).toMatch(/^09:30/)
  })

  it('has a real time when it is given one', () => {
    const { wrapper } = timeline()
    expect(wrapper.findAll('time').map(time => time.attributes('datetime'))).toEqual(['2026-12-05T09:30'])
  })

  it('tells the next event what its line looks like', () => {
    const { events } = timeline({ lineColor: 'primary' })
    expect(events().map(event => event.attributes('data-mz-line'))).toEqual(['primary', 'success', 'primary'])
    expect(events().map(event => event.attributes('data-mz-dashed'))).toEqual([undefined, '', undefined])
  })

  it('makes room for what is in a circle', () => {
    const { events } = timeline()
    expect(events().map(event => event.attributes('data-mz-dot'))).toEqual(['empty', 'full', 'empty'])
  })

  it('takes events as components, and headings without a circle', () => {
    const { events } = timeline({ color: 'error' }, {
      default: () => [
        h(MTimelineItem, { heading: true, title: 'Today' }),
        h(MTimelineItem, { title: 'Paid', loading: true }, {
          default: () => h('button', 'Receipt'),
        }),
      ],
    })
    expect(events()).toHaveLength(2)
    expect(events()[0]!.attributes('data-mz-dot')).toBe('none')
    expect(events()[1]!.classes()).toContain('tone-error')
    expect(events()[1]!.find('button').exists()).toBe(true)
  })

  it('gives its slots the item, and leaves the others alone', () => {
    const { events } = timeline({}, {
      title: ({ item, index }: any) => `${index + 1}. ${item.title}`,
    })
    expect(events()[0]!.text()).toContain('1. Placed')
    expect(events()[0]!.text()).toContain('09:30')
    expect(events()[1]!.text()).toContain('local_shipping')
  })

  it('keeps an event on a side only where there are two', () => {
    const own = {
      items: [
        { title: 'One', side: 'start' },
      ],
    }
    const column = (props: object) => timeline({
      ...own,
      ...props,
    }).events()[0]!.classes().filter(name => name.includes('--mz-side-content'))
    expect(column({})).toEqual(['[--mz-side-content:3]'])
    expect(column({ side: 'alternate' })).toEqual(['[--mz-side-content:3]', '@md:[--mz-side-content:1]'])
    expect(column({ orientation: 'horizontal' })).toEqual(['[--mz-side-content:1]'])
  })

  it('takes sizes in rem', () => {
    const style = timeline({ dotSize: 40, gap: '2em', lineInset: 0 }).wrapper.attributes('style')
    expect(style).toContain('--mz-dot-full: 2.5rem')
    expect(style).toContain('--mz-timeline-gap: 2em')
    expect(style).toContain('--mz-line-inset: 0rem')
  })
})
