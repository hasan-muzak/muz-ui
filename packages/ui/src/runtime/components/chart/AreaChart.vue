<script setup lang="ts">
import type { AreaChartProps, ChartRow, ChartTooltipScope } from './chart'
import { useDefaults } from '../../composables/useDefaults'
import Chart from '../../internal/Chart.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<AreaChartProps>(), {
  curve: 'smooth',
  lineWidth: 2,
  fill: undefined,
  stacked: undefined,
  ticks: 4,
  xAxis: true,
  yAxis: true,
  grid: true,
  tooltip: true,
  timeZone: 'UTC',
  emptyText: 'No data',
  totalLabel: 'Total',
  // Would otherwise be `false` when absent.
  legend: undefined,
  cursor: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A row was clicked, or chosen with Enter. */
  select: [point: { index: number, row: ChartRow }]
}>()
defineSlots<{
  /** Replaces what is in the tooltip. Receives `index`, `row`, `title`, `items` and `total`. */
  tooltip?: (props: ChartTooltipScope) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()
/** The row that is pointed at. Give several charts the same one and they point together. */
const active = defineModel<number | null>('active', { default: null })
/** Keys of the series that are hidden in the legend. Works without `v-model` too. */
const hidden = defineModel<string[]>('hidden', {
  default: () => [],
})

const props = useDefaults(_props, 'MAreaChart')
</script>

<template>
  <Chart
    v-bind="$attrs"
    v-model:active="active"
    v-model:hidden="hidden"
    type="area"
    :settings="props"
    @select="emit('select', $event)"
  >
    <template v-if="$slots.tooltip" #tooltip="scope">
      <slot name="tooltip" v-bind="scope" />
    </template>
    <template v-if="$slots.empty" #empty>
      <slot name="empty" />
    </template>
  </Chart>
</template>
