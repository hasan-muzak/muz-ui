import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { MNotifications, relativeTime } from '../src/runtime'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const NOW = Date.UTC(2026, 0, 10, 12)
const items = [
  {
    id: 1,
    category: 'Billing',
    time: NOW - 2 * 60_000,
    icon: 'receipt_long',
    title: 'Invoice paid',
    description: 'November',
    unread: true,
    actions: [
      { label: 'Open', value: 'open' },
    ],
  },
  {
    id: 2,
    category: 'Team',
    time: NOW - 26 * 3_600_000,
    icon: 'group',
    title: 'Ada joined',
    body: 'Say hello.\nShe starts Monday.',
    unread: true,
  },
  {
    id: 3,
    time: 'Last week',
    icon: 'shield',
    title: 'New sign-in',
  },
]

describe('relativeTime', () => {
  it('says how long ago, and now under a minute', () => {
    expect(relativeTime(NOW - 10_000, NOW)).toBe('now')
    expect(relativeTime(NOW - 2 * 60_000, NOW)).toBe('2 minutes ago')
    expect(relativeTime(NOW - 26 * 3_600_000, NOW)).toBe('yesterday')
    expect(relativeTime(NOW + 3 * 86_400_000, NOW)).toBe('in 3 days')
    expect(relativeTime(NOW - 400 * 86_400_000, NOW)).toBe('last year')
  })
})

describe('mNotifications', () => {
  const box = (props = {}) => mount(MNotifications, {
    props: {
      items,
      inline: true,
      now: NOW,
      disableAnimation: true,
      ...props,
    },
    ...withMuz(),
    attachTo: document.body,
  })
  const rows = (wrapper: ReturnType<typeof box>) => wrapper.findAll('li > button')

  it('lists them with where they come from, when, and a dot when not read', () => {
    const wrapper = box()
    expect(rows(wrapper)).toHaveLength(3)
    expect(rows(wrapper)[0]!.text()).toContain('Billing·2 minutes ago')
    expect(rows(wrapper)[2]!.text()).toContain('Last week')
    expect(rows(wrapper).map(row => row.attributes('data-unread') !== undefined)).toEqual([true, true, false])
    expect(wrapper.get('time').attributes('datetime')).toBe(new Date(NOW - 2 * 60_000).toISOString())
  })

  it('shows only the unread ones in Unread, and says when all are read', async () => {
    const wrapper = box({ tab: 'unread' })
    expect(rows(wrapper)).toHaveLength(2)
    await wrapper.findAll('button').find(button => button.text() === 'Mark all as read')!.trigger('click')
    expect(wrapper.emitted('read')![0]).toEqual([
      [1, 2],
    ])
    expect(rows(wrapper)).toHaveLength(0)
    expect(wrapper.text()).toContain('You are all caught up')
  })

  it('opens one with its whole text and a way back, and reads it', async () => {
    const wrapper = box()
    await rows(wrapper)[1]!.trigger('click')
    expect(wrapper.emitted('select')![0]![0]).toMatchObject({ id: 2 })
    expect(wrapper.emitted('read')![0]).toEqual([
      [2],
    ])
    expect(wrapper.emitted('update:opened')![0]).toEqual([2])
    await wrapper.setProps({ opened: 2 })
    expect(wrapper.get('h3').text()).toBe('Ada joined')
    expect(wrapper.text()).toContain('Say hello.\nShe starts Monday.')
    const back = wrapper.get('button[aria-label="Back"]')
    await nextTick()
    expect(document.activeElement).toBe(back.element)
    await back.trigger('click')
    expect(wrapper.emitted('update:opened')!.at(-1)).toEqual([null])
  })

  it('sends the buttons of an opened one', async () => {
    const wrapper = box({ opened: 1 })
    await wrapper.findAll('button').find(button => button.text() === 'Open')!.trigger('click')
    expect(wrapper.emitted('action')![0]).toEqual([
      { label: 'Open', value: 'open' },
      items[0],
    ])
  })

  it('only selects without detail', async () => {
    const wrapper = box({ detail: false })
    await rows(wrapper)[0]!.trigger('click')
    expect(wrapper.emitted('select')).toHaveLength(1)
    expect(wrapper.emitted('update:opened')).toBeUndefined()
  })

  it('has skeletons while the first ones load, and says when there are none', () => {
    const loading = box({ items: null, loading: true })
    expect(loading.get('section').attributes('aria-busy')).toBe('true')
    expect(loading.findAll('li')).toHaveLength(0)
    // The avatar's place is a circle, not a line of text.
    const avatar = loading.find('.size-10')
    expect(avatar.classes()).toContain('rounded-full')
    expect(avatar.find('span').classes()).toContain('size-full')
    expect(box({ items: [] }).text()).toContain('No notifications yet')
  })

  it('is a bell with the count of unread ones without inline', () => {
    const wrapper = box({ inline: false })
    expect(wrapper.get('button').attributes('aria-label')).toBe('Notifications, 2 unread')
    expect(wrapper.text()).toContain('2')
    expect(wrapper.find('section').exists()).toBe(false)
  })

  it('writes the time once mounted when there is no now', async () => {
    const wrapper = box({
      now: undefined,
      items: [
        { id: 1, title: 'A', time: Date.now() - 3 * 60_000 },
      ],
    })
    await nextTick()
    expect(wrapper.get('time').text()).toBe('3 minutes ago')
  })
})
