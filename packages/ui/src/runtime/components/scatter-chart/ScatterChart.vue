<script setup lang="ts">
import type { Span } from '../../utils/chart'
import type { ChartTooltipScope } from '../chart/chart'
import type { RippleSlots } from '../ripple/ripple'
import type { ScatterChartPoint, ScatterChartProps } from './scatter-chart'
import { useElementSize } from '@vueuse/core'
import { computed, ref, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import ChartLegend from '../../internal/ChartLegend.vue'
import ChartTooltip from '../../internal/ChartTooltip.vue'
import { useChartPointer } from '../../internal/useChartPointer'
import { chartColor, createScale, readValue, valueText } from '../../utils/chart'
import { withParts } from '../../utils/chart-parts'
import { toLength } from '../../utils/length'
import { forwardUi } from '../../utils/ui'
import { chartMaterial } from '../chart/chart.material'
import { chartNormal } from '../chart/chart.normal'

/**
 * Points placed by two values, and bubbles sized by a third. As the other charts, places are
 * percent and never pixels, so the server sends the finished chart. The width is measured for
 * how many values fit below it, and the pointer for which point is nearest.
 */
const _props = withDefaults(defineProps<ScatterChartProps>(), {
  height: 280,
  min: 'auto',
  xMin: 'auto',
  ticks: 4,
  xTicks: 5,
  xAxis: true,
  yAxis: true,
  grid: true,
  tooltip: true,
  cursor: true,
  minRadius: 4,
  maxRadius: 24,
  emptyText: 'No data',
  // Would otherwise be `false` when absent.
  legend: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A point was clicked, or chosen with Enter. */
  select: [point: ScatterChartPoint]
}>()
defineSlots<{
  /** Replaces what is in the tooltip. Receives `index`, `row`, `title` and `items` (`x`, `y` and `size`). */
  tooltip?: (props: ChartTooltipScope) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()
/** The point that is pointed at: its place among the shown points, from the least `x`. */
const active = defineModel<number | null>('active', { default: null })
/** Keys of the series that are hidden in the legend. Works without `v-model` too. */
const hidden = defineModel<string[]>('hidden', {
  default: () => [],
})

const props = useDefaults(_props, 'MScatterChart')
const { locale } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: chartMaterial, normal: chartNormal })
/** Every part with what `ui` adds to it, also in the legend and the tooltip. */
const ui = computed(() => withParts(recipe.value({
  type: 'scatter',
  horizontal: false,
  labelled: props.yAxis,
  loading: !!props.loading,
}), props.ui))

/* ── Data ── */

const data = computed(() => props.data ?? [])
/** A field's name as a label. Empty without one, so a chart that is not set up yet still renders. */
function capital(key: string | undefined): string {
  return key
    ? key.charAt(0).toUpperCase() + key.slice(1)
    : ''
}

/** The series: those of `series` first, then the other values of `groupBy` as they come. */
const series = computed(() => {
  const given = (props.series ?? []).map(entry => typeof entry === 'string'
    ? { key: entry }
    : entry)
  const keys = props.groupBy
    ? [
        ...new Set([
          ...given.map(entry => entry.key),
          ...data.value.map(row => String(row[props.groupBy!] ?? '')),
        ]),
      ]
    : [props.y]
  return keys.map((key, index) => {
    const own = given.find(entry => entry.key === key)
    return {
      ...own,
      key,
      name: own?.name ?? (props.groupBy
        ? key
        : props.yLabel ?? capital(key)),
      css: chartColor(own?.color, index, keys.length === 1),
    }
  })
})
function seriesOf(row: Record<string, any>): string {
  return props.groupBy
    ? String(row[props.groupBy] ?? '')
    : props.y
}

interface Point extends ScatterChartPoint {
  /** Its place in `data`, which never changes: the key of its element. */
  source: number
  css: string
  /** Radius, in pixels. */
  r: number
}
/** Every point with both values, of every series. */
const all = computed(() => {
  const colour = new Map(series.value.map(entry => [entry.key, entry.css]))
  return data.value.flatMap((row, source) => {
    const x = readValue(row[props.x])
    const y = readValue(row[props.y])
    if (x === null || y === null)
      return []
    const key = seriesOf(row)
    return [
      {
        row,
        source,
        series: key,
        x,
        y,
        size: props.size
          ? readValue(row[props.size])
          : null,
        css: colour.get(key)!,
      },
    ]
  })
})
/** The largest size of all, also of hidden series, so that hiding one does not grow the others. */
const largest = computed(() => all.value.reduce((most, { size }) => Math.max(most, size ?? 0), 0))
/** The area grows with the size, not the radius: a bubble twice the value looks twice as large. */
function radiusOf(size: number | null): number {
  if (!props.size || size === null || size <= 0 || !largest.value)
    return props.minRadius
  return Math.max(props.minRadius, Math.round(props.maxRadius * Math.sqrt(size / largest.value) * 100) / 100)
}
/** The points that are shown, from the least `x` to the most: the order of the keys. */
const points = computed<Point[]>(() => all.value
  .filter(point => !hidden.value.includes(point.series))
  .sort((a, b) => a.x - b.x || a.y - b.y)
  .map((point, index) => ({
    ...point,
    index,
    r: radiusOf(point.size),
  })))
/** Large ones below small ones, so that every point can be seen. */
const drawn = computed(() => [...points.value].sort((a, b) => b.r - a.r || a.index - b.index))
const isEmpty = computed(() => !points.value.length)

/* ── Scales ── */

function spansOf(values: number[]): Span[][] {
  return [
    values.map(value => [value, value] as Span),
  ]
}
const references = computed(() => props.references ?? [])
const xScale = computed(() => createScale(spansOf(points.value.map(point => point.x)), {
  min: props.xMin,
  max: props.xMax,
  count: props.xTicks,
  also: references.value.flatMap(({ x }) => x ?? []),
}))
const yScale = computed(() => createScale(spansOf(points.value.map(point => point.y)), {
  min: props.min,
  max: props.max,
  count: props.ticks,
  also: references.value.flatMap(({ y }) => y ?? []),
}))
const xText = computed(() => valueText(props.xFormat, locale.value, xScale.value))
const yText = computed(() => valueText(props.format, locale.value, yScale.value))
/** Only written in full, in the tooltip, so any scale does. */
const sizeText = computed(() => valueText(props.sizeFormat, locale.value, xScale.value))

/** Inside the plot, as a point that is off the axis is drawn at its edge. */
const inside = (at: number): number => Math.max(0, Math.min(100, at))
function placeOf(point: { x: number, y: number }): { left: number, bottom: number } {
  return {
    left: inside(xScale.value.at(point.x)),
    bottom: inside(yScale.value.at(point.y)),
  }
}

/* ── Text ── */

const plot = useTemplateRef<HTMLElement>('plot')
const size = useElementSize(plot, undefined, { box: 'border-box' })
/** Until it is measured, and on the server. */
const width = computed(() => size.width.value || 600)

/** Between the values at the side, so that each is at its place and the widest one makes the column. */
const tickGaps = computed(() => {
  const places = yScale.value.ticks.map(yScale.value.at).reverse()
  return [100, ...places].map((place, index) => place - (places[index] ?? 0))
})
/** Along the bottom, where they need room beside each other. */
const xLabels = computed(() => {
  const ticks = xScale.value.ticks
  const longest = Math.max(...ticks.map(tick => xText.value.axis(tick).length)) * 6.2 + 16
  const every = Math.ceil(ticks.length * longest / width.value)
  return ticks.filter((_, index) => index % every === 0).map(tick => ({
    tick,
    text: xText.value.axis(tick),
  }))
})
/** In the middle of its place, and moved in as far as it has to at the ends. */
function labelPlace(at: number, content: string): Record<string, string> {
  const half = `${content.length / 2}ch`
  // The axis of the values leaves room at the start.
  const from = props.yAxis
    ? '-1.25rem'
    : '0%'
  return { left: `clamp(${from}, ${at}% - ${half}, 100% - 2 * ${half})`, width: `${content.length}ch` }
}

const lines = computed(() => references.value.flatMap((reference) => {
  const isLevel = reference.y !== undefined
  const value = isLevel
    ? reference.y!
    : reference.x
  if (value === undefined)
    return []
  return [
    {
      ...reference,
      isLevel,
      at: isLevel
        ? yScale.value.at(value)
        : xScale.value.at(value),
      css: chartColor(reference.color ?? 'neutral', 0, false),
    },
  ]
}))

/* ── Pointing at it ── */

const names = computed(() => ({
  x: props.xLabel ?? capital(props.x),
  y: props.yLabel ?? capital(props.y),
  size: props.sizeLabel ?? (props.size && capital(props.size)),
}))
function scopeOf(index: number): ChartTooltipScope {
  const point = points.value[index]!
  const own = series.value.find(entry => entry.key === point.series)!
  const name = props.name && point.row[props.name] !== undefined && point.row[props.name] !== null
    ? String(point.row[props.name])
    : undefined
  const item = (key: string, label: string, value: number, text: string) => ({
    key,
    name: label,
    color: point.css,
    value,
    text,
  })
  return {
    index,
    row: point.row,
    title: name
      ? series.value.length > 1
        ? `${name} · ${own.name}`
        : name
      : own.name,
    items: [
      item('x', names.value.x, point.x, xText.value.full(point.x)),
      item('y', names.value.y, point.y, yText.value.full(point.y)),
      ...(props.size && point.size !== null
        ? [
            item('size', names.value.size as string, point.size, sizeText.value.full(point.size)),
          ]
        : []),
    ],
  }
}
const { isHere, pointer, current, attributes, listeners } = useChartPointer({
  plot,
  active,
  count: () => points.value.length,
  enabled: () => !isEmpty.value && (props.tooltip || props.cursor),
  /** The nearest point, when the pointer is on it or close to it. */
  indexAt(event) {
    const box = plot.value!.getBoundingClientRect()
    let found: number | undefined
    let least = Infinity
    for (const point of points.value) {
      const { left, bottom } = placeOf(point)
      const distance = Math.hypot(box.left + box.width * left / 100 - event.clientX, box.bottom - box.height * bottom / 100 - event.clientY)
      if (distance <= point.r + 12 && distance < least) {
        least = distance
        found = point.index
      }
    }
    return found
  },
  placeOf(index, event) {
    if (event?.pointerType === 'mouse')
      return { x: event.clientX, y: event.clientY }
    const box = plot.value!.getBoundingClientRect()
    const { left, bottom } = placeOf(points.value[index]!)
    return { x: box.left + box.width * left / 100, y: box.bottom - box.height * bottom / 100 }
  },
  spoken: (index) => {
    const { title, items } = scopeOf(index)
    return `${title}: ${items.map(entry => `${entry.name} ${entry.text}`).join(', ')}`
  },
  choose: (index) => {
    const { row, series: key, x, y, size: value } = points.value[index]!
    emit('select', {
      index,
      row,
      series: key,
      x,
      y,
      size: value,
    })
  },
})
const scope = computed(() => current.value === undefined
  ? undefined
  : scopeOf(current.value))
const pointed = computed(() => current.value === undefined
  ? undefined
  : placeOf(points.value[current.value]!))

/* ── Legend ── */

const legend = computed(() => props.legend === undefined
  ? series.value.length > 1 && 'top'
  : props.legend === true
    ? 'top'
    : props.legend)
/** The series someone points at in the legend. The others step back. */
const picked = ref<string>()
function fade(point: Point): string | false {
  if (picked.value && !hidden.value.includes(picked.value))
    return picked.value !== point.series && 'opacity-15'
  return current.value !== undefined && current.value !== point.index && 'opacity-40'
}
/** The tooltip has the colour once, before `x`. */
function swatchOf(key: string): Record<string, string> {
  const point = current.value === undefined
    ? undefined
    : points.value[current.value]
  return {
    '--mz-series': point?.css ?? 'currentColor',
    ...(key !== 'x' && { visibility: 'hidden' }),
  }
}
function legendSwatch(key: string): Record<string, string> {
  return { '--mz-series': series.value.find(entry => entry.key === key)!.css }
}
</script>

<template>
  <figure
    :class="ui.root({ class: props.class })"
    :style="{ height: toLength(props.height) }"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
  >
    <ChartLegend
      v-if="legend"
      v-model:hidden="hidden"
      v-model:picked="picked"
      :entries="series.map(entry => ({ ...entry, dashed: false, swatch: legendSwatch(entry.key) }))"
      :ui="ui"
      :ripple="forwardUi<RippleSlots>(props.ui, 'legendRipple')"
      :still="animationDisabled"
      :class="ui.legend({ class: legend === 'bottom' ? 'order-last pt-3' : 'pb-3' })"
    />

    <span v-if="props.yLabel && props.yAxis" aria-hidden="true" :class="ui.axisTitle({ class: 'pb-1' })">{{ props.yLabel }}</span>

    <!-- Values grow from left to right in every language. -->
    <div :class="ui.body()" dir="ltr">
      <div v-if="props.yAxis" aria-hidden="true" :class="ui.yAxis()">
        <template v-for="(tick, index) in [...yScale.ticks].reverse()" :key="tick">
          <span :style="{ flexGrow: tickGaps[index] }" />
          <span :class="ui.tick({ class: 'flex h-0 items-center justify-end' })"><bdi>{{ isEmpty ? '' : yText.axis(tick) }}</bdi></span>
        </template>
        <span :style="{ flexGrow: tickGaps.at(-1) }" />
      </div>

      <div
        ref="plot"
        :class="ui.plot({ class: 'col-start-2' })"
        :aria-label="props.label ?? `${names.y} by ${names.x}`"
        v-bind="attributes"
        v-on="listeners"
      >
        <template v-if="props.grid">
          <div
            v-for="tick in yScale.ticks"
            :key="`y${tick}`"
            :class="ui.grid()"
            :style="{ bottom: `${yScale.at(tick)}%` }"
          />
          <div
            v-for="tick in xScale.ticks"
            :key="`x${tick}`"
            :class="ui.grid({ class: 'inset-y-0 w-0 border-t-0 border-s' })"
            :style="{ left: `${xScale.at(tick)}%`, right: 'auto' }"
          />
        </template>

        <template v-if="!isEmpty">
          <template v-if="pointed && props.cursor">
            <div
              :class="ui.cursor({ class: 'w-0 border-s border-dashed border-on-surface-variant/50 transition-none' })"
              :style="{ left: `${pointed.left}%` }"
            />
            <div
              :class="ui.cursor({ class: 'inset-x-0 h-0 border-t border-dashed border-on-surface-variant/50 transition-none' })"
              :style="{ top: 'auto', bottom: `${pointed.bottom}%` }"
            />
          </template>

          <div :class="ui.marks()">
            <span
              v-for="point in drawn"
              :key="point.source"
              :data-active="point.index === current ? '' : undefined"
              :class="ui.point({ class: [
                !animationDisabled && 'animate-chart-grow',
                point.index === current && 'z-1 bg-(--mz-series)/80 ring-2 ring-surface',
                fade(point),
              ] })"
              :style="{
                'left': `${placeOf(point).left}%`,
                'bottom': `${placeOf(point).bottom}%`,
                'width': `${point.r * 2}px`,
                'height': `${point.r * 2}px`,
                '--mz-series': point.css,
                '--mz-chart-from': '0 0',
              }"
            />
          </div>

          <div
            v-for="(line, index) in lines"
            :key="index"
            :class="ui.reference({ class: line.isLevel ? 'inset-x-0 border-t' : 'inset-y-0 border-s' })"
            :style="{ [line.isLevel ? 'bottom' : 'left']: `${line.at}%`, '--mz-series': line.css }"
          >
            <span v-if="line.label" :class="ui.referenceLabel({ class: line.isLevel ? 'end-0 bottom-0' : ['top-0', line.at > 70 ? 'end-0' : 'start-0'] })">{{ line.label }}</span>
          </div>
        </template>

        <div v-else :class="ui.empty()">
          <slot v-if="!props.loading" name="empty">
            <span :class="ui.emptyLabel()">{{ props.emptyText }}</span>
          </slot>
        </div>
      </div>

      <div v-if="props.xAxis" aria-hidden="true" :class="ui.xAxis({ class: 'col-start-2' })">
        <span
          v-for="label in isEmpty ? [] : xLabels"
          :key="label.tick"
          :class="ui.tick({ class: 'absolute bottom-0 text-center' })"
          :style="labelPlace(xScale.at(label.tick), label.text)"
        ><bdi>{{ label.text }}</bdi></span>
      </div>
    </div>

    <span v-if="props.xLabel && props.xAxis" aria-hidden="true" :class="ui.axisTitle({ class: 'pt-1 text-end' })">{{ props.xLabel }}</span>

    <ChartTooltip
      v-if="isHere && scope && props.tooltip"
      :x="pointer.x"
      :y="pointer.y"
      :still="animationDisabled"
      :ui="ui"
      :scope="scope"
      :swatch-of="swatchOf"
    >
      <slot v-if="$slots.tooltip" name="tooltip" v-bind="scope" />
    </ChartTooltip>
  </figure>
</template>
