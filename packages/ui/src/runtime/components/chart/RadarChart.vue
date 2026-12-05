<script setup lang="ts">
import type { ChartTooltipScope, RadarChartProps } from './chart'
import { computed, ref, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import ChartLegend from '../../internal/ChartLegend.vue'
import ChartTooltip from '../../internal/ChartTooltip.vue'
import { useChartPointer } from '../../internal/useChartPointer'
import { createScale, layOut, readSeries, readValue, valueText } from '../../utils/chart'
import { toLength } from '../../utils/length'
import { roundTo } from '../../utils/number'
import { chartMaterial } from './chart.material'
import { chartNormal } from './chart.normal'

const _props = withDefaults(defineProps<RadarChartProps>(), {
  height: 280,
  ticks: 5,
  grid: 'polygon',
  filled: true,
  lineWidth: 2,
  tooltip: true,
  cursor: true,
  emptyText: 'No data',
  // Would otherwise be `false` when absent.
  legend: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A row was clicked, or chosen with Enter. */
  select: [point: { index: number, row: Record<string, any> }]
}>()
defineSlots<{
  /** Replaces what is in the tooltip. Receives `index`, `row`, `title` and `items`. */
  tooltip?: (props: ChartTooltipScope) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()
/** The row that is pointed at. */
const active = defineModel<number | null>('active', { default: null })
/** Keys of the series that are hidden in the legend. Works without `v-model` too. */
const hidden = defineModel<string[]>('hidden', {
  default: () => [],
})

const props = useDefaults(_props, 'MRadarChart')
const { locale } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: chartMaterial, normal: chartNormal })
const ui = computed(() => recipe.value({ type: 'radar', loading: !!props.loading, animated: !animationDisabled.value }))
const part = (name: keyof NonNullable<RadarChartProps['ui']>): string | undefined => props.ui?.[name]

/* ── Data ── */

const data = computed(() => props.data ?? [])
const series = computed(() => readSeries(props.series))
const shown = computed(() => series.value.filter(({ key }) => !hidden.value.includes(key)))
const values = computed(() => shown.value.map(({ key }) => data.value.map(row => readValue(row[key]))))
const isEmpty = computed(() => !values.value.some(list => list.some(value => value !== null)))
/** Of all series, also the hidden ones: in a circle there is no axis that would say that it has changed. */
const scale = computed(() => createScale(layOut(series.value.map(({ key }) => data.value.map(row => readValue(row[key]))), false), {
  min: props.min,
  max: props.max,
  count: props.ticks,
}))
const text = computed(() => valueText(props.format, locale.value, scale.value))
const names = computed(() => data.value.map(row => props.xFormat
  ? props.xFormat(row[props.x], 'axis')
  : String(row[props.x] ?? '')))

/* ── Shapes ── */

/**
 * The direction of a row from the middle. The first one is up. Rounded, as the last digits
 * of a sine are not the same in every engine, and the server is another one.
 */
const directions = computed(() => data.value.map((_, index) => {
  const angle = index / data.value.length * 2 * Math.PI
  return {
    x: roundTo(Math.sin(angle), 5),
    y: roundTo(-Math.cos(angle), 5),
  }
}))
function placeAt(index: number, at: number): [x: number, y: number] {
  const { x, y } = directions.value[index]!
  return [50 + x * at / 2, 50 + y * at / 2]
}
function pathOf(points: [number, number][]): string {
  return points.length
    ? `M${points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`
    : ''
}
const inside = (value: number): number => Math.max(0, Math.min(100, scale.value.at(value)))
const rings = computed(() => scale.value.ticks.map(tick => ({
  tick,
  at: scale.value.at(tick),
  d: pathOf(data.value.map((_, index) => placeAt(index, scale.value.at(tick)))),
})).filter(({ at }) => at > 0))
const shapes = computed(() => shown.value.map((entry, which) => {
  const points = values.value[which]!.flatMap((value, index) => value === null
    ? []
    : [
        {
          index,
          at: placeAt(index, inside(value)),
        },
      ])
  return {
    ...entry,
    points,
    d: pathOf(points.map(({ at }) => at)),
  }
}))

function lineOf(entry: { width?: number }): number {
  return entry.width ?? props.lineWidth
}
function dotStyle(entry: { css: string, width?: number }, [x, y]: [number, number], least: number): Record<string, string> {
  const size = `${Math.max(least, lineOf(entry) + least - 2)}px`
  return {
    'left': `${x}%`,
    'bottom': `${100 - y}%`,
    'width': size,
    'height': size,
    '--mz-series': entry.css,
  }
}

/**
 * The names are around it. As much is kept free at the sides as the longest one needs
 * there, up to a part of the width, and what is longer goes on in a second line.
 */
const side = computed(() => {
  const longest = names.value.reduce((most, name, index) => {
    const aside = Math.abs(directions.value[index]!.x)
    return aside > 0.3
      ? Math.max(most, name.length * (0.5 + aside / 2))
      : most
  }, 0)
  return `min(${(longest * 0.39 + 0.75).toFixed(2)}rem, 28cqw)`
})
function labelStyle(index: number): Record<string, string> {
  const { x, y } = directions.value[index]!
  const [left, top] = placeAt(index, 100)
  return {
    left: `${left}%`,
    top: `${top}%`,
    translate: `calc(${(x * 50 - 50).toFixed(2)}% + ${(x * 8).toFixed(2)}px) calc(${(y * 50 - 50).toFixed(2)}% + ${(y * 6).toFixed(2)}px)`,
    maxWidth: Math.abs(x) > 0.3
      ? `calc(${side.value} + ${((1 - Math.abs(x)) * 20).toFixed(1)}cqh)`
      : '60cqw',
  }
}

/* ── Pointing at it ── */

const plot = useTemplateRef<HTMLElement>('plot')
function scopeOf(index: number): ChartTooltipScope {
  const row = data.value[index]!
  return {
    index,
    row,
    title: props.xFormat?.(row[props.x], 'tooltip') ?? names.value[index]!,
    items: shown.value.map((entry, which) => {
      const value = values.value[which]![index]!
      return {
        key: entry.key,
        name: entry.name,
        color: entry.css,
        value,
        text: value === null
          ? '–'
          : text.value.full(value),
      }
    }),
  }
}
const { isHere, pointer, current, attributes, listeners } = useChartPointer({
  plot,
  active,
  count: () => data.value.length,
  enabled: () => !isEmpty.value && (props.tooltip || props.cursor),
  isRound: true,
  indexAt(event) {
    const box = plot.value!.getBoundingClientRect()
    const turn = Math.atan2(event.clientX - box.left - box.width / 2, box.top + box.height / 2 - event.clientY) / (2 * Math.PI)
    const count = data.value.length
    return (Math.round(turn * count) + count) % count
  },
  placeOf(index, event) {
    if (event?.pointerType === 'mouse')
      return { x: event.clientX, y: event.clientY }
    const box = plot.value!.getBoundingClientRect()
    const highest = values.value.reduce((most, list) => Math.max(most, inside(list[index] ?? scale.value.min)), 0)
    const [x, y] = placeAt(index, highest)
    return { x: box.left + box.width * x / 100, y: box.top + box.height * y / 100 }
  },
  spoken: (index) => {
    const { title, items } = scopeOf(index)
    return `${title}: ${items.map(item => `${item.name} ${item.text}`).join(', ')}`
  },
  choose: index => emit('select', { index, row: data.value[index]! }),
})
const scope = computed(() => current.value === undefined
  ? undefined
  : scopeOf(current.value))
const end = computed(() => current.value === undefined
  ? undefined
  : placeAt(current.value, 100))

/* ── Legend ── */

const legend = computed(() => props.legend === undefined
  ? series.value.length > 1 && 'bottom'
  : props.legend === true
    ? 'bottom'
    : props.legend)
const picked = ref<string>()
const fade = (key: string): string | false => !!picked.value && picked.value !== key && !hidden.value.includes(picked.value) && 'opacity-20'
const swatchOf = (key: string): Record<string, string> => ({ '--mz-series': series.value.find(entry => entry.key === key)!.css })
/** Without rows there is still something to see. */
const GHOST = 'M50 0L97.55 34.55L79.39 90.45L20.61 90.45L2.45 34.55Z'
</script>

<template>
  <figure
    :class="ui.root({ class: [part('root'), props.class] })"
    :style="{ height: toLength(props.height) }"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
  >
    <div class="grid min-h-0 grow place-items-center [container-type:size]">
      <div
        ref="plot"
        :class="ui.round({ class: ['[--mz-focus-ring-offset:0px]', part('plot')] })"
        :style="{ width: `max(4rem, min(100cqh - 3.25rem, 100cqw - 2 * ${side}))`, aspectRatio: '1' }"
        :aria-label="props.label ?? series.map(entry => entry.name).join(', ')"
        v-bind="attributes"
        v-on="listeners"
      >
        <svg aria-hidden="true" viewBox="0 0 100 100" class="absolute inset-0 size-full overflow-visible">
          <template v-if="data.length">
            <template v-if="props.grid">
              <template v-for="ring in rings" :key="ring.tick">
                <circle v-if="props.grid === 'circle'" cx="50" cy="50" :r="ring.at / 2" :class="ui.web({ class: part('grid') })" />
                <path v-else :d="ring.d" :class="ui.web({ class: part('grid') })" />
              </template>
              <line v-for="(direction, index) in directions" :key="index" x1="50" y1="50" :x2="50 + direction.x * 50" :y2="50 + direction.y * 50" :class="ui.web({ class: part('grid') })" />
            </template>
            <line
              v-if="end && props.cursor"
              x1="50"
              y1="50"
              :x2="end[0]"
              :y2="end[1]"
              class="stroke-on-surface-variant/50 [stroke-dasharray:4_4] [vector-effect:non-scaling-stroke]"
              :class="part('cursor')"
            />
          </template>
          <g v-else :class="props.loading && 'animate-skeleton-pulse'">
            <path :d="GHOST" class="fill-on-surface/3" :class="ui.web()" />
          </g>
        </svg>

        <div v-if="!isEmpty" :class="ui.marks({ class: animationDisabled ? undefined : 'animate-chart-grow' })" :style="{ '--mz-chart-from': '0.6 0.6' }">
          <svg aria-hidden="true" viewBox="0 0 100 100" class="absolute inset-0 size-full overflow-visible">
            <path
              v-for="shape in shapes"
              :key="shape.key"
              :d="shape.d"
              :class="ui.line({ class: [props.filled && 'fill-(--mz-series)/12', fade(shape.key), part('line')] })"
              :style="{ '--mz-series': shape.css }"
              :stroke-width="lineOf(shape)"
              :stroke-dasharray="shape.dashed ? `${lineOf(shape) * 2.5} ${lineOf(shape) * 2.5}` : undefined"
            />
          </svg>
          <template v-for="shape in shapes" :key="shape.key">
            <template v-for="point in shape.points" :key="point.index">
              <span
                v-if="props.points || point.index === current"
                :class="ui.dot({ class: [point.index === current ? 'ring-2 ring-surface' : 'transition-none', fade(shape.key), part('dot')] })"
                :style="dotStyle(shape, point.at, point.index === current ? 8 : 6)"
              />
            </template>
          </template>
        </div>
        <div v-if="isEmpty" :class="ui.empty({ class: part('empty') })">
          <slot v-if="!props.loading" name="empty">
            <span :class="ui.emptyLabel()">{{ props.emptyText }}</span>
          </slot>
        </div>

        <template v-if="props.yAxis && !isEmpty">
          <span
            v-for="ring in rings"
            :key="ring.tick"
            aria-hidden="true"
            class="pointer-events-none absolute end-1/2 translate-y-1/2 pe-1"
            :class="ui.tick({ class: part('yAxis') })"
            :style="{ bottom: `${50 + ring.at / 2}%` }"
          ><bdi>{{ text.axis(ring.tick) }}</bdi></span>
        </template>
        <span
          v-for="(name, index) in names"
          :key="index"
          aria-hidden="true"
          :class="ui.axisLabel({ class: [index === current && 'text-on-surface', part('xAxis')] })"
          :style="labelStyle(index)"
        >{{ name }}</span>
      </div>
    </div>

    <ChartLegend
      v-if="legend"
      v-model:hidden="hidden"
      v-model:picked="picked"
      :entries="series.map(entry => ({ ...entry, dashed: false, swatch: swatchOf(entry.key) }))"
      :ui="ui"
      :still="animationDisabled"
      :item-class="part('legendItem')"
      :class="ui.legend({ class: ['justify-center', legend === 'top' ? 'order-first pb-3' : 'pt-3', part('legend')] })"
    />

    <ChartTooltip
      v-if="isHere && scope && props.tooltip"
      :x="pointer.x"
      :y="pointer.y"
      :still="animationDisabled"
      :ui="ui"
      :look="part('tooltip')"
      :scope="scope"
      :swatch-of="swatchOf"
    >
      <slot v-if="$slots.tooltip" name="tooltip" v-bind="scope" />
    </ChartTooltip>
  </figure>
</template>
