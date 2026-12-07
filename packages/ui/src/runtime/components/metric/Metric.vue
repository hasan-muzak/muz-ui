<script setup lang="ts">
import type { CardSlots } from '../card/card'
import type { ChartRow, ChartSlots } from '../chart/chart'
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { TooltipSlots } from '../tooltip/tooltip'
import type { MetricProps } from './metric'
import { computed, inject } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { metricChange, metricText } from '../../utils/metric'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import MCard from '../card/Card.vue'
import { CARD_GROUP } from '../card/context'
import MAreaChart from '../chart/AreaChart.vue'
import MBarChart from '../chart/BarChart.vue'
import MLineChart from '../chart/LineChart.vue'
import MIcon from '../icon/Icon.vue'
import MProgressBar from '../progress-bar/ProgressBar.vue'
import MSkeleton from '../skeleton/Skeleton.vue'
import MTooltip from '../tooltip/Tooltip.vue'
import { metricMaterial } from './metric.material'
import { metricNormal } from './metric.normal'

const _props = withDefaults(defineProps<MetricProps>(), {
  change: 'percent',
  better: 'higher',
  x: 'time',
  y: 'value',
  chart: 'area',
  chartHeight: 48,
  loader: 'skeleton',
  color: 'primary',
  emptyText: 'No data',
  previousLabel: 'Before',
  upLabel: 'Up',
  downLabel: 'Down',
  infoLabel: 'About this',
  headingLevel: 3,
  bordered: undefined,
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the title text. */
  title?: () => unknown
  /** Replaces the value, for markup. The change is still beside it. */
  value?: () => unknown
  /** Replaces `description`. */
  description?: () => unknown
  /** At the end of the header, such as a menu. */
  actions?: () => unknown
  /** Below the value and the description. */
  default?: () => unknown
  /** Replaces the chart, from edge to edge at the bottom. */
  chart?: () => unknown
}>()

const props = useDefaults(_props, 'MMetric')
const { locale } = useMuzContext()
// The card, the bar and the chart take it from the prop. This is for what is in between.
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: metricMaterial, normal: metricNormal })
const group = inject(CARD_GROUP, undefined)
const size = computed(() => props.size ?? group?.look.value.size ?? 'md')

const write = computed(() => metricText(props.format, locale.value))
const valueText = computed(() => typeof props.value === 'number'
  ? write.value(props.value)
  : props.value ?? undefined)
const change = computed(() => props.change === false
  ? undefined
  : metricChange(props.value, props.previous, { mode: props.change, better: props.better }))
const changeText = computed(() => {
  if (!change.value)
    return ''
  return props.change === 'percent'
    ? new Intl.NumberFormat(locale.value, { style: 'percent', maximumFractionDigits: 1 }).format(change.value.amount)
    : write.value(change.value.amount)
})
const previousText = computed(() => typeof props.previous === 'number'
  ? `${props.previousLabel}: ${write.value(props.previous)}`
  : undefined)

/** A share of the limit, and the colour it is at. */
const meter = computed(() => {
  if (props.max === undefined || typeof props.value !== 'number')
    return undefined
  const share = props.max > 0
    ? props.value / props.max
    : 1
  return {
    share,
    color: share >= 1
      ? 'error' as const
      : share >= 0.8
        ? 'warning' as const
        : typeof props.color === 'string' && props.color in TONE_CLASS
          ? props.color as keyof typeof TONE_CLASS
          : 'primary' as const,
  }
})

/** Numbers alone are evenly apart. */
const isPlain = computed(() => (props.trend ?? []).every(entry => entry === null || typeof entry === 'number'))
const rows = computed<ChartRow[]>(() => isPlain.value
  ? (props.trend ?? []).map((value, index) => ({ [props.x]: index, [props.y]: value }))
  : props.trend as ChartRow[])
const chartIs = computed(() => ({ area: MAreaChart, line: MLineChart, bar: MBarChart })[props.chart])
/** What the chosen chart takes: a bar chart has no line, a line chart no bars. */
const chartOptions = computed(() => {
  const range = { min: props.chartMin, max: props.chartMax }
  if (props.chart === 'bar')
    return { ...range, barWidth: props.barWidth, radius: props.barRadius }
  const line = {
    ...range,
    lineWidth: props.lineWidth,
    curve: props.curve,
    points: props.points,
    connect: props.connect,
  }
  return props.chart === 'area'
    ? { ...line, fill: props.fill }
    : line
})
const chartFormat = computed(() => (value: number) => write.value(value))

/** In place of the numbers, which are not there yet. */
const isSkeleton = computed(() => !!props.loading && props.loader === 'skeleton')

const ui = computed(() => recipe.value({
  size: size.value,
  tone: change.value?.tone,
}))
const part = (name: keyof NonNullable<MetricProps['ui']>): string | undefined => props.ui?.[name]
/** The card is the root, and its parts are the metric's too. Its `description` is the metric's own. */
const cardUi = computed<CardSlots | undefined>(() => props.ui && { ...props.ui, root: undefined, description: undefined })
const tooltipUi = computed(() => forwardUi<TooltipSlots>(props.ui, 'changeTooltip'))
/** Inner components whose own part is the one of their prefix, given as their class. */
const meterUi = computed(() => ({
  ...forwardUi<ProgressBarSlots>(props.ui, 'meter'),
  root: undefined,
}))
const skeletonUi = computed(() => ({
  ...forwardUi<SkeletonSlots>(props.ui, 'skeleton'),
  root: undefined,
}))
const chartUi = computed(() => ({
  ...forwardUi<ChartSlots>(props.ui, 'chart'),
  root: undefined,
}))
</script>

<template>
  <MCard
    flush
    title-variant="label"
    media-placement="bottom"
    :variant="props.variant"
    :size="props.size"
    :radius="props.radius"
    :elevation="props.elevation"
    :bordered="props.bordered"
    :icon="props.icon"
    :loading="props.loading && props.loader === 'progress'"
    :pressable="props.pressable"
    :to="props.to"
    :href="props.href"
    :heading-level="props.headingLevel"
    :info="props.info"
    :info-label="props.infoLabel"
    :ui="cardUi"
    :disable-animation="props.disableAnimation"
    :class="ui.root({ class: [part('root'), props.class] })"
  >
    <template v-if="props.title || $slots.title" #title>
      <slot name="title">
        {{ props.title }}
      </slot>
    </template>
    <template v-if="$slots.actions" #actions>
      <slot name="actions" />
    </template>

    <div :class="ui.content({ class: [!(props.title || props.icon || $slots.title || $slots.actions) && 'pt-(--mz-card-pad)', part('content')] })" :aria-busy="isSkeleton ? 'true' : undefined" :data-mz-motion="motionAttr">
      <div :class="ui.figure({ class: part('figure') })">
        <span :class="ui.value({ class: part('value') })">
          <slot name="value">
            <MSkeleton v-if="isSkeleton" :ui="skeletonUi" :class="ui.skeleton({ class: ['w-[3.5em]', part('skeleton')] })" />
            <template v-else-if="valueText === undefined">
              <span aria-hidden="true">-</span><span class="sr-only">{{ props.emptyText }}</span>
            </template>
            <template v-else>
              {{ valueText }}<span v-if="props.unit" :class="ui.unit({ class: part('unit') })">{{ props.unit }}</span>
            </template>
          </slot>
        </span>
        <span v-if="props.max !== undefined && !isSkeleton" :class="ui.limit({ class: part('limit') })">/ {{ write(props.max) }}</span>
        <MSkeleton v-if="isSkeleton && props.change !== false" :ui="skeletonUi" :class="ui.skeleton({ class: ['w-10 text-sm', part('skeleton')] })" />
        <MTooltip v-else-if="change && !isSkeleton" :text="previousText" :ui="tooltipUi">
          <span :class="ui.change({ class: part('change') })">
            <MIcon
              v-if="change.direction !== 'same'"
              :class="ui.changeIcon({ class: part('changeIcon') })"
              :name="change.direction === 'up' ? 'north_east' : 'south_east'"
              :label="change.direction === 'up' ? props.upLabel : props.downLabel"
            />
            {{ changeText }}
            <span v-if="previousText" class="sr-only">, {{ previousText }}</span>
          </span>
        </MTooltip>
      </div>

      <MSkeleton v-if="isSkeleton && props.max !== undefined" :ui="skeletonUi" :class="ui.meter({ class: ['h-1 w-full', part('meter')] })" shape="box" />
      <MProgressBar
        v-else-if="meter"
        size="xs"
        :value="Math.min(props.value as number, props.max!)"
        :max="props.max"
        :color="meter.color"
        :aria-label="props.title"
        :disable-animation="props.disableAnimation"
        :ui="meterUi"
        :class="ui.meter({ class: part('meter') })"
      />

      <div v-if="props.description || $slots.description" :class="ui.description({ class: part('description') })">
        <slot name="description">
          {{ props.description }}
        </slot>
      </div>
      <slot />
    </div>

    <template v-if="$slots.chart || props.trend" #media>
      <slot name="chart">
        <component
          :is="chartIs"
          sparkline
          :data="isSkeleton ? [] : rows"
          :x="props.x"
          :x-type="isPlain ? 'number' : undefined"
          :series="[{ key: props.y, name: props.title, color: props.color, dashed: props.dashed }]"
          v-bind="chartOptions"
          :label="props.title"
          :height="props.chartHeight"
          :format="chartFormat"
          :tooltip="false"
          :cursor="false"
          :loading="props.loading"
          :disable-animation="props.disableAnimation"
          :ui="chartUi"
          :class="ui.chart({ class: part('chart') })"
        >
          <template #empty>
            <span :class="ui.empty({ class: part('empty') })">{{ props.emptyText }}</span>
          </template>
        </component>
      </slot>
    </template>
  </MCard>
</template>
