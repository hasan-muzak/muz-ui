import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { histogramInterval, MHistogram, MHistogramControls } from '../src/runtime'
import { clockText, floorTo, gapOf, pickStep, startsBetween, writeLike } from '../src/runtime/utils/histogram'
import { withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)
afterEach(() => vi.useRealTimers())

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const START = Date.parse('2026-12-05T14:00:00Z')

describe('time of the bars', () => {
  it('is a round one', () => {
    expect(pickStep(61_000)).toBe(2 * MINUTE)
    expect(pickStep(7 * HOUR)).toBe(12 * HOUR)
  })
  it('is made of whole steps of the counts, or their own', () => {
    expect(pickStep(MINUTE, 90_000)).toBe(90_000)
    expect(pickStep(100_000, 90_000)).toBe(15 * MINUTE)
    expect(gapOf([0, 5, 2, 2])).toBe(2)
    expect(gapOf([4])).toBe(0)
  })
  it('begins with the clocks of the zone, and weeks on a Monday', () => {
    // Midnight in Istanbul.
    expect(new Date(floorTo(START, 24 * HOUR, 3 * HOUR)).toISOString()).toBe('2026-12-04T21:00:00.000Z')
    expect(new Date(floorTo(START, 7 * 24 * HOUR, 0)).getUTCDay()).toBe(1)
    expect(startsBetween(START + 1, START + 2 * MINUTE, MINUTE, 0)).toEqual([START, START + MINUTE])
  })
  it('can be asked for, to count elsewhere', () => {
    expect(histogramInterval(['2026-12-05T14:00:00Z', '2026-12-05T15:00:00Z'])).toBe(MINUTE)
    expect(histogramInterval([0, 30 * 24 * HOUR], 30)).toBe(24 * HOUR)
  })
  it('is given back like it was given', () => {
    expect(writeLike(1, START)).toBe(START)
    expect(writeLike(new Date(), START)).toEqual(new Date(START))
    expect(writeLike('2026-01-01T00:00:00Z', START)).toBe('2026-12-05T14:00:00.000Z')
    expect(writeLike('2026-01-01T00:00', START)).toBe('2026-12-05T14:00:00')
  })
  it('is written as the language does, or as asked', () => {
    expect(clockText('en', { time: 'second' })(START)).toBe('2:00:00 PM')
    expect(clockText('en', { hour12: false })(START)).toBe('14:00')
    expect(clockText('tr', { date: true })(START)).toBe('5 Ara 14:00')
  })
})

describe('mHistogram', () => {
  const data = Array.from({ length: 60 }, (_, minute) => ({ time: START + minute * MINUTE, info: 4, error: minute % 2 }))
  const create = (props = {}, slots = {}) => mount(MHistogram, {
    props: {
      data,
      series: ['error', 'info'],
      range: [START, START + HOUR],
      label: 'Logs',
      disableAnimation: true,
      ...props,
    } as any,
    slots,
    ...withMuz(),
  })
  type Wrapper = ReturnType<typeof create>
  const plot = (wrapper: Wrapper) => wrapper.get('[aria-label=Logs]')
  const handle = (wrapper: Wrapper, name: string) => wrapper.get(`[role=slider][aria-label=${name}]`)
  const lastRange = (wrapper: Wrapper) => wrapper.emitted('update:range')?.at(-1)?.[0]
  const press = (wrapper: Wrapper, name: string) => wrapper.get(`button[aria-label="${name}"]`).trigger('click')

  it('says what is in a bar, and which one was chosen', async () => {
    const wrapper = create()
    await plot(wrapper).trigger('keydown', { key: 'End' })
    expect(plot(wrapper).attributes('aria-valuetext')).toBe('Dec 5, 2:59 PM – 3:00 PM: Info 4, Error 1, Total 5')
    await plot(wrapper).trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('select')).toEqual([
      [
        {
          from: START + 59 * MINUTE,
          to: START + HOUR,
          values: { error: 1, info: 4 },
          total: 5,
        },
      ],
    ])
  })
  it('counts single events by a field', () => {
    const events = [
      { at: START, level: 'error' },
      { at: START + 10, level: 'info' },
      { at: START + 20, level: 'info' },
      { at: START + HOUR, level: 'info' },
    ]
    const wrapper = create({ data: events, x: 'at', by: 'level' })
    // The last one is after the end.
    expect(wrapper.findAll('button').slice(0, 2).map(el => el.text())).toEqual(['Error1', 'Info2'])
  })
  it('leaves out what is hidden', async () => {
    const wrapper = create()
    await wrapper.findAll('button')[0]!.trigger('click')
    expect(wrapper.emitted('update:hidden')).toEqual([
      [
        ['error'],
      ],
    ])
    await plot(wrapper).trigger('keydown', { key: 'End' })
    expect(plot(wrapper).attributes('aria-valuetext')).toContain('Info 4')
    expect(plot(wrapper).attributes('aria-valuetext')).not.toContain('Error')
  })

  it('zooms around the middle and moves by half', async () => {
    const wrapper = create()
    await press(wrapper, 'Zoom in')
    expect(lastRange(wrapper)).toEqual([START + 15 * MINUTE, START + 45 * MINUTE])
    await wrapper.setProps({
      range: [START, START + HOUR],
    })
    await press(wrapper, 'Earlier')
    expect(lastRange(wrapper)).toEqual([START - 30 * MINUTE, START + 30 * MINUTE])
  })
  it('stays inside of what there is', async () => {
    const wrapper = create({ min: START - 10 * MINUTE, max: START + HOUR })
    expect(wrapper.get('button[aria-label=Later]').attributes()).toHaveProperty('disabled')
    await press(wrapper, 'Earlier')
    expect(lastRange(wrapper)).toEqual([START - 10 * MINUTE, START + 50 * MINUTE])
    await wrapper.setProps({
      range: [START, START + HOUR],
    })
    await press(wrapper, 'Zoom out')
    expect(lastRange(wrapper)).toEqual([START - 10 * MINUTE, START + HOUR])
    await wrapper.setProps({
      range: [START, START + 10_000],
    })
    expect(wrapper.get('button[aria-label="Zoom in"]').attributes()).toHaveProperty('disabled')
  })

  it('changes the range with the keys only when done', async () => {
    const wrapper = create()
    const start = handle(wrapper, 'Start')
    await start.trigger('keydown', { key: 'PageUp' })
    await start.trigger('keydown', { key: 'ArrowRight' })
    expect(start.attributes('aria-valuetext')).toContain('2:11')
    expect(lastRange(wrapper)).toBeUndefined()
    await start.trigger('keydown', { key: 'Escape' })
    expect(start.attributes('aria-valuetext')).toContain('2:00')
    await start.trigger('keydown', { key: 'PageUp' })
    await start.trigger('keydown', { key: 'Enter' })
    expect(lastRange(wrapper)).toEqual([START + 10 * MINUTE, START + HOUR])
  })
  it('writes the time of a handle only when it is near it, so the axis stays visible', async () => {
    const wrapper = create()
    const label = (name: string) => handle(wrapper, name).findAll('span').at(-1)!
    expect(label('Start').classes()).toContain('opacity-0')
    await handle(wrapper, 'Start').trigger('focus')
    expect(label('Start').classes()).not.toContain('opacity-0')
    expect(label('End').classes()).toContain('opacity-0')
    await handle(wrapper, 'Start').trigger('keydown', { key: 'PageUp' })
    expect(label('End').classes()).not.toContain('opacity-0')
  })
  it('can leave the band of the axis without a fill', () => {
    const strip = (wrapper: Wrapper) => wrapper.get('[aria-hidden=true].border-t-2')
    expect(strip(create()).classes()).toContain('bg-tone/10')
    expect(strip(create({ axisFill: false })).classes()).toContain('bg-transparent')
    expect(strip(create({ axisFill: false, readonly: true })).classes()).not.toContain('bg-on-surface/5')
  })
  it('keeps the start before the end', async () => {
    const wrapper = create()
    for (let index = 0; index < 9; index++)
      await handle(wrapper, 'End').trigger('keydown', { key: 'PageDown' })
    await handle(wrapper, 'End').trigger('keydown', { key: 'Enter' })
    expect(lastRange(wrapper)).toEqual([START, START + MINUTE])
  })
  it('does not choose a bar after dragging over them', async () => {
    const wrapper = create()
    const el = plot(wrapper)
    el.element.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 600,
      height: 72,
      right: 600,
      bottom: 72,
    }) as DOMRect
    el.element.setPointerCapture = () => {}
    const at = (clientX: number, buttons = 1) => ({
      clientX,
      buttons,
      button: 0,
      pointerType: 'mouse',
      pointerId: 1,
    })
    await el.trigger('pointerdown', at(105))
    await el.trigger('pointermove', at(255))
    expect(el.attributes('role')).toBe('slider')
    await el.trigger('pointerup', at(255, 0))
    await el.trigger('click')
    expect(lastRange(wrapper)).toEqual([START + 10 * MINUTE, START + 26 * MINUTE])
    expect(wrapper.emitted('select')).toBeUndefined()
  })

  it('goes on with the clock while it is live, and stops when someone goes back', async () => {
    vi.useFakeTimers({ now: START + 2 * HOUR })
    const wrapper = create({ live: true })
    await nextTick()
    expect(handle(wrapper, 'End').attributes('aria-valuetext')).toContain('4:00:00')
    await vi.advanceTimersByTimeAsync(10_000)
    expect(handle(wrapper, 'End').attributes('aria-valuetext')).toContain('4:00:10')
    expect(lastRange(wrapper)).toBeUndefined()
    await press(wrapper, 'Zoom in')
    expect(wrapper.emitted('update:live')).toBeUndefined()
    await wrapper.setProps({
      range: [START, START + HOUR],
    })
    await press(wrapper, 'Earlier')
    expect(wrapper.emitted('update:live')).toEqual([
      [false],
    ])
    expect(lastRange(wrapper)).toEqual([START + 30 * MINUTE + 10_000, START + 90 * MINUTE + 10_000])
  })
  it('shows what is in view elsewhere, when it is in the range', async () => {
    const wrapper = create({
      viewing: [START + 30 * MINUTE, START + 15 * MINUTE],
    })
    const marker = () => wrapper.find('[aria-label="In view"]')
    expect(marker().element.closest('[style*="left: 25%"]')).toBeTruthy()
    await wrapper.setProps({ viewing: START - HOUR })
    expect(marker().exists()).toBe(false)
  })
  it('has nothing to change when it is only to look at', () => {
    const wrapper = create({ readonly: true, series: 'info' })
    expect(wrapper.findAll('button')).toHaveLength(0)
    expect(wrapper.findAll('[role=slider]')).toHaveLength(1)
  })
  it('says that there is nothing', () => {
    expect(create({ data: [] }).text()).toContain('No events')
    expect(create({ data: null, loading: true }).text()).not.toContain('No events')
  })
  it('gets higher with its edge', async () => {
    const wrapper = create({ resizable: true })
    await wrapper.get('[role=separator]').trigger('keydown', { key: 'PageDown' })
    expect(wrapper.emitted('update:height')).toEqual([
      [112],
    ])
  })

  it('has its buttons somewhere else', async () => {
    const wrapper = create({ controls: false, live: false })
    expect(wrapper.find('button[aria-label="Zoom in"]').exists()).toBe(false)
    const controls = mount(MHistogramControls, {
      props: { for: wrapper.vm as any },
      ...withMuz(),
    })
    expect(controls.findAll('button')[0]!.text()).toBe('Live')
    await controls.get('button[aria-label="Zoom in"]').trigger('click')
    expect(lastRange(wrapper)).toEqual([START + 15 * MINUTE, START + 45 * MINUTE])
    // On the server there is no histogram yet.
    expect(mount(MHistogramControls, {
      props: { for: null },
      ...withMuz(),
    }).findAll('button[disabled]')).toHaveLength(2)
  })
})
