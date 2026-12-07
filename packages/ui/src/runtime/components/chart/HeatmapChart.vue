<script setup lang="ts">
import type { ChartTooltipScope, HeatmapChartProps, HeatmapPoint } from './chart'
import { computed, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import ChartTooltip from '../../internal/ChartTooltip.vue'
import { useChartPointer } from '../../internal/useChartPointer'
import { chartColor } from '../../utils/chart'
import { withParts } from '../../utils/chart-parts'
import { heatmapGrid, heatmapScale } from '../../utils/heatmap'
import { toLength } from '../../utils/length'
import { TONE_CLASS } from '../../utils/tone'
import { chartMaterial } from './chart.material'
import { chartNormal } from './chart.normal'

const _props = withDefaults(defineProps<HeatmapChartProps>(), {
  value: 'value',
  color: 'primary',
  colorBelow: 'error',
  xAxis: true,
  yAxis: true,
  ticks: 12,
  legend: true,
  tooltip: true,
  emptyText: 'No data',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A tile was clicked, or chosen with Enter. */
  select: [point: HeatmapPoint]
}>()
defineSlots<{
  /** Replaces what is in the tooltip. Receives `index`, `row`, `title` and `items`. */
  tooltip?: (props: ChartTooltipScope) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()
/** The tile that is pointed at, row by row from the top start. */
const active = defineModel<number | null>('active', { default: null })

const props = useDefaults(_props, 'MHeatmapChart')
const { locale } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: chartMaterial, normal: chartNormal })
const look = computed(() => recipe.value({ type: 'heatmap', loading: !!props.loading }))
/** Every part with what `ui` adds to it, also in the tooltip. */
const ui = computed(() => withParts(look.value, props.ui))
/** For a part that is not the slot of its name: the body is `heatBody`, the axes `heatTick`, the legend `heatLegend`. */
const part = (name: keyof NonNullable<HeatmapChartProps['ui']>): string | undefined => props.ui?.[name]
const plot = useTemplateRef<HTMLElement>('plot')

// ── Tiles ─────────────────────────────────────────────────────────────────────────────────

const grid = computed(() => heatmapGrid(props.data ?? [], {
  x: props.x,
  y: props.y,
  value: props.value,
  xValues: props.xValues,
  yValues: props.yValues,
}))
const values = computed(() => grid.value.cells.flatMap(cell => cell.value === null
  ? []
  : [cell.value]))
const isEmpty = computed(() => !values.value.length)
/** Without anything to place, a grid of a few made-up rows stands in. */
const columnCount = computed(() => grid.value.columns.length || 12)
const rowCount = computed(() => grid.value.rows.length || 7)
const scale = computed(() => heatmapScale(values.value, {
  min: props.min,
  max: props.max,
  center: props.center,
  steps: props.steps,
}))
const low = computed(() => props.min ?? Math.min(0, ...values.value))
const high = computed(() => props.max ?? Math.max(low.value, ...values.value))

/** Light text on tiles that are dark enough for it. */
const STRONG = 0.6
const tiles = computed(() => isEmpty.value
  ? Array.from({ length: columnCount.value * rowCount.value }, (_, index) => ({ index, heat: undefined, below: false }))
  : grid.value.cells.map((cell, index) => ({
      index,
      ...(cell.value === null
        ? { heat: undefined, below: false }
        : scale.value(cell.value)),
    })))

// ── Words ─────────────────────────────────────────────────────────────────────────────────

function writer(place: 'axis' | 'tooltip'): (value: number) => string {
  const format = props.format
  if (typeof format === 'function')
    return value => format(value, place)
  const intl = new Intl.NumberFormat(locale.value, format ?? (place === 'axis'
    ? { notation: 'compact', maximumFractionDigits: 1 }
    : { maximumFractionDigits: 2 }))
  return value => intl.format(value)
}
const write = computed(() => writer('tooltip'))
const writeShort = computed(() => writer('axis'))
const dates = computed(() => new Intl.DateTimeFormat(locale.value, { month: 'short', day: 'numeric', timeZone: 'UTC' }))
function keyText(value: unknown, format: HeatmapChartProps['xFormat'], place: 'axis' | 'tooltip'): string {
  if (format)
    return format(value, place)
  return value instanceof Date
    ? dates.value.format(value)
    : String(value)
}
const xText = (column: number, place: 'axis' | 'tooltip' = 'axis') => keyText(grid.value.columns[column], props.xFormat, place)
const yText = (row: number, place: 'axis' | 'tooltip' = 'axis') => keyText(grid.value.rows[row], props.yFormat, place)
/** Every few columns has a name, when there are more than `ticks`. A row always has room for one. */
const every = (count: number) => Math.max(1, Math.ceil(count / Math.max(1, props.ticks)))

// ── Pointing ──────────────────────────────────────────────────────────────────────────────

const toneCss = (below: boolean) => chartColor(below ? props.colorBelow : props.color, 0, true)
/** The colour of a tile as CSS, for the tooltip, which is not inside the chart. */
function colorOf(index: number): string {
  const tile = tiles.value[index]
  if (!tile || tile.heat === undefined)
    return 'transparent'
  return `color-mix(in oklab, ${toneCss(tile.below)} ${tile.heat * 100}%, color-mix(in oklab, var(--mz-color-on-surface) 7%, var(--mz-color-surface)))`
}
function pointOf(index: number): HeatmapPoint {
  const cell = grid.value.cells[index]!
  return {
    index,
    x: cell.x,
    y: cell.y,
    value: cell.value,
    row: cell.row,
  }
}
function scopeOf(index: number): ChartTooltipScope {
  const cell = grid.value.cells[index]!
  const column = index % columnCount.value
  const row = Math.floor(index / columnCount.value)
  return {
    index,
    row: cell.row ?? {},
    title: `${yText(row, 'tooltip')} · ${xText(column, 'tooltip')}`,
    items: [
      {
        key: 'value',
        name: props.name ?? props.value,
        color: colorOf(index),
        value: cell.value,
        text: cell.value === null
          ? '-'
          : write.value(cell.value),
      },
    ],
  }
}

const { isHere, pointer, current, attributes, listeners } = useChartPointer({
  plot,
  active,
  count: () => grid.value.cells.length,
  enabled: () => !isEmpty.value,
  columns: () => columnCount.value,
  indexAt(event) {
    const box = plot.value!.getBoundingClientRect()
    const column = Math.floor((event.clientX - box.left) / box.width * columnCount.value)
    const row = Math.floor((event.clientY - box.top) / box.height * rowCount.value)
    if (column < 0 || row < 0 || column >= columnCount.value || row >= rowCount.value)
      return undefined
    return row * columnCount.value + column
  },
  placeOf(index, event) {
    if (event?.pointerType === 'mouse')
      return { x: event.clientX, y: event.clientY }
    const box = plot.value!.getBoundingClientRect()
    return {
      x: box.left + (index % columnCount.value + 0.5) * box.width / columnCount.value,
      y: box.top + (Math.floor(index / columnCount.value) + 0.5) * box.height / rowCount.value,
    }
  },
  spoken: (index) => {
    const scope = scopeOf(index)
    return `${scope.title}: ${scope.items[0]!.text}`
  },
  choose: index => emit('select', pointOf(index)),
})
const scope = computed(() => current.value === undefined
  ? undefined
  : scopeOf(current.value))
const activeColumn = computed(() => current.value === undefined
  ? undefined
  : current.value % columnCount.value)
const activeRow = computed(() => current.value === undefined
  ? undefined
  : Math.floor(current.value / columnCount.value))
function swatchOf() {
  return {
    '--mz-series': current.value === undefined
      ? 'transparent'
      : colorOf(current.value),
  }
}

// ── Legend ────────────────────────────────────────────────────────────────────────────────

/** Tiles from low to high: the steps, or five. With a center, those below it first. */
const legendTiles = computed(() => {
  const count = props.steps ?? 5
  const up = Array.from({ length: count }, (_, step) => ({ heat: (step + 1) / count, below: false }))
  if (props.center === undefined) {
    return [
      { heat: 0, below: false },
      ...up.slice(0, -1).map(tile => ({ ...tile, heat: Math.round(tile.heat * count / (count - 1) * 10_000) / 10_000 })),
      ...up.slice(-1),
    ].slice(0, count)
  }
  return [
    ...[...up].reverse().map(tile => ({ ...tile, below: true })),
    { heat: 0, below: false },
    ...up,
  ]
})

/** A few columns would be giant squares: a tile is at most this wide, and the chart as wide as its tiles. */
const MAX_TILE = '4rem'
const layout = computed(() => ({
  gridTemplateColumns: `${props.yAxis ? 'auto ' : ''}repeat(${columnCount.value}, minmax(0, ${props.cellHeight === undefined
    ? MAX_TILE
    : '1fr'}))`,
  gridTemplateRows: `repeat(${rowCount.value}, ${props.cellHeight === undefined
    ? 'auto'
    : toLength(props.cellHeight)}) auto`,
}))
const plotPlace = computed(() => ({
  gridColumn: `${props.yAxis ? 2 : 1} / span ${columnCount.value}`,
  gridRow: `1 / span ${rowCount.value}`,
}))
</script>

<template>
  <figure
    :class="ui.root({ class: [TONE_CLASS[props.color], '[--mz-heat-bg:var(--mz-card-bg,var(--mz-color-background))]', props.cellHeight === undefined && 'w-fit max-w-full', props.class] })"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
  >
    <!-- Time goes from left to right in every language, and hours and days are what a heatmap has most. -->
    <div :class="ui.heatBody({ class: part('body') })" :style="layout" dir="ltr">
      <template v-if="props.yAxis && !isEmpty">
        <span
          v-for="(_, row) in grid.rows"
          :key="row"
          aria-hidden="true"
          :class="ui.heatTick({ class: ['col-start-1 self-center pe-1.5 text-end', part('yAxis')] })"
          :style="{ gridRow: row + 1 }"
          :data-active="activeRow === row ? '' : undefined"
          :data-text="yText(row)"
        >{{ yText(row) }}</span>
      </template>

      <div
        ref="plot"
        :class="ui.heatPlot({ class: [look.plot(), part('plot')] })"
        :style="plotPlace"
        :aria-label="props.label"
        v-bind="attributes"
        v-on="listeners"
      >
        <span
          v-for="tile in tiles"
          :key="tile.index"
          aria-hidden="true"
          :class="ui.tile({ class: [
            props.cellHeight === undefined && 'aspect-square',
            tile.below && TONE_CLASS[props.colorBelow],
            !animationDisabled && 'transition-[background-color] motion-300',
          ] })"
          :style="tile.heat === undefined ? undefined : { '--mz-heat': tile.heat }"
          :data-heat="tile.heat === undefined ? undefined : ''"
          :data-strong="tile.heat !== undefined && tile.heat >= STRONG ? '' : undefined"
          :data-active="current === tile.index ? '' : undefined"
        ><template v-if="props.showValues && !isEmpty && grid.cells[tile.index]!.value !== null">{{ writeShort(grid.cells[tile.index]!.value!) }}</template></span>
      </div>

      <template v-if="props.xAxis && !isEmpty">
        <span
          v-for="(_, column) in grid.columns"
          :key="column"
          aria-hidden="true"
          :class="ui.heatTick({ class: ['justify-self-center pt-1', part('xAxis')] })"
          :style="{ gridRow: rowCount + 1, gridColumn: (props.yAxis ? 2 : 1) + column }"
          :data-active="activeColumn === column ? '' : undefined"
          :data-text="column % every(grid.columns.length) === 0 ? xText(column) : ''"
        >{{ column % every(grid.columns.length) === 0 ? xText(column) : '' }}</span>
      </template>

      <div v-if="isEmpty && !props.loading" :class="ui.empty()" :style="plotPlace">
        <slot name="empty">
          <span :class="ui.emptyLabel()">{{ props.emptyText }}</span>
        </slot>
      </div>
    </div>

    <div v-if="props.legend && !isEmpty" aria-hidden="true" :class="ui.heatLegend({ class: part('legend') })">
      <span :class="ui.legendLow()">{{ writeShort(low) }}</span>
      <span
        v-for="(tile, index) in legendTiles"
        :key="index"
        :class="look.tile({ class: ['size-2.5 rounded-[2px] shape-sharp:rounded-none', tile.below && TONE_CLASS[props.colorBelow], part('legendTile')] })"
        :style="{ '--mz-heat': tile.heat }"
        data-heat
      />
      <span :class="ui.legendHigh()">{{ writeShort(high) }}</span>
    </div>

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
