<script setup lang="ts">
import type { ChartSettings, ChartTooltipItem, ChartTooltipScope } from '../components/chart/chart'
import type { Scale, Span } from '../utils/chart'
import { onClickOutside, useElementSize, useEventListener } from '@vueuse/core'
import { computed, ref, useAttrs, useId, useTemplateRef, watch } from 'vue'
import { chartMaterial } from '../components/chart/chart.material'
import { chartNormal } from '../components/chart/chart.normal'
import MRipple from '../components/ripple/Ripple.vue'
import { useMotionSetting } from '../composables/useMotionSetting'
import { useMuzContext } from '../composables/useMuz'
import { useThemeRecipe } from '../composables/useThemeRecipe'
import { alone, chartColor, createScale, drawSeries, layOut, nearest, placeOf, readRows, readSeries, readValue, rowLabels, titleText, valueText } from '../utils/chart'
import { toLength } from '../utils/length'
import ChartTooltip from './ChartTooltip.vue'

/**
 * The engine of the line, area and bar chart.
 *
 * Positions are percent and never pixels. Curves are drawn into a box that is stretched,
 * with lines that are not; everything else is an element with a place in percent. So the
 * server sends the finished chart, and a new width is only layout. The width is measured
 * for one thing: how many labels fit below it.
 */
defineOptions({ inheritAttrs: false })
const { type, settings: props } = defineProps<{
  type: 'line' | 'area' | 'bar'
  settings: ChartSettings
}>()
const emit = defineEmits<{
  select: [point: { index: number, row: Record<string, any> }]
}>()
defineSlots<{
  tooltip?: (props: ChartTooltipScope) => unknown
  empty?: () => unknown
}>()
const active = defineModel<number | null>('active', { required: true })
const hidden = defineModel<string[]>('hidden', { required: true })

const attrs = useAttrs()
const id = useId()
const { locale } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: chartMaterial, normal: chartNormal })

const isBar = computed(() => type === 'bar')
const isHorizontal = computed(() => isBar.value && props.orientation === 'horizontal')
const showsXAxis = computed(() => props.xAxis !== false && !props.sparkline)
const showsYAxis = computed(() => props.yAxis !== false && !props.sparkline)
const showsGrid = computed(() => props.grid !== false && !props.sparkline)

/* ── Data ── */

const data = computed(() => props.data ?? [])
const series = computed(() => readSeries(props.series))
const shown = computed(() => series.value.filter(({ key }) => !hidden.value.includes(key)))
const zone = computed(() => props.timeZone ?? 'UTC')
const rows = computed(() => readRows(data.value, props.x, { type: props.xType, zone: zone.value, bands: isBar.value }))
function valuesOf(list: { key: string }[]): (number | null)[][] {
  return list.map(({ key }) => data.value.map(row => readValue(row[key])))
}
const values = computed(() => valuesOf(shown.value))
const isEmpty = computed(() => !values.value.some(list => list.some(value => value !== null)))
const isStacked = computed(() => !!props.stacked && type !== 'line')
function scaleOf(list: Span[][]): Scale {
  return createScale(list, {
    min: props.min,
    max: props.max,
    count: props.ticks ?? 4,
    stacked: isStacked.value,
    percent: isStacked.value && props.stacked === 'percent',
    also: props.references?.flatMap(({ y }) => y ?? []),
  })
}
const spans = computed(() => layOut(values.value, isStacked.value && props.stacked))
const scale = computed(() => scaleOf(spans.value))
const zero = computed(() => Math.max(0, Math.min(100, scale.value.at(0))))

/* ── Text ── */

const shareText = computed(() => new Intl.NumberFormat(locale.value, { style: 'percent', maximumFractionDigits: 1 }))
const text = computed(() => valueText(props.format, locale.value, scale.value))
function tickText(value: number): string {
  return isStacked.value && props.stacked === 'percent'
    ? shareText.value.format(value)
    : text.value.axis(value)
}
/**
 * What the axis says with all series, and with each alone. It always has the room for
 * that, so hiding the large one in the legend does not make the chart wider.
 */
const otherTicks = computed(() => {
  if (series.value.length < 2 || isHorizontal.value || !showsYAxis.value || (isStacked.value && props.stacked === 'percent'))
    return []
  const all = valuesOf(series.value)
  const texts = [
    all,
    ...all.map(list => [list]),
  ].flatMap((lists) => {
    const own = scaleOf(layOut(lists, isStacked.value && props.stacked))
    return own.ticks.map(valueText(props.format, locale.value, own).axis)
  })
  // Which of the long ones is the widest is up to the font.
  const longest = Math.max(...texts.map(content => content.length))
  return [
    ...new Set(texts),
  ].filter(content => content.length >= longest - 1)
})
const title = computed(() => props.xFormat
  ? (index: number) => props.xFormat!(rows.value.raw[index], 'tooltip')
  : titleText(rows.value, locale.value))

const plot = useTemplateRef<HTMLElement>('plot')
const size = useElementSize(plot, undefined, { box: 'border-box' })
/** Until it is measured, and on the server. */
const width = computed(() => size.width.value || 600)
const labels = computed(() => rowLabels(rows.value, {
  width: width.value,
  locale: locale.value,
  bands: isBar.value,
  text: props.xFormat && (index => props.xFormat!(rows.value.raw[index], 'axis')),
  number: props.xFormat && (value => props.xFormat!(value, 'axis')),
}))
/** Between the labels, so that each is at its place and the widest one makes the column. */
const tickGaps = computed(() => {
  const places = scale.value.ticks.map(scale.value.at).reverse()
  return [100, ...places].map((place, index) => place - (places[index] ?? 0))
})
const valueLabels = computed(() => {
  // Along the bottom, where they need room beside each other.
  const ticks = scale.value.ticks
  const longest = Math.max(...ticks.map(tick => tickText(tick).length)) * 6.2 + 16
  const every = Math.ceil(ticks.length * longest / width.value)
  return ticks.filter((_, index) => index % every === 0)
})
/** In the middle of its place, and moved in as far as it has to at the ends. */
function labelPlace(at: number, content: string, room?: number): Record<string, string> {
  if (room)
    return { left: `${at - room / 2}%`, width: `${room}%` }
  const half = `${content.length / 2}ch`
  // The axis of the values leaves room at the start.
  const from = showsYAxis.value
    ? '-1.25rem'
    : '0%'
  return { left: `clamp(${from}, ${at}% - ${half}, 100% - 2 * ${half})`, width: `${content.length}ch` }
}

/* ── Shapes ── */

const shapes = computed(() => type === 'bar'
  ? []
  : shown.value.map((entry, index) => ({
      ...entry,
      ...drawSeries(rows.value.at, spans.value[index]!, scale.value, { curve: props.curve ?? 'smooth', connect: !!props.connect }),
      points: props.points
        ? spans.value[index]!.flatMap((span, row) => span
            ? [row]
            : [])
        : props.connect && rows.value.raw.length > 1
          ? []
          : alone(spans.value[index]!),
    })))
/** With an end of one's own, values may be outside of it. */
const isCut = computed(() => spans.value.some(list => list.some(span => span && (Math.min(...span) < scale.value.min || Math.max(...span) > scale.value.max))))
const fillOf = computed(() => props.fill ?? (isStacked.value
  ? 'solid'
  : 'gradient'))

function lineOf(entry: { width?: number }): number {
  return entry.width ?? props.lineWidth ?? 2
}
/** Always larger than the line it is on. */
function dotSize(entry: { width?: number }, least: number): string {
  return `${Math.max(least, lineOf(entry) + least - 2)}px`
}
/** In the legend and the tooltip. A very thick line would be a box there. */
function swatchOf(key: string): Record<string, string> {
  const entry = series.value.find(other => other.key === key)!
  return { '--mz-series': entry.css, '--mz-series-line': `${Math.min(4, Math.max(1, lineOf(entry)))}px` }
}

interface Bar {
  style: Record<string, string>
  /** At an end of the stack, which is the round one. */
  isEnd: boolean
  isBelow: boolean
  css: string
  key: string
}
interface Column {
  key: string
  bars: Bar[]
  label?: { text: string, style: Record<string, string> }
}
const bars = computed<Column[][]>(() => {
  if (type !== 'bar')
    return []
  const limit = (value: number): number => Math.max(0, Math.min(100, scale.value.at(value)))
  const [start, length] = isHorizontal.value
    ? ['insetInlineStart', 'width']
    : ['bottom', 'height']
  const barOf = (index: number, row: number): Bar | undefined => {
    const span = spans.value[index]![row]
    if (!span || (isStacked.value && span[0] === span[1]))
      return undefined
    const isBelow = span[1] < span[0]
    const from = limit(Math.min(...span))
    const to = limit(Math.max(...span))
    // Nothing further out on its side.
    const isEnd = !isStacked.value || !spans.value.slice(index + 1).some(list => list[row] && (isBelow
      ? list[row][1] < list[row][0]
      : list[row][1] > list[row][0]))
    return {
      key: shown.value[index]!.key,
      css: shown.value[index]!.css,
      isEnd,
      isBelow,
      // Two pixels of what is behind it between the parts of a stack.
      style: {
        [start!]: isEnd || !isBelow
          ? `${from}%`
          : `calc(${from}% + 2px)`,
        [length!]: isEnd
          ? `${to - from}%`
          : `max(${to - from}% - 2px, 1px)`,
      },
    }
  }
  const labelOf = (content: string, end: number): Column['label'] => ({
    text: content,
    style: { [start!]: `${end}%` },
  })
  return rows.value.raw.map((_, row) => {
    if (isStacked.value) {
      const top = spans.value.reduce((most, list) => Math.max(most, list[row]?.[1] ?? 0), 0)
      const sum = values.value.reduce((all, list) => all + (list[row] ?? 0), 0)
      return [
        {
          key: 'stack',
          bars: shown.value.flatMap((_, index) => barOf(index, row) ?? []),
          label: props.showValues
            ? labelOf(text.value.axis(sum), limit(top))
            : undefined,
        },
      ]
    }
    return shown.value.map((entry, index) => {
      const value = values.value[index]![row]!
      return {
        key: entry.key,
        bars: [barOf(index, row) ?? []].flat(),
        label: props.showValues && value !== null
          ? labelOf(text.value.axis(value), limit(Math.max(0, value)))
          : undefined,
      }
    })
  })
})
/** The longest of them fits above a bar. */
const fitsValues = computed(() => {
  if (!props.showValues || isHorizontal.value)
    return !!props.showValues
  const columns = bars.value.flat()
  const longest = columns.reduce((most, { label }) => Math.max(most, label?.text.length ?? 0), 0)
  return longest * 6.2 + 4 <= width.value / Math.max(1, columns.length)
})
/** The longest bar can end at the edge, and its value is after that. */
const valueRoom = computed(() => isHorizontal.value && props.showValues
  ? `${bars.value.flat().reduce((most, { label }) => Math.max(most, label?.text.length ?? 0), 0) * 0.7}ch`
  : undefined)
const barWidth = computed(() => toLength(props.barWidth ?? 32))

const references = computed(() => (props.references ?? []).flatMap((reference) => {
  const isAcross = reference.y !== undefined
  const at = isAcross
    ? scale.value.at(reference.y!)
    : placeOf(rows.value, reference.x, zone.value, isBar.value)
  if (at === undefined)
    return []
  return [
    {
      ...reference,
      at,
      css: chartColor(reference.color ?? 'neutral', 0, false),
      isLevel: isAcross !== isHorizontal.value,
    },
  ]
}))

const height = computed(() => {
  if (props.height !== undefined)
    return toLength(props.height)
  if (props.sparkline)
    return toLength(48)
  if (isHorizontal.value) {
    const each = isStacked.value
      ? 1
      : series.value.length
    return toLength(Math.max(1, rows.value.raw.length) * (each * 18 + 14) + 28)
  }
  return toLength(240)
})

/* ── Pointing at it ── */

/** The row someone points at, or went to with the keys, in this chart. Another one can only set `active`. */
const isHere = ref(false)
const pointer = ref({ x: 0, y: 0 })
const current = computed(() => active.value !== null && active.value >= 0 && active.value < data.value.length && !isEmpty.value
  ? active.value
  : undefined)
const canPoint = computed(() => props.tooltip !== false || props.cursor !== false)
const cursor = computed(() => props.cursor ?? (isHorizontal.value
  ? 'band'
  : 'line'))

function leave(): void {
  if (!isHere.value)
    return
  isHere.value = false
  active.value = null
}
/** With the keys the box is at the height of the highest value. */
function goTo(index: number, event?: PointerEvent): void {
  const area = plot.value!.getBoundingClientRect()
  const at = rows.value.at[index]!
  active.value = index
  isHere.value = true
  if (isHorizontal.value) {
    pointer.value = { x: event?.clientX ?? area.left + area.width / 2, y: area.top + area.height * at / 100 }
    return
  }
  const highest = spans.value.reduce((most, list) => list[index]
    ? Math.max(most, scale.value.at(Math.max(...list[index])))
    : most, 0)
  pointer.value = {
    x: area.left + area.width * at / 100,
    // A finger covers what is below it.
    y: event?.pointerType === 'mouse'
      ? event.clientY
      : area.top + area.height * (1 - Math.min(100, highest) / 100),
  }
}
function onPointer(event: PointerEvent): void {
  if (isEmpty.value || !canPoint.value)
    return
  const area = plot.value!.getBoundingClientRect()
  const position = isHorizontal.value
    ? (event.clientY - area.top) / area.height
    : (event.clientX - area.left) / area.width
  goTo(nearest(rows.value.at, position * 100), event)
}
function onLeave(event: PointerEvent): void {
  // After a tap it stays, until someone taps elsewhere.
  if (event.pointerType === 'mouse')
    leave()
}
onClickOutside(plot, leave)
useEventListener('scroll', leave, { passive: true, capture: true })

function onKey(event: KeyboardEvent): void {
  const last = data.value.length - 1
  if (isEmpty.value)
    return
  const from = current.value ?? last
  const page = Math.max(1, Math.round(last / 10))
  const next = ({
    ArrowLeft: from - 1,
    ArrowRight: from + 1,
    // In a horizontal chart the rows go down.
    ArrowUp: from + (isHorizontal.value
      ? -1
      : 1),
    ArrowDown: from + (isHorizontal.value
      ? 1
      : -1),
    PageUp: from + page,
    PageDown: from - page,
    Home: 0,
    End: last,
  } as Record<string, number>)[event.key]
  if (event.key === 'Escape' && isHere.value) {
    event.stopPropagation()
    leave()
  }
  else if (event.key === 'Enter' && current.value !== undefined) {
    choose()
  }
  else if (next !== undefined) {
    event.preventDefault()
    goTo(Math.max(0, Math.min(last, next)))
  }
}
function onFocus(): void {
  if (plot.value!.matches(':focus-visible') && !isEmpty.value)
    goTo(current.value ?? data.value.length - 1)
}
function choose(): void {
  if (current.value !== undefined)
    emit('select', { index: current.value, row: data.value[current.value]! })
}
// Fewer rows than before.
watch(() => data.value.length, (length) => {
  if (active.value !== null && active.value >= length)
    active.value = null
})

function scopeOf(index: number): ChartTooltipScope {
  const own = values.value.map(list => list[index]!)
  const sum = own.reduce<number>((all, value) => all + (value ?? 0), 0)
  const whole = own.reduce<number>((all, value) => all + Math.abs(value ?? 0), 0)
  return {
    index,
    row: data.value[index]!,
    title: title.value(index),
    items: shown.value.map((entry, which): ChartTooltipItem => ({
      key: entry.key,
      name: entry.name,
      color: entry.css,
      value: own[which]!,
      text: own[which] === null
        ? '–'
        : text.value.full(own[which]!),
      ...(isStacked.value && whole && { share: Math.abs(own[which] ?? 0) / whole }),
    })),
    ...(isStacked.value && shown.value.length > 1 && {
      total: text.value.full(sum),
    }),
  }
}
const scope = computed(() => current.value === undefined
  ? undefined
  : scopeOf(current.value))
const spoken = computed(() => scope.value && `${scope.value.title}: ${scope.value.items.map(item => `${item.name} ${item.text}`).join(', ')}${scope.value.total
  ? `, ${props.totalLabel ?? 'Total'} ${scope.value.total}`
  : ''}`)
const dots = computed(() => current.value === undefined || type === 'bar'
  ? []
  : shown.value.flatMap((entry, index) => {
      const span = spans.value[index]![current.value!]
      const at = span && scale.value.at(span[1])
      return at !== null && at !== undefined && at >= 0 && at <= 100
        ? [
            { ...entry, at },
          ]
        : []
    }))

/* ── Legend ── */

const legend = computed(() => props.sparkline
  ? false
  : props.legend === undefined
    ? series.value.length > 1 && 'top'
    : props.legend === true
      ? 'top'
      : props.legend)
/** The series someone points at in the legend. The others step back. */
const picked = ref<string>()
const fade = (key: string): string | false => !!picked.value && picked.value !== key && !hidden.value.includes(picked.value) && 'opacity-20'
/** Only with the keys. After a click the button keeps the focus, long after the pointer has left it. */
function pickFocused(event: FocusEvent, key: string): void {
  if ((event.target as HTMLElement).matches(':focus-visible'))
    picked.value = key
}
function toggle(key: string): void {
  const next = hidden.value.includes(key)
    ? hidden.value.filter(other => other !== key)
    : [...hidden.value, key]
  // Without any there would be nothing to look at.
  hidden.value = series.value.every(entry => next.includes(entry.key))
    ? []
    : next
}

const ui = computed(() => recipe.value({
  type,
  horizontal: isHorizontal.value,
  labelled: showsYAxis.value && !isHorizontal.value,
  animated: !animationDisabled.value,
  loading: !!props.loading,
}))
const part = (name: keyof NonNullable<ChartSettings['ui']>): string | undefined => props.ui?.[name]
function barEnd(bar: Bar): string | false {
  return bar.isEnd && (isHorizontal.value
    ? bar.isBelow
      ? 'rounded-s-(--mz-bar-radius)'
      : 'rounded-e-(--mz-bar-radius)'
    : bar.isBelow
      ? 'rounded-b-(--mz-bar-radius)'
      : 'rounded-t-(--mz-bar-radius)')
}
const barRadius = computed(() => props.radius && {
  '--mz-bar-radius': props.radius === 'none'
    ? '0px'
    : `var(--mz-shape-${props.radius})`,
})
const GHOST = 'M0 70C12 62 18 40 30 46S48 78 60 62S78 22 100 30'
</script>

<template>
  <figure
    v-bind="attrs"
    :class="ui.root({ class: [part('root'), props.class] })"
    :style="[attrs.style as string, { height }]"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
  >
    <ul v-if="legend" role="list" :class="ui.legend({ class: [legend === 'bottom' ? 'order-last pt-3' : 'pb-3', part('legend')] })">
      <li v-for="entry in series" :key="entry.key" class="contents">
        <button
          type="button"
          :class="ui.legendItem({ class: part('legendItem') })"
          :aria-pressed="!hidden.includes(entry.key)"
          @click="toggle(entry.key)"
          @pointerenter="picked = entry.key"
          @pointerleave="picked = undefined"
          @focus="pickFocused($event, entry.key)"
          @blur="picked = undefined"
        >
          <MRipple :disable-animation="animationDisabled" />
          <span :class="ui.swatch({ class: entry.dashed && 'border-dashed' })" :style="swatchOf(entry.key)" />
          <span class="truncate">{{ entry.name }}</span>
          <span v-if="entry.value" :class="ui.legendValue()">{{ entry.value }}</span>
        </button>
      </li>
    </ul>

    <!-- Time goes from left to right in every language. Names of a horizontal chart are where its text begins. -->
    <div :class="ui.body({ class: part('body') })" :dir="isHorizontal ? undefined : 'ltr'" :style="{ paddingInlineEnd: valueRoom }">
      <div v-if="!isHorizontal && showsYAxis" aria-hidden="true" :class="ui.yAxis({ class: part('yAxis') })">
        <template v-for="(tick, index) in [...scale.ticks].reverse()" :key="tick">
          <span :style="{ flexGrow: tickGaps[index] }" />
          <span class="flex h-0 items-center justify-end" :class="ui.tick()"><bdi>{{ isEmpty ? '' : tickText(tick) }}</bdi></span>
        </template>
        <span :style="{ flexGrow: tickGaps.at(-1) }" />
        <span v-for="content in otherTicks" :key="content" class="invisible h-0 overflow-hidden" :class="ui.tick()">{{ content }}</span>
      </div>
      <div v-else-if="isHorizontal && showsXAxis" aria-hidden="true" :class="ui.yAxis({ class: ['min-w-0 text-start', part('xAxis')] })">
        <span v-for="(_, index) in rows.raw" :key="index" class="flex min-h-0 grow basis-0 items-center">
          <span class="truncate text-xs/4 text-on-surface">{{ props.xFormat ? props.xFormat(rows.raw[index], 'axis') : title(index) }}</span>
        </span>
      </div>

      <div
        ref="plot"
        class="col-start-2"
        :class="ui.plot({ class: part('plot') })"
        :role="canPoint && !isEmpty ? 'slider' : 'img'"
        :tabindex="canPoint && !isEmpty ? 0 : undefined"
        :aria-label="props.label ?? series.map(entry => entry.name).join(', ')"
        :aria-orientation="canPoint && !isEmpty ? (isHorizontal ? 'vertical' : 'horizontal') : undefined"
        :aria-valuemin="canPoint && !isEmpty ? 0 : undefined"
        :aria-valuemax="canPoint && !isEmpty ? data.length - 1 : undefined"
        :aria-valuenow="canPoint && !isEmpty ? current ?? data.length - 1 : undefined"
        :aria-valuetext="canPoint && !isEmpty ? spoken ?? title(data.length - 1) : undefined"
        @pointermove="onPointer"
        @pointerdown="onPointer"
        @pointerleave="onLeave"
        @keydown="onKey"
        @focus="onFocus"
        @blur="leave"
        @click="choose"
      >
        <template v-if="showsGrid">
          <div
            v-for="tick in scale.ticks"
            :key="tick"
            :class="ui.grid({ class: [tick === 0 && 'border-on-surface/15', part('grid')] })"
            :style="isHorizontal ? { insetInlineStart: `${scale.at(tick)}%` } : { bottom: `${scale.at(tick)}%` }"
          />
        </template>

        <template v-if="!isEmpty">
          <template v-if="current !== undefined">
            <div
              v-if="cursor === 'band'"
              :class="ui.cursor({ class: ['rounded-xs bg-on-surface/5 transition-none', part('cursor')] })"
              :style="isHorizontal
                ? { top: `${rows.at[current]! - 50 / rows.at.length}%`, height: `${100 / rows.at.length}%` }
                : { left: `${rows.at[current]! - 50 / rows.at.length}%`, width: `${100 / rows.at.length}%` }"
            />
            <svg
              v-else-if="cursor === 'line'"
              aria-hidden="true"
              :class="ui.cursor({ class: ['overflow-visible stroke-on-surface-variant/50', isHorizontal ? 'h-px w-full' : 'h-full w-px', part('cursor')] })"
              :style="isHorizontal ? { top: `${rows.at[current]}%` } : { left: `${rows.at[current]}%` }"
            >
              <line :x2="isHorizontal ? '100%' : 0" :y2="isHorizontal ? 0 : '100%'" stroke-width="1" stroke-dasharray="4 4" />
            </svg>
          </template>

          <div
            v-if="isBar"
            :class="ui.marks()"
            :style="{
              'transformOrigin': isHorizontal ? `${zero}% 50%` : `50% ${100 - zero}%`,
              '--mz-chart-from': isHorizontal ? '0 1' : '1 0',
              ...barRadius,
            }"
          >
            <div
              v-for="(columns, row) in bars"
              :key="row"
              :class="ui.band()"
              :style="{
                [isHorizontal ? 'top' : 'left']: `${row * 100 / bars.length}%`,
                [isHorizontal ? 'height' : 'width']: `${100 / bars.length}%`,
                padding: isHorizontal ? '0' : `0 ${9 / bars.length}%`,
                gap: columns.length > 1 ? 'min(2px, 8%)' : undefined,
              }"
            >
              <div v-for="column in columns" :key="column.key" :class="ui.column()" :style="{ [isHorizontal ? 'maxHeight' : 'maxWidth']: isHorizontal ? `min(${barWidth}, ${70 / columns.length}%)` : barWidth }">
                <div
                  v-for="bar in column.bars"
                  :key="bar.key"
                  :class="ui.bar({ class: [isHorizontal ? 'inset-y-0' : 'inset-x-0', barEnd(bar), current !== undefined && current !== row && 'opacity-60', fade(bar.key), part('bar')] })"
                  :style="{ ...bar.style, '--mz-series': bar.css }"
                />
                <span v-if="fitsValues && column.label" aria-hidden="true" :class="ui.value()" :style="column.label.style"><bdi>{{ column.label.text }}</bdi></span>
              </div>
            </div>
          </div>

          <template v-else>
            <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" :class="ui.shapes({ class: isCut ? 'overflow-hidden' : 'overflow-visible' })">
              <defs v-if="type === 'area' && fillOf === 'gradient'">
                <linearGradient v-for="(shape, index) in shapes" :id="`${id}-${index}`" :key="shape.key" x1="0" y1="0" x2="0" y2="1" :style="{ '--mz-series': shape.css }">
                  <stop offset="0" class="[stop-color:var(--mz-series)] [stop-opacity:0.28]" />
                  <stop offset="1" class="[stop-color:var(--mz-series)] [stop-opacity:0.02]" />
                </linearGradient>
              </defs>
              <template v-if="type === 'area'">
                <path
                  v-for="(shape, index) in shapes"
                  :key="shape.key"
                  :d="shape.area"
                  :class="ui.area({ class: [fillOf === 'solid' && (isStacked ? 'fill-(--mz-series)/35' : 'fill-(--mz-series)/10'), fade(shape.key), part('area')] })"
                  :style="{ '--mz-series': shape.css, 'fill': fillOf === 'gradient' ? `url(#${id}-${index})` : undefined }"
                />
              </template>
              <path
                v-for="shape in shapes"
                :key="shape.key"
                :d="shape.line"
                :class="ui.line({ class: [fade(shape.key), part('line')] })"
                :style="{ '--mz-series': shape.css }"
                :stroke-width="lineOf(shape)"
                :stroke-dasharray="shape.dashed ? `${lineOf(shape) * 2.5} ${lineOf(shape) * 2.5}` : undefined"
              />
            </svg>
            <div v-if="shapes.some(shape => shape.points.length)" :class="ui.marks({ class: 'animate-fade-in' })">
              <template v-for="(shape, index) in shapes" :key="shape.key">
                <span
                  v-for="row in shape.points"
                  :key="row"
                  :class="ui.dot({ class: ['transition-none', fade(shape.key)] })"
                  :style="{ 'left': `${rows.at[row]}%`, 'bottom': `${scale.at(spans[index]![row]![1])}%`, 'width': dotSize(shape, 6), 'height': dotSize(shape, 6), '--mz-series': shape.css }"
                />
              </template>
            </div>
            <span
              v-for="dot in dots"
              :key="dot.key"
              :class="ui.dot({ class: ['ring-2 ring-surface', fade(dot.key), part('dot')] })"
              :style="{ 'left': `${rows.at[current!]}%`, 'bottom': `${dot.at}%`, 'width': dotSize(dot, 8), 'height': dotSize(dot, 8), '--mz-series': dot.css }"
            />
          </template>

          <div
            v-for="(reference, index) in references"
            :key="index"
            :class="ui.reference({ class: reference.isLevel ? 'inset-x-0 border-t' : 'inset-y-0 border-s' })"
            :style="{ [reference.isLevel ? 'bottom' : (isHorizontal ? 'insetInlineStart' : 'left')]: `${reference.at}%`, '--mz-series': reference.css }"
          >
            <span v-if="reference.label" :class="ui.referenceLabel({ class: reference.isLevel ? 'end-0 bottom-0' : ['top-0', reference.at > 70 ? 'end-0' : 'start-0'] })">{{ reference.label }}</span>
          </div>
        </template>

        <div v-else :class="ui.empty({ class: part('empty') })">
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" :class="ui.ghost({ class: props.loading && 'animate-skeleton-pulse' })">
            <path :d="`${GHOST}V100H0Z`" stroke="none" />
            <path :d="GHOST" fill="none" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          </svg>
          <slot v-if="!props.loading" name="empty">
            <span v-if="!props.sparkline" :class="ui.emptyLabel()">{{ props.emptyText ?? 'No data' }}</span>
          </slot>
        </div>
      </div>

      <div v-if="isHorizontal ? showsYAxis : showsXAxis" aria-hidden="true" class="col-start-2" :class="ui.xAxis({ class: part(isHorizontal ? 'yAxis' : 'xAxis') })">
        <template v-if="isHorizontal">
          <span
            v-for="tick in isEmpty ? [] : valueLabels"
            :key="tick"
            class="absolute bottom-0"
            :class="[ui.tick(), tick === scale.max ? 'end-0' : tick !== scale.min && '-translate-x-1/2 rtl:translate-x-1/2']"
            :style="tick === scale.max ? undefined : { insetInlineStart: `${scale.at(tick)}%` }"
          ><bdi>{{ tickText(tick) }}</bdi></span>
        </template>
        <template v-else>
          <span
            v-for="label in labels"
            :key="label.at"
            dir="auto"
            class="absolute bottom-0 text-center"
            :class="[ui.tick(), label.room && 'truncate px-1']"
            :style="labelPlace(label.at, label.text, label.room)"
          >{{ label.text }}</span>
        </template>
      </div>
    </div>

    <ChartTooltip v-if="isHere && scope && props.tooltip !== false" :x="pointer.x" :y="pointer.y" :still="animationDisabled" :look="ui.tooltip({ class: ['animate-fade-in', part('tooltip')] })">
      <slot name="tooltip" v-bind="scope">
        <div :class="ui.tooltipTitle()">
          {{ scope.title }}
        </div>
        <div :class="ui.tooltipItems()">
          <template v-for="item in scope.items" :key="item.key">
            <span :class="ui.swatch({ class: series.find(entry => entry.key === item.key)?.dashed && 'border-dashed' })" :style="swatchOf(item.key)" />
            <span :class="ui.tooltipName()">{{ item.name }}</span>
            <span :class="ui.tooltipValue()"><bdi>{{ item.text }}</bdi><template v-if="props.stacked === 'percent' && item.share !== undefined"> ({{ shareText.format(item.share) }})</template></span>
          </template>
          <div v-if="scope.total" :class="ui.tooltipTotal()">
            <span>{{ props.totalLabel ?? 'Total' }}</span>
            <bdi class="font-medium tabular-nums">{{ scope.total }}</bdi>
          </div>
        </div>
      </slot>
    </ChartTooltip>
  </figure>
</template>
