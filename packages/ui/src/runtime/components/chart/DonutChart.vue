<script setup lang="ts">
import type { RippleSlots } from '../ripple/ripple'
import type { ChartTooltipScope, DonutChartProps, DonutChartSelection, DonutChartTotal } from './chart'
import { useTransition } from '@vueuse/core'
import { computed, ref, useId, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import ChartLegend from '../../internal/ChartLegend.vue'
import ChartTooltip from '../../internal/ChartTooltip.vue'
import { useChartPointer } from '../../internal/useChartPointer'
import { withParts } from '../../utils/chart-parts'
import { plainSpaces } from '../../utils/date'
import { DONUT_RADIUS, drawSlices, readSlices, visibleShares } from '../../utils/donut'
import { toLength } from '../../utils/length'
import { forwardUi } from '../../utils/ui'
import { chartMaterial } from './chart.material'
import { chartNormal } from './chart.normal'

const _props = withDefaults(defineProps<DonutChartProps>(), {
  x: 'name',
  series: 'value',
  size: 200,
  thickness: 30,
  max: 8,
  othersLabel: 'Others',
  center: true,
  totalLabel: 'Total',
  legend: 'end',
  legendValue: 'share',
  tooltip: true,
  emptyText: 'No data',
  // Would otherwise be `false` when absent.
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A slice was clicked, or chosen with Enter. `row` is missing for the one with the rest. */
  select: [slice: DonutChartSelection]
}>()
defineSlots<{
  /** Replaces what is in the middle. Receives `name`, `value` and `text`: of the whole, or of the slice that is pointed at when there is no tooltip. */
  center?: (props: DonutChartTotal) => unknown
  /** Replaces what is in the tooltip. Receives `index`, `row`, `title` and `items`. */
  tooltip?: (props: ChartTooltipScope) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()
/** Name of the slice that is pointed at. */
const active = defineModel<string | null>('active', { default: null })
/** Names of the slices that are hidden in the legend. Works without `v-model` too. */
const hidden = defineModel<string[]>('hidden', {
  default: () => [],
})

const props = useDefaults(_props, 'MDonutChart')
const id = useId()
const { locale, shape } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: chartMaterial, normal: chartNormal })
/** Every part with what `ui` adds to it, also in the legend and the tooltip. */
const ui = computed(() => withParts(recipe.value({ type: 'donut', loading: !!props.loading, animated: !animationDisabled.value }), props.ui))

/* ── Data ── */

const slices = computed(() => readSlices(props.data ?? [], {
  x: props.x,
  series: props.series,
  max: props.max,
  othersLabel: props.othersLabel,
  colors: props.colors,
}))
const shown = computed(() => slices.value.filter(({ key, value }) => value > 0 && !hidden.value.includes(key)))
const total = computed(() => shown.value.reduce((sum, { value }) => sum + value, 0))
const isEmpty = computed(() => !total.value)
const shareOf = (key: string): number => (shown.value.find(slice => slice.key === key)?.value ?? 0) / (total.value || 1)

function write(value: number, place: 'axis' | 'tooltip' = 'tooltip'): string {
  return plainSpaces(typeof props.format === 'function'
    ? props.format(value, place)
    : new Intl.NumberFormat(locale.value, props.format).format(value))
}
function writeShare(share: number): string {
  return plainSpaces(new Intl.NumberFormat(locale.value, {
    style: 'percent',
    // Not zero for what is there, and not all of it when there is more.
    maximumFractionDigits: (share && share < 0.01) || (share < 1 && share > 0.99)
      ? 1
      : 0,
  }).format(share))
}

/* ── Shapes ── */

/** In pixels, for the gap and the corners. A length in words is taken to be the usual one. */
const pixels = computed(() => typeof props.size === 'number'
  ? props.size
  : 200)
const gap = computed(() => Math.min(3, 200 / pixels.value))
/** How much of the circle each one gets. */
const sizes = computed(() => visibleShares(
  slices.value.map(({ key }) => shareOf(key)),
  (gap.value + 2) / (DONUT_RADIUS * Math.PI * (props.half
    ? 1
    : 2)),
))
const sizeOf = (key: string): number => sizes.value[slices.value.findIndex(slice => slice.key === key)] ?? 0

/** More than there are, so that a slice that comes or goes has a place to grow from. */
const PLACES = 48
/** One value after the other, so each slice moves and the others make room for it. */
const shares = useTransition(() => Array.from({
  length: Math.max(PLACES, sizes.value.length),
}, (_, index) => sizes.value[index] ?? 0), {
  duration: 350,
  easing: [0.2, 0, 0, 1],
  disabled: animationDisabled,
})

const CORNERS: Record<string, number> = {
  none: 0,
  xs: 3,
  sm: 5,
  md: 8,
  lg: 12,
  xl: 16,
}
const drawn = computed(() => drawSlices(slices.value.map((_, index) => shares.value[index] ?? 0), {
  thickness: props.thickness,
  half: !!props.half,
  gap: gap.value,
  corner: shape.value === 'sharp'
    ? 0
    : (CORNERS[props.radius ?? 'xs'] ?? 999) * 100 / pixels.value,
}))
/** Half a circle is as high as its radius. */
const boxHeight = computed(() => props.half
  ? 50
  : 100)

/* ── Pointing at it ── */

const plot = useTemplateRef<HTMLElement>('plot')
const index = computed({
  get: () => {
    const at = shown.value.findIndex(({ key }) => key === active.value)
    return at < 0
      ? null
      : at
  },
  set: (at) => {
    active.value = at === null
      ? null
      : shown.value[at]?.key ?? null
  },
})
function scopeOf(at: number): ChartTooltipScope {
  const slice = shown.value[at]!
  return {
    index: props.data?.indexOf(slice.row!) ?? -1,
    row: slice.row ?? { [props.x]: slice.name, [props.series]: slice.value },
    title: '',
    items: [
      {
        key: slice.key,
        name: slice.name,
        color: slice.css,
        value: slice.value,
        text: write(slice.value),
        share: shareOf(slice.key),
      },
    ],
  }
}
/** Where a slice is, from the middle of the circle: 0 is up, and 1 all the way round. */
function turnOf(share: number): number {
  return props.half
    ? share / 2 - 0.25
    : share
}
const { isHere, pointer, current, attributes, listeners } = useChartPointer({
  plot,
  active: index,
  count: () => shown.value.length,
  enabled: () => !isEmpty.value,
  isRound: true,
  indexAt(event) {
    const box = plot.value!.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width * 100 - 50
    const y = (event.clientY - box.top) / box.height * boxHeight.value - 50
    const distance = Math.hypot(x, y)
    if (distance > 50 || distance < DONUT_RADIUS * (1 - props.thickness / 100) - 1)
      return undefined
    const turn = Math.atan2(x, -y) / (2 * Math.PI)
    const at = props.half
      ? (turn + 0.25) * 2
      : (turn + 1) % 1
    let sum = 0
    return shown.value.findIndex(({ key }) => {
      sum += sizeOf(key)
      return at <= sum + 1e-9
    })
  },
  placeOf(at, event) {
    if (event?.pointerType === 'mouse')
      return { x: event.clientX, y: event.clientY }
    const box = plot.value!.getBoundingClientRect()
    const before = shown.value.slice(0, at).reduce((sum, { key }) => sum + sizeOf(key), 0)
    const angle = turnOf(before + sizeOf(shown.value[at]!.key) / 2) * 2 * Math.PI
    const distance = DONUT_RADIUS * (1 - props.thickness / 200)
    return {
      x: box.left + box.width * (50 + Math.sin(angle) * distance) / 100,
      y: box.top + box.height * (50 - Math.cos(angle) * distance) / boxHeight.value,
    }
  },
  spoken: (at) => {
    const [item] = scopeOf(at).items
    return `${item!.name}: ${item!.text}, ${writeShare(item!.share!)}`
  },
  choose: (at) => {
    const { name, value, row } = shown.value[at]!
    emit('select', { name, value, row })
  },
})
const scope = computed(() => current.value === undefined
  ? undefined
  : scopeOf(current.value))

/* ── Beside and inside it ── */

const legend = computed(() => props.legend === true
  ? 'end'
  : props.legend)
const picked = ref<string>()
/** What is pointed at, here or in the legend. The others step back. */
const loud = computed(() => picked.value && !hidden.value.includes(picked.value)
  ? picked.value
  : scope.value?.items[0]!.key)
const swatchOf = (key: string): Record<string, string> => ({ '--mz-series': slices.value.find(slice => slice.key === key)!.css })
const entries = computed(() => slices.value.map(slice => ({
  key: slice.key,
  name: slice.name,
  swatch: swatchOf(slice.key),
  value: props.legendValue === 'value' || props.legendValue === 'both'
    ? write(slice.value)
    : undefined,
  share: props.legendValue === 'share' || props.legendValue === 'both'
    ? hidden.value.includes(slice.key)
      ? '–'
      : writeShare(shareOf(slice.key))
    : undefined,
})))

/** With a tooltip the middle is always the whole. Without one it is where a slice is read. */
const middle = computed<DonutChartTotal>(() => {
  const slice = shown.value.find(({ key }) => key === loud.value)
  return slice && !(isHere.value && props.tooltip)
    ? {
        name: slice.name,
        value: slice.value,
        text: write(slice.value, 'axis'),
      }
    : {
        name: props.totalLabel,
        value: total.value,
        text: write(total.value, 'axis'),
      }
})
const hasMiddle = computed(() => props.center && props.thickness <= 50)
/** As large as the hole has room for, in parts of the width of the donut. */
const middleFont = computed(() => {
  const hole = DONUT_RADIUS * 2 * (1 - props.thickness / 100)
  return `clamp(0.75rem, ${Math.min(13, hole * 0.82 / (Math.max(3, middle.value.text.length) * 0.58)).toFixed(2)}cqi, 2.25rem)`
})
/** Its plot is the `round` part of the recipe. */
const part = (name: keyof NonNullable<DonutChartProps['ui']>): string | undefined => props.ui?.[name]
const ghost = computed(() => drawSlices([1], {
  thickness: props.thickness,
  half: !!props.half,
  gap: 0,
  corner: 0,
})[0]!.d)
</script>

<template>
  <figure
    :class="ui.root({ class: [
      'items-center justify-center',
      legend === 'end' ? 'flex-row flex-wrap gap-x-8 gap-y-4' : 'gap-4',
      !legend && 'w-fit max-w-full',
      props.class,
    ] })"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
  >
    <div
      ref="plot"
      :class="ui.round({ class: ['@container max-w-full', props.half && 'rounded-none', part('plot')] })"
      :style="{ width: toLength(props.size), aspectRatio: `100 / ${boxHeight}` }"
      :aria-label="props.label ?? slices.map(slice => slice.name).join(', ')"
      v-bind="attributes"
      v-on="listeners"
    >
      <svg aria-hidden="true" :viewBox="`0 0 100 ${boxHeight}`" :class="ui.canvas()">
        <!-- It is drawn like with a pencil, from the top. -->
        <mask v-if="!animationDisabled" :id="`${id}-mask`" maskUnits="userSpaceOnUse" x="-10" y="-10" width="120" height="120">
          <circle
            cx="50"
            cy="50"
            r="30"
            fill="none"
            stroke="white"
            stroke-width="60"
            pathLength="100"
            stroke-dasharray="100 100"
            :class="ui.sweep()"
            :transform="`rotate(${props.half ? 180 : -90} 50 50)`"
          />
        </mask>
        <path v-if="isEmpty" :d="ghost" transform="translate(50 50)" :class="ui.emptyShape()" />
        <g v-else :mask="animationDisabled ? undefined : `url(#${id}-mask)`">
          <g v-for="(slice, at) in slices" :key="slice.key" :class="ui.slice({ class: [loud === slice.key && 'scale-[1.03]', loud !== undefined && loud !== slice.key && 'opacity-40'] })" :style="{ '--mz-series': slice.css }">
            <path v-if="drawn[at]!.d" :d="drawn[at]!.d" transform="translate(50 50)" />
          </g>
        </g>
      </svg>

      <div v-if="isEmpty" :class="ui.center({ class: ['inset-y-0 content-center', props.half && 'content-end'] })">
        <slot v-if="!props.loading" name="empty">
          <span :class="ui.emptyLabel({ class: 'hidden @min-[6rem]:inline' })">{{ props.emptyText }}</span>
        </slot>
      </div>
      <div
        v-else-if="hasMiddle"
        aria-hidden="true"
        :class="ui.center({ class: ['hidden @min-[6rem]:grid', props.half ? 'bottom-0' : 'inset-y-0 content-center'] })"
        :style="{ paddingInline: `${50 - DONUT_RADIUS * (1 - props.thickness / 100) * 0.86}%` }"
      >
        <slot name="center" v-bind="middle">
          <bdi :class="ui.centerValue()" :style="{ fontSize: middleFont, lineHeight: 1.1 }">{{ middle.text }}</bdi>
          <span :class="ui.centerLabel()">{{ middle.name }}</span>
        </slot>
      </div>
    </div>

    <ChartLegend
      v-if="legend && slices.length"
      v-model:hidden="hidden"
      v-model:picked="picked"
      :entries="entries"
      :ui="ui"
      :ripple="forwardUi<RippleSlots>(props.ui, 'legendRipple')"
      :rows="legend === 'end'"
      :still="animationDisabled"
      :class="ui.legend({ class: [
        legend === 'end' ? 'min-w-0 max-w-72 grow basis-40 flex-col flex-nowrap px-1.5' : 'justify-center',
        legend === 'top' && 'order-first',
      ] })"
    />

    <ChartTooltip
      v-if="isHere && scope && props.tooltip"
      :x="pointer.x"
      :y="pointer.y"
      :still="animationDisabled"
      :ui="ui"
      :scope="scope"
      :swatch-of="swatchOf"
      :share="writeShare"
    >
      <slot v-if="$slots.tooltip" name="tooltip" v-bind="scope" />
    </ChartTooltip>
  </figure>
</template>
