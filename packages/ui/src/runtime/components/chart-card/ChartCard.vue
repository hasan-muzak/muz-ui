<script setup lang="ts">
import type { CardSlots } from '../card/card'
import type { ChartRow, ChartSeries, ChartSlots, ChartTooltipScope } from '../chart/chart'
import type { ChartCardProps } from './chart-card'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { readValue } from '../../utils/chart'
import { metricText } from '../../utils/metric'
import { forwardUi } from '../../utils/ui'
import MCard from '../card/Card.vue'
import MAreaChart from '../chart/AreaChart.vue'
import MBarChart from '../chart/BarChart.vue'
import MLineChart from '../chart/LineChart.vue'
import { chartCardMaterial } from './chart-card.material'
import { chartCardNormal } from './chart-card.normal'

const _props = withDefaults(defineProps<ChartCardProps>(), {
  chart: 'line',
  curve: 'linear',
  summary: 'sum',
  legend: 'top',
  height: 280,
  infoLabel: 'About this',
  headingLevel: 3,
  // The charts' own defaults, which would otherwise be `false` when absent.
  xAxis: undefined,
  yAxis: undefined,
  grid: undefined,
  tooltip: undefined,
  points: undefined,
  connect: undefined,
  showValues: undefined,
  cursor: undefined,
  bordered: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A row was clicked, or chosen with Enter. */
  select: [point: { index: number, row: ChartRow }]
}>()
defineSlots<{
  /** Replaces the title text. */
  title?: () => unknown
  /** At the end of the header, such as a choice of what to group by, or a menu. */
  actions?: () => unknown
  /** Below the chart. */
  default?: () => unknown
  /** Replaces what is in the tooltip. Receives `index`, `row`, `title`, `items` and `total`. */
  tooltip?: (props: ChartTooltipScope) => unknown
  /** Replaces the text on a chart without values. */
  empty?: () => unknown
}>()
/** The row that is pointed at. Give several charts the same one and they point together. */
const active = defineModel<number | null>('active', { default: null })
/** Keys of the series that are hidden in the legend. Works without `v-model` too. */
const hidden = defineModel<string[]>('hidden', {
  default: () => [],
})

const props = useDefaults(_props, 'MChartCard')
const { locale } = useMuzContext()
const recipe = useThemeRecipe({ material: chartCardMaterial, normal: chartCardNormal })

const write = computed(() => {
  const format = props.format
  return typeof format === 'function'
    ? (value: number) => format(value, 'tooltip')
    : metricText(format, locale.value)
})

const SUMMARY = {
  sum: (values: number[]) => values.reduce((all, value) => all + value, 0),
  average: (values: number[]) => values.reduce((all, value) => all + value, 0) / values.length,
  min: (values: number[]) => Math.min(...values),
  max: (values: number[]) => Math.max(...values),
  last: (values: number[]) => values.at(-1)!,
}

/** The series with what the legend says beside each. Hidden ones keep theirs. */
const series = computed<ChartSeries[]>(() => {
  const list = (typeof props.series === 'string'
    ? [props.series]
    : props.series ?? [])
    .map(entry => typeof entry === 'string'
      ? { key: entry }
      : entry)
  const summary = props.summary
  if (summary === false)
    return list
  const of = typeof summary === 'function'
    ? summary
    : SUMMARY[summary]
  return list.map((entry) => {
    if (entry.value !== undefined)
      return entry
    const values = (props.data ?? []).map(row => readValue(row[entry.key])).filter((value): value is number => value !== null)
    // Nothing is not zero: without values the legend has names only.
    return values.length
      ? {
          ...entry,
          value: write.value(of(values, entry.key)),
        }
      : entry
  })
})

/** All values of all series together, for `total`. */
const total = computed(() => {
  if (!props.total || !props.data?.length)
    return undefined
  let sum = 0
  for (const entry of series.value) {
    for (const row of props.data)
      sum += readValue(row[entry.key]) ?? 0
  }
  return write.value(sum)
})

const chartIs = computed(() => ({ area: MAreaChart, line: MLineChart, bar: MBarChart })[props.chart])
/** What only one kind of chart knows. The others would put it on their root as an attribute. */
const own = computed(() => props.chart === 'bar'
  ? {
      stacked: props.stacked,
      orientation: props.orientation,
      barWidth: props.barWidth,
      showValues: props.showValues,
      cursor: props.cursor,
    }
  : {
      curve: props.curve,
      lineWidth: props.lineWidth,
      points: props.points,
      connect: props.connect,
      cursor: props.cursor === 'band'
        ? 'line'
        : props.cursor,
      ...props.chart === 'area' && { stacked: props.stacked, fill: props.fill },
    })

const ui = computed(() => recipe.value())
const part = (name: keyof NonNullable<ChartCardProps['ui']>): string | undefined => props.ui?.[name]
/** The card is the root, and its parts are the chart card's too. */
const cardUi = computed<CardSlots | undefined>(() => props.ui && { ...props.ui, root: undefined })
/** The chart's parts, whose own is `chart`. */
const chartUi = computed(() => ({
  ...forwardUi<ChartSlots>(props.ui, 'chart'),
  root: undefined,
}))
</script>

<template>
  <MCard
    title-variant="label"
    :description="props.description"
    :variant="props.variant"
    :layout="props.layout"
    :size="props.size"
    :radius="props.radius"
    :elevation="props.elevation"
    :bordered="props.bordered"
    :icon="props.icon"
    :loading="props.loading"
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

    <component
      :is="chartIs"
      v-bind="own"
      v-model:active="active"
      v-model:hidden="hidden"
      :data="props.data"
      :x="props.x"
      :series="series"
      :label="props.label ?? props.title"
      :height="props.height"
      :format="props.format"
      :x-type="props.xType"
      :x-format="props.xFormat"
      :time-zone="props.timeZone"
      :min="props.min"
      :max="props.max"
      :ticks="props.ticks"
      :x-axis="props.xAxis"
      :y-axis="props.yAxis"
      :grid="props.grid"
      :legend="props.legend"
      :legend-total="total"
      :tooltip="props.tooltip"
      :references="props.references"
      :loading="props.loading"
      :empty-text="props.emptyText"
      :total-label="props.totalLabel"
      :disable-animation="props.disableAnimation"
      :ui="chartUi"
      :class="ui.chart({ class: part('chart') })"
      @select="emit('select', $event)"
    >
      <template v-if="$slots.tooltip" #tooltip="scope">
        <slot name="tooltip" v-bind="scope" />
      </template>
      <template v-if="$slots.empty" #empty>
        <slot name="empty" />
      </template>
    </component>
    <slot />
  </MCard>
</template>
