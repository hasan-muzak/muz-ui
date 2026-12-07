<script setup lang="ts">
import type { ButtonSlots } from '../button/button'
import type { ChartTooltipScope } from '../chart/chart'
import type { RippleSlots } from '../ripple/ripple'
import type { HistogramBar, HistogramControlsSlots, HistogramProps, HistogramRange, HistogramSeries, HistogramTime, HistogramTooltipScope } from './histogram'
import { useElementSize, useIntervalFn } from '@vueuse/core'
import { computed, onMounted, reactive, ref, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import ChartLegend from '../../internal/ChartLegend.vue'
import ChartTooltip from '../../internal/ChartTooltip.vue'
import { useChartPointer } from '../../internal/useChartPointer'
import { createScale, offsetOf, readMoment, readSeries, readValue, valueText } from '../../utils/chart'
import { withParts } from '../../utils/chart-parts'
import { barStep, clockText, floorTo, gapOf, pickStep, startsBetween, stepLabel, writeLike } from '../../utils/histogram'
import { toLength } from '../../utils/length'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi, mergeUi } from '../../utils/ui'
import MButton from '../button/Button.vue'
import { chartMaterial } from '../chart/chart.material'
import { chartNormal } from '../chart/chart.normal'
import MIcon from '../icon/Icon.vue'
import { histogramMaterial } from './histogram.material'
import { histogramNormal } from './histogram.normal'
import HistogramControls from './HistogramControls.vue'

const _props = withDefaults(defineProps<HistogramProps>(), {
  x: 'time',
  bars: 60,
  minSpan: 10_000,
  timeZone: 'UTC',
  color: 'primary',
  yAxis: true,
  axisFill: true,
  controls: true,
  tooltip: true,
  emptyText: 'No events',
  countLabel: 'Events',
  totalLabel: 'Total',
  liveLabel: 'Live',
  zoomInLabel: 'Zoom in',
  zoomOutLabel: 'Zoom out',
  backLabel: 'Earlier',
  forwardLabel: 'Later',
  startLabel: 'Start',
  endLabel: 'End',
  viewingLabel: 'In view',
  resizeLabel: 'Height',
  // Would otherwise be `false` when absent.
  legend: undefined,
  hour12: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A bar was clicked, or chosen with Enter: go to its time. */
  select: [bar: HistogramBar]
}>()
defineSlots<{
  /** Before the buttons above the bars. */
  controls?: () => unknown
  /** Replaces what is in the tooltip. Receives `from`, `to`, `title`, `items`, `values` and `total`. */
  tooltip?: (props: HistogramTooltipScope) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()
/** The time that is shown. Zooming, moving and dragging change it, so load the events for it. Given back like it was given. While `live`, it only says how long. */
const range = defineModel<HistogramRange>('range')
/** Moves on with the clock, for events that arrive. Going back or choosing a part of it ends it, zooming does not. Has a button when it is given. */
const live = defineModel<boolean | undefined>('live', { default: undefined })
/** Keys of the series that are hidden in the legend. Works without `v-model` too. */
const hidden = defineModel<string[]>('hidden', {
  default: () => [],
})
/** How high the bars are, in pixels at the usual root size. Changes when `resizable`. */
const height = defineModel<number>('height', { default: 72 })

const props = useDefaults(_props, 'MHistogram')
const { locale } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: histogramMaterial, normal: histogramNormal })
const chartRecipe = useThemeRecipe({ material: chartMaterial, normal: chartNormal })
/** Every part with what `ui` adds to it. */
const ui = computed(() => withParts(recipe.value({ readonly: !!props.readonly, loading: !!props.loading, axisFill: props.axisFill }), props.ui))
/** What it shares with the charts: the legend and the tooltip, with what `ui` adds to them. */
const chartUi = computed(() => withParts(chartRecipe.value({ type: 'bar' }), props.ui))
/** The arrows at the sides, whose own part is `pan`. */
const panUi = computed(() => ({
  ...forwardUi<ButtonSlots>(props.ui, 'pan'),
  root: undefined,
}))
/**
 * The buttons of `controls`: theirs are `controls…`, and `live` and `pulse` are the histogram's own
 * too. Their box takes no part: the histogram's `controls` is on the box around it.
 */
const controlsUi = computed(() => mergeUi<HistogramControlsSlots>({ live: props.ui?.live, pulse: props.ui?.pulse }, forwardUi<HistogramControlsSlots>(props.ui, 'controls')))

/* ── Time ── */

const data = computed(() => props.data ?? [])
const sample = computed<HistogramTime | undefined>(() => range.value?.[0] ?? data.value[0]?.[props.x])
/** Text without a zone is what the clocks showed, so there is nothing to add to it. */
const isWall = computed(() => typeof writeLike(sample.value, 0) === 'string' && !String(writeLike(sample.value, 0)).endsWith('Z'))
const read = (time: HistogramTime): number => readMoment(time, 'UTC')[0]
const offsets = new Map<string, number>()
function offsetAt(time: number): number {
  if (isWall.value || props.timeZone === 'UTC')
    return 0
  // It can only change with an hour. Asking is slow, and there may be a lot of events.
  const key = `${props.timeZone}/${Math.floor(time / 900_000)}`
  if (!offsets.has(key))
    offsets.set(key, offsetOf(time, props.timeZone))
  return offsets.get(key)!
}
const times = computed(() => data.value.map(row => read(row[props.x])))

const given = computed<[number, number]>(() => {
  if (range.value) {
    const [from, to] = range.value.map(read) as [number, number]
    return [
      from,
      Math.max(to, from + 1),
    ]
  }
  const known = times.value.filter(Number.isFinite)
  if (!known.length)
    return [0, 3_600_000]
  const from = known.reduce((a, b) => Math.min(a, b))
  const to = known.reduce((a, b) => Math.max(a, b))
  return [from, to + (gapOf(known) || 60_000)]
})
const span = computed(() => given.value[1] - given.value[0])

/** Not on the server, whose clock is another one. */
const now = ref<number>()
/**
 * Live, the view steps a whole second at a time, without sliding: a slide that never stops
 * looks restless. The clock is read four times a second, so a step comes on time, and the
 * same second again changes nothing.
 */
const unit = computed(() => props.minSpan < 1000
  ? 1
  : 1000)
function tick(): void {
  const time = Date.now()
  const wall = isWall.value
    ? time + offsetOf(time, props.timeZone)
    : time
  now.value = Math.floor(wall / unit.value) * unit.value
}
const view = computed<[number, number]>(() => live.value && now.value !== undefined
  ? [now.value - span.value, now.value]
  : given.value)
const place = (time: number): number => (time - view.value[0]) / span.value * 100

/* ── Bars ── */

const series = computed(() => {
  const given = props.series === undefined
    ? [
        { key: '', name: props.countLabel },
      ]
    : [props.series].flat().map(entry => typeof entry === 'string'
        ? { key: entry }
        : entry)
  return readSeries(given.length === 1
    ? [
        { color: props.color, ...given[0]! },
      ]
    : given) as (HistogramSeries & { name: string, css: string })[]
})
const shown = computed(() => series.value.filter(({ key }) => !hidden.value.includes(key)))

const interval = computed(() => {
  if (props.interval)
    return props.interval
  // Single events have no steps of their own.
  const gap = props.by === undefined && props.series !== undefined
    ? gapOf(times.value)
    : 0
  return barStep(span.value, props.bars, gap)
})
/** By the time it begins: how many of each series. A bit more than is seen, for what slides in. */
const counts = computed(() => {
  const all = new Map<number, number[]>()
  const keys = series.value.map(({ key }) => key)
  // While it moves this must not be done again with each tick.
  const [from, to] = given.value
  const least = from - span.value
  const most = live.value
    ? Infinity
    : to + span.value
  times.value.forEach((time, index) => {
    if (!(time >= least && time <= most))
      return
    const row = data.value[index]!
    const start = floorTo(time, interval.value, offsetAt(time))
    const list = all.get(start) ?? keys.map(() => 0)
    keys.forEach((key, which) => {
      list[which]! += props.by !== undefined
        ? Number(String(row[props.by]) === key)
        : props.series === undefined
          ? 1
          : Math.max(0, readValue(row[key]) ?? 0)
    })
    all.set(start, list)
  })
  return all
})
interface Bin {
  start: number
  counts: number[]
  total: number
}
function binAt(start: number): Bin {
  const list = counts.value.get(start)
  const own = series.value.map(({ key }, index) => hidden.value.includes(key)
    ? 0
    : list?.[index] ?? 0)
  return {
    start,
    counts: own,
    total: own.reduce((sum, count) => sum + count, 0),
  }
}
/** All in view, also those without events. */
const bins = computed(() => startsBetween(view.value[0], view.value[1], interval.value, offsetAt(view.value[0])).map(binAt))
/** What is drawn: those with events, and the neighbours. */
const drawn = computed(() => [
  ...counts.value.keys(),
]
  .filter(start => start + interval.value > view.value[0] - span.value / 2 && start < view.value[1] + span.value / 2)
  .map(binAt)
  .filter(({ total }) => total > 0))
const sums = computed(() => series.value.map((_, index) => bins.value.reduce((sum, { start }) => sum + (counts.value.get(start)?.[index] ?? 0), 0)))
const isEmpty = computed(() => !bins.value.some(({ total }) => total > 0))

const scale = computed(() => createScale([
  bins.value.map(({ total }) => [0, total]),
], { count: 3 }))
const text = computed(() => valueText(props.format, locale.value, scale.value))
/** Only the ends when it is low. */
const ticks = computed(() => height.value < 110
  ? [0, scale.value.max]
  : scale.value.ticks)
/** The widest there could be, so that the bars do not move when there are more events. */
const yRoom = computed(() => `${Math.max(3, ...scale.value.ticks.map(value => text.value.axis(value).length))}ch`)

/**
 * The bars are on a track that is moved, in place of each bar. It begins where the view was
 * when its length changed. With another length there are other bars anyway.
 */
const origin = ref(given.value[0])
watch(view, (to, from) => {
  // Far away it would only slide past nothing.
  if (to[1] - to[0] !== from[1] - from[0] || Math.abs(to[0] - from[0]) > span.value * 1.5)
    origin.value = to[0]
}, { flush: 'sync' })
const trackStyle = computed(() => ({
  transform: `translateX(${-(view.value[0] - origin.value) / span.value * 100}%)`,
  transition: animationDisabled.value || live.value
    ? undefined
    : 'transform calc(300ms * var(--mz-motion-scale)) var(--mz-ease-standard)',
}))
function barStyle({ start, total }: Bin): Record<string, string> {
  const width = interval.value / span.value * 100
  return {
    left: `${(start - origin.value) / span.value * 100}%`,
    width: `${width}%`,
    height: `${Math.max(0, scale.value.at(total))}%`,
    paddingInline: `min(1.5px, ${width * 0.12}%)`,
  }
}

/* ── Text ── */

const main = useTemplateRef<HTMLElement>('main')
const size = useElementSize(main)
/** Until it is measured, and on the server. */
const width = computed(() => size.width.value || 600)
const wall = (time: number): number => time + offsetAt(time)
/** Of a label at a handle. */
const textWidth = (label: string): number => label.length * 6.4 + 14
const isSameDay = computed(() => Math.floor(wall(view.value[0]) / 86_400_000) === Math.floor((wall(view.value[1]) - 1) / 86_400_000))
const precision = computed(() => span.value < 10_000
  ? 'millisecond' as const
  : span.value <= 86_400_000 * 2
    ? 'second' as const
    : 'minute' as const)
/** The two ends are beside each other, so they are as exact as there is room for. */
const endText = computed(() => {
  const isWide = width.value >= 460 || !isSameDay.value
  const looks = [
    { date: isWide, time: precision.value },
    { date: isWide, time: 'minute' as const },
    { date: false, time: precision.value },
    { date: false, time: 'minute' as const },
  ].map(look => clockText(locale.value, { ...look, hour12: props.hour12 }))
  const write = looks.find(look => textWidth(look(wall(view.value[0]))) + textWidth(look(wall(view.value[1]))) + 8 <= width.value) ?? looks.at(-1)!
  return (time: number) => write(wall(time))
})
const endWidth = computed(() => textWidth(endText.value(view.value[0])))

const pending = ref<{ from: number, to: number }>()
/** The range that is dragged, and else the edges. Its labels go outside where there is no room between them. */
const edges = computed(() => {
  const from = pending.value
    ? place(pending.value.from)
    : 0
  const to = pending.value
    ? place(pending.value.to)
    : 100
  const isTight = (to - from) / 100 * width.value < endWidth.value * 2 + 8
  return {
    from,
    to,
    isStartOutside: isTight && from / 100 * width.value > endWidth.value,
    isEndOutside: isTight && (100 - to) / 100 * width.value > endWidth.value,
  }
})

/**
 * The handle that is pointed at or has focus. Its time is only written then, and while the
 * range changes: at rest the ends of the axis would be under it, and the range is shown by
 * the handles themselves.
 */
const near = ref<'from' | 'to'>()
const isWritten = (side: 'from' | 'to'): boolean => !!pending.value || near.value === side
/** Where the labels of the handles are, in pixels. One of the axis would stick out of them. */
const endLabels = computed(() => {
  const { from, to, isStartOutside, isEndOutside } = edges.value
  const room = endWidth.value
  const start = from / 100 * width.value
  const end = to / 100 * width.value
  return [
    isWritten('from') && (isStartOutside
      ? [start - room, start]
      : [start, start + room]),
    isWritten('to') && (isEndOutside
      ? [end, end + room]
      : [end - room, end]),
  ].filter(label => !!label) as [number, number][]
})
const marks = computed(() => {
  // As wide as the widest text it can have, and some space.
  const step = pickStep(span.value * 84 / width.value, 1000)
  const write = stepLabel(locale.value, step, props.hour12)
  const [from, to] = view.value
  return startsBetween(from - step, to + step, step, offsetAt(from)).map((time) => {
    const label = write(wall(time))
    const half = label.length * 3.1
    const x = place(time) / 100 * width.value
    return {
      time,
      at: (time - origin.value) / span.value * 100,
      text: label,
      isClear: x >= half && x <= width.value - half && (props.readonly || endLabels.value.every(([start, end]) => x + half + 6 < start || x - half - 6 > end)),
    }
  })
})

/* ── Pointing at it ── */

const plot = useTemplateRef<HTMLElement>('plot')
/** Where a press on the bars began. It is a part of them once it has moved. */
let brush: { x: number, time: number } | undefined
let wasBrushed = false
/** Of the bar that is pointed at. Not its index, which changes while it moves. */
const activeStart = ref<number | null>(null)
const active = computed({
  get: () => {
    const at = bins.value.findIndex(({ start }) => start === activeStart.value)
    return at < 0
      ? null
      : at
  },
  set: (index) => {
    activeStart.value = index === null
      ? null
      : bins.value[index]?.start ?? null
  },
})
const give = (time: number): HistogramTime => writeLike(sample.value, time)
function scopeOf(index: number): HistogramTooltipScope {
  const bin = bins.value[index]!
  const end = bin.start + interval.value
  const isDay = interval.value % 86_400_000 === 0
  const time = interval.value < 1000
    ? 'millisecond' as const
    : interval.value % 60_000
      ? 'second' as const
      : 'minute' as const
  const first = clockText(locale.value, { date: true, time: !isDay && time, hour12: props.hour12 })
  const last = clockText(locale.value, { date: isDay, time: !isDay && time, hour12: props.hour12 })
  const from = first(wall(bin.start))
  const to = last(wall(isDay
    ? end - 1
    : end))
  return {
    from: give(bin.start),
    to: give(end),
    values: Object.fromEntries(shown.value.map(({ key }) => [key, bin.counts[series.value.findIndex(entry => entry.key === key)]!])),
    total: bin.total,
    title: from === to
      ? from
      : `${from} – ${to}`,
    // The one at the top first, like the bar.
    items: series.value.map((entry, which) => ({
      key: entry.key,
      name: entry.name,
      color: entry.css,
      value: bin.counts[which]!,
      text: text.value.full(bin.counts[which]!),
    })).filter(({ key }) => !hidden.value.includes(key)).reverse(),
  }
}
function timeAt(clientX: number): number {
  const box = plot.value!.getBoundingClientRect()
  return view.value[0] + Math.max(0, Math.min(1, (clientX - box.left) / box.width)) * span.value
}
const { isHere, pointer, current, attributes, listeners, leave } = useChartPointer({
  plot,
  active,
  count: () => bins.value.length,
  enabled: () => !isEmpty.value,
  indexAt: (event) => {
    if (pending.value)
      return undefined
    const time = timeAt(event.clientX)
    const index = bins.value.findLastIndex(({ start }) => start <= time)
    return index < 0
      ? undefined
      : index
  },
  placeOf(index, event) {
    const box = plot.value!.getBoundingClientRect()
    const bin = bins.value[index]!
    const at = Math.max(0, Math.min(100, place(bin.start + interval.value / 2)))
    return {
      x: box.left + box.width * at / 100,
      y: event?.pointerType === 'mouse'
        ? event.clientY
        : box.top + box.height * (1 - scale.value.at(bin.total) / 100),
    }
  },
  spoken: (index) => {
    const { title, items, total } = scopeOf(index)
    return `${title}: ${items.map(item => `${item.name} ${item.text}`).join(', ')}${items.length > 1
      ? `, ${props.totalLabel} ${text.value.full(total)}`
      : ''}`
  },
  choose: (index) => {
    if (wasBrushed)
      return
    const { from, to, values, total } = scopeOf(index)
    emit('select', { from, to, values, total })
  },
})
const scope = computed(() => current.value === undefined
  ? undefined
  : scopeOf(current.value))
const tooltipScope = computed<ChartTooltipScope | undefined>(() => scope.value && {
  index: current.value!,
  row: scope.value.values,
  title: scope.value.title,
  items: scope.value.items,
  ...(scope.value.items.length > 1 && {
    total: text.value.full(scope.value.total),
  }),
})

/* ── Going through time ── */

// It stands still while someone reads a bar or drags, and catches up after that.
const clock = useIntervalFn(tick, 250, { immediate: false })
onMounted(() => {
  watch([live, isHere, pending], () => {
    clock.pause()
    if (!live.value || isHere.value || pending.value)
      return
    tick()
    clock.resume()
  }, { immediate: true })
})

const limits = computed(() => ({
  min: props.min === undefined
    ? -Infinity
    : read(props.min),
  max: props.max === undefined
    ? Infinity
    : read(props.max),
}))
/** Live it only gets another length. The newest is what someone wants to see. */
function goLive(length: number): void {
  tick()
  const least = Math.max(props.minSpan, Math.min(length, now.value! - limits.value.min))
  range.value = [
    give(Math.round(now.value! - least)),
    give(now.value!),
  ]
}
/** Moved back inside of what there is, and shorter when there is not that much. */
function go(from: number, to: number): void {
  const { min, max } = limits.value
  // Nobody asks for a part of a second, unless it is about less than one.
  const round = (time: number): number => Math.round(time / unit.value) * unit.value
  const length = Math.min(Math.max(props.minSpan, round(to - from)), max - min)
  const first = round(to - from < length
    ? (from + to - length) / 2
    : from)
  const start = Math.max(min, Math.min(max - length, first))
  const end = start + length
  // Before `live` ends: that would go back to where it began.
  range.value = [
    give(start),
    give(end),
  ]
  if (live.value)
    live.value = false
}
const can = computed(() => ({
  zoomIn: !props.readonly && span.value > props.minSpan,
  zoomOut: !props.readonly && span.value < limits.value.max - limits.value.min,
  back: !props.readonly && view.value[0] > limits.value.min,
  forward: !props.readonly && !live.value && view.value[1] < limits.value.max,
}))
function zoomIn(): void {
  const [from, to] = view.value
  if (!can.value.zoomIn)
    return
  if (live.value)
    goLive(span.value / 2)
  else
    go(from + span.value / 4, to - span.value / 4)
}
function zoomOut(): void {
  const [from, to] = view.value
  if (!can.value.zoomOut)
    return
  if (live.value)
    goLive(span.value * 2)
  else
    go(from - span.value / 2, to + span.value / 2)
}
function back(): void {
  if (can.value.back)
    go(view.value[0] - span.value / 2, view.value[1] - span.value / 2)
}
function forward(): void {
  if (can.value.forward)
    go(view.value[0] + span.value / 2, view.value[1] + span.value / 2)
}
function toggleLive(): void {
  if (live.value) {
    go(...view.value)
    return
  }
  goLive(span.value)
  live.value = true
}

/* ── Dragging a part of it ── */

/** Nearest place between two bars, but not outside. */
function snap(time: number): number {
  const start = floorTo(time + interval.value / 2, interval.value, offsetAt(time))
  return Math.max(view.value[0], Math.min(view.value[1], start))
}
function finish(): void {
  const chosen = pending.value
  pending.value = undefined
  if (chosen && (chosen.from > view.value[0] || chosen.to < view.value[1]))
    go(chosen.from, chosen.to)
}
function move(side: 'from' | 'to', time: number): void {
  const chosen = pending.value ?? { from: view.value[0], to: view.value[1] }
  pending.value = side === 'from'
    ? {
        ...chosen,
        from: Math.min(snap(time), chosen.to - interval.value),
      }
    : {
        ...chosen,
        to: Math.max(snap(time), chosen.from + interval.value),
      }
}
function grab(event: PointerEvent): void {
  if (event.button)
    return
  const handle = event.currentTarget as HTMLElement
  handle.setPointerCapture(event.pointerId)
  leave()
}
function dragHandle(side: 'from' | 'to', event: PointerEvent): void {
  if ((event.currentTarget as HTMLElement).hasPointerCapture(event.pointerId))
    move(side, timeAt(event.clientX))
}
/** With the keys it is only done with Enter, or somewhere else. Each step would be a new range otherwise. */
function onHandleKey(side: 'from' | 'to', event: KeyboardEvent): void {
  const at = pending.value?.[side] ?? view.value[side === 'from'
    ? 0
    : 1]
  const steps = ({
    ArrowLeft: -1,
    ArrowDown: -1,
    ArrowRight: 1,
    ArrowUp: 1,
    PageDown: -10,
    PageUp: 10,
  } as Record<string, number>)[event.key]
  if (steps) {
    event.preventDefault()
    move(side, at + steps * interval.value)
  }
  else if (event.key === 'Enter') {
    finish()
  }
  else if (event.key === 'Escape' && pending.value) {
    event.stopPropagation()
    pending.value = undefined
  }
}

const isBrushing = ref(false)
function onPlotDown(event: PointerEvent): void {
  wasBrushed = false
  // A finger looks at the bars. It has the handles to choose with.
  if (!props.readonly && !event.button && event.pointerType !== 'touch') {
    brush = {
      x: event.clientX,
      time: timeAt(event.clientX),
    }
  }
}
function onPlotMove(event: PointerEvent): void {
  if (!brush)
    return
  if (!event.buttons) {
    brush = undefined
    return
  }
  if (!isBrushing.value && Math.abs(event.clientX - brush.x) < 5)
    return
  if (!isBrushing.value) {
    plot.value!.setPointerCapture(event.pointerId)
    leave()
    isBrushing.value = true
  }
  const time = timeAt(event.clientX)
  const from = floorTo(Math.min(time, brush.time), interval.value, offsetAt(time))
  const to = floorTo(Math.max(time, brush.time), interval.value, offsetAt(time)) + interval.value
  pending.value = {
    from: Math.max(view.value[0], from),
    to: Math.min(view.value[1], to),
  }
}
function endBrush(isDone: boolean): void {
  brush = undefined
  if (!isBrushing.value)
    return
  isBrushing.value = false
  wasBrushed = true
  if (isDone)
    finish()
  else
    pending.value = undefined
}
const isOutside = ({ start }: Bin): boolean => !!pending.value && (start + interval.value / 2 < pending.value.from || start + interval.value / 2 > pending.value.to)

/* ── Around it ── */

const hasLegend = computed(() => props.legend ?? series.value.length > 1)
const picked = ref<string>()
const swatchOf = (key: string): Record<string, string> => ({ '--mz-series': series.value.find(entry => entry.key === key)!.css })
const entries = computed(() => series.value.map((entry, index) => ({
  key: entry.key,
  name: entry.name,
  swatch: swatchOf(entry.key),
  value: text.value.full(sums.value[index]!),
})))

const marker = computed(() => {
  if (props.viewing === null || props.viewing === undefined)
    return undefined
  const [from, to] = (Array.isArray(props.viewing)
    ? props.viewing.map(read).sort((a, b) => a - b)
    : [
        read(props.viewing as HistogramTime),
        read(props.viewing as HistogramTime),
      ]) as [number, number]
  if (to < view.value[0] || from > view.value[1])
    return undefined
  const start = Math.max(0, place(from))
  return { start, width: Math.min(100, place(to)) - start }
})

const LOWEST = 40
const HIGHEST = 480
let grip: { y: number, height: number } | undefined
function resize(to: number): void {
  height.value = Math.round(Math.max(LOWEST, Math.min(HIGHEST, to)))
}
function onGripDown(event: PointerEvent): void {
  grab(event)
  grip = { y: event.clientY, height: height.value }
}
function onGripMove(event: PointerEvent): void {
  if (!grip)
    return
  const root = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
  resize(grip.height + (event.clientY - grip.y) * 16 / root)
}
function onGripKey(event: KeyboardEvent): void {
  const by = ({
    ArrowUp: -8,
    ArrowDown: 8,
    PageUp: -40,
    PageDown: 40,
  } as Record<string, number>)[event.key]
  if (!by)
    return
  event.preventDefault()
  resize(height.value + by)
}
const GHOST = [
  22,
  34,
  30,
  48,
  62,
  40,
  28,
  52,
  74,
  58,
  44,
  66,
  82,
  60,
  38,
  46,
  30,
  54,
  42,
  26,
]

const labels = computed(() => ({
  live: props.liveLabel,
  zoomIn: props.zoomInLabel,
  zoomOut: props.zoomOutLabel,
  color: props.color,
}))
const api = reactive({
  zoomIn,
  zoomOut,
  back,
  forward,
  toggleLive,
  can,
  live,
  labels,
})
defineExpose({
  zoomIn,
  zoomOut,
  back,
  forward,
  toggleLive,
  can,
  live,
  labels,
})
</script>

<template>
  <figure
    :class="ui.root({ class: [TONE_CLASS[props.color], props.class] })"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
  >
    <div v-if="hasLegend || (props.controls && !props.readonly) || $slots.controls" :class="ui.header()">
      <ChartLegend
        v-if="hasLegend"
        v-model:hidden="hidden"
        v-model:picked="picked"
        :entries="entries"
        :ui="chartUi"
        :ripple="forwardUi<RippleSlots>(props.ui, 'legendRipple')"
        :still="animationDisabled"
        :class="chartUi.legend({ class: 'min-w-0 shrink' })"
      />
      <div v-if="(props.controls && !props.readonly) || $slots.controls" :class="ui.controls({ class: 'ms-auto' })">
        <slot name="controls" />
        <HistogramControls v-if="props.controls && !props.readonly" :for="api" :ui="controlsUi" />
      </div>
    </div>

    <div dir="ltr" :class="ui.body({ class: marker && 'pt-3' })">
      <MButton
        v-if="!props.readonly"
        size="xs"
        variant="text"
        :color="props.color"
        icon="chevron_left"
        :aria-label="props.backLabel"
        :disabled="!can.back"
        :ui="panUi"
        :class="ui.pan()"
        :style="{ marginTop: `calc(${toLength(height)} / 2 - 0.875rem)` }"
        @click="back"
      />
      <div v-if="props.yAxis" aria-hidden="true" :class="ui.yAxis()" :style="{ height: toLength(height), width: yRoom }">
        <template v-if="!isEmpty">
          <span v-for="value in ticks" :key="value" :class="ui.axisTick()" :style="{ bottom: `${scale.at(value)}%` }">{{ text.axis(value) }}</span>
        </template>
      </div>

      <div ref="main" :class="ui.main()">
        <div
          ref="plot"
          :class="ui.plot()"
          :style="{ height: toLength(height) }"
          :aria-label="props.label ?? series.map(entry => entry.name).join(', ')"
          v-bind="attributes"
          v-on="listeners"
          @pointerdown="onPlotDown"
          @pointermove="onPlotMove"
          @pointerup="endBrush(true)"
          @pointercancel="endBrush(false)"
        >
          <div v-for="value in ticks.slice(1)" :key="value" :class="ui.grid()" :style="{ bottom: `${scale.at(value)}%` }" />
          <svg
            v-if="current !== undefined"
            aria-hidden="true"
            :class="ui.cursor()"
            :style="{ left: `${Math.max(0, Math.min(100, place(bins[current]!.start + interval / 2)))}%` }"
          >
            <line y2="100%" stroke-width="1" stroke-dasharray="4 4" />
          </svg>
          <div :class="ui.clip()">
            <div :key="`${origin}/${interval}`" :class="ui.track({ class: 'animate-fade-in' })" :style="trackStyle">
              <div
                v-for="bin in drawn"
                :key="bin.start"
                :class="ui.bar({ class: [isOutside(bin) ? 'opacity-25' : current !== undefined && bin.start !== activeStart && 'opacity-60'] })"
                :style="barStyle(bin)"
              >
                <template v-for="(entry, which) in series" :key="entry.key">
                  <span
                    v-if="bin.counts[which]"
                    :class="ui.segment({ class: [
                      entry.tonal && 'bg-(--mz-series)/25 inset-ring inset-ring-(--mz-series)/60',
                      picked && picked !== entry.key && !hidden.includes(picked) && 'opacity-20',
                    ] })"
                    :style="{ '--mz-series': entry.css, 'flexGrow': bin.counts[which] }"
                  />
                </template>
              </div>
            </div>
            <template v-if="isEmpty && props.loading">
              <span v-for="(high, index) in GHOST" :key="index" :class="ui.ghost()" :style="{ left: `${index * 5 + 0.5}%`, width: '4%', height: `${high}%` }" />
            </template>
          </div>
          <div v-if="isEmpty && !props.loading" :class="ui.empty()">
            <slot name="empty">
              {{ props.emptyText }}
            </slot>
          </div>
          <div v-if="pending" :class="ui.brush()" :style="{ left: `${edges.from}%`, width: `${edges.to - edges.from}%` }" />
        </div>

        <div aria-hidden="true" :class="ui.strip()">
          <template v-if="pending">
            <div :class="ui.rest()" :style="{ left: 0, width: `${edges.from}%` }" />
            <div :class="ui.rest()" :style="{ right: 0, width: `${100 - edges.to}%` }" />
          </template>
          <div :class="ui.clip()">
            <div :key="`${origin}/${interval}`" :class="ui.ticks()" :style="trackStyle">
              <span v-for="mark in marks" :key="mark.time" :class="ui.tick()" :style="{ left: `${mark.at}%` }">
                <span :class="ui.tickLabel({ class: !mark.isClear && 'opacity-0' })">{{ mark.text }}</span>
              </span>
            </div>
          </div>
        </div>

        <div v-if="marker" :class="ui.marker()" :style="{ left: `${marker.start}%`, width: `max(${marker.width}%, 2px)` }">
          <span :class="ui.markerFlag()" :style="{ transform: `translate(-${marker.start + marker.width / 2}%, -60%)` }">
            <MIcon name="visibility" :size="14" :label="props.viewingLabel" />
          </span>
        </div>

        <template v-if="!props.readonly">
          <div
            v-for="side in (['from', 'to'] as const)"
            :key="side"
            role="slider"
            tabindex="0"
            :class="ui.handle()"
            :style="{ left: `${edges[side]}%` }"
            :aria-label="side === 'from' ? props.startLabel : props.endLabel"
            :aria-valuemin="view[0]"
            :aria-valuemax="view[1]"
            :aria-valuenow="pending?.[side] ?? view[side === 'from' ? 0 : 1]"
            :aria-valuetext="endText(pending?.[side] ?? view[side === 'from' ? 0 : 1])"
            @pointerdown="grab"
            @pointermove="dragHandle(side, $event)"
            @pointerup="finish"
            @pointercancel="pending = undefined"
            @keydown="onHandleKey(side, $event)"
            @pointerenter="near = side"
            @pointerleave="near = near === side ? undefined : near"
            @focus="near = side"
            @blur="near = undefined; finish()"
          >
            <span :class="ui.handleLine()" />
            <span :class="ui.handleKnob()" />
            <span :class="ui.handleLabel({ class: [(side === 'from') === edges[side === 'from' ? 'isStartOutside' : 'isEndOutside'] ? 'right-1/2' : 'left-1/2', !isWritten(side) && 'pointer-events-none opacity-0'] })">
              {{ endText(pending?.[side] ?? view[side === 'from' ? 0 : 1]) }}
            </span>
          </div>
        </template>
      </div>

      <MButton
        v-if="!props.readonly"
        size="xs"
        variant="text"
        :color="props.color"
        icon="chevron_right"
        :aria-label="props.forwardLabel"
        :disabled="!can.forward"
        :ui="panUi"
        :class="ui.pan()"
        :style="{ marginTop: `calc(${toLength(height)} / 2 - 0.875rem)` }"
        @click="forward"
      />
    </div>

    <div
      v-if="props.resizable"
      role="separator"
      tabindex="0"
      aria-orientation="horizontal"
      :aria-label="props.resizeLabel"
      :aria-valuemin="LOWEST"
      :aria-valuemax="HIGHEST"
      :aria-valuenow="height"
      :class="ui.grip()"
      @pointerdown="onGripDown"
      @pointermove="onGripMove"
      @pointerup="grip = undefined"
      @pointercancel="grip = undefined"
      @keydown="onGripKey"
    >
      <span :class="ui.gripBar()" />
    </div>

    <ChartTooltip
      v-if="isHere && tooltipScope && props.tooltip"
      :x="pointer.x"
      :y="pointer.y"
      :still="animationDisabled"
      :ui="chartUi"
      :scope="tooltipScope"
      :swatch-of="swatchOf"
      :total-label="props.totalLabel"
    >
      <slot v-if="$slots.tooltip" name="tooltip" v-bind="scope!" />
    </ChartTooltip>
  </figure>
</template>
