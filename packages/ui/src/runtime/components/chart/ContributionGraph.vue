<script setup lang="ts">
import type { ContributionDay } from '../../utils/contribution'
import type { ChartTooltipScope, ContributionGraphProps } from './chart'
import { useResizeObserver } from '@vueuse/core'
import { computed, nextTick, onMounted, ref, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import ChartTooltip from '../../internal/ChartTooltip.vue'
import { useChartPointer } from '../../internal/useChartPointer'
import { chartColor } from '../../utils/chart'
import { withParts } from '../../utils/chart-parts'
import { contributionGrid, weekdayDates } from '../../utils/contribution'
import { firstDayFor, formatDate } from '../../utils/date'
import { toLength } from '../../utils/length'
import { TONE_CLASS } from '../../utils/tone'
import { chartMaterial } from './chart.material'
import { chartNormal } from './chart.normal'

const _props = withDefaults(defineProps<ContributionGraphProps>(), {
  x: 'date',
  value: 'count',
  name: 'Contributions',
  levels: 4,
  color: 'success',
  cellSize: '0.75rem',
  months: true,
  weekdays: true,
  legend: true,
  lessLabel: 'Less',
  moreLabel: 'More',
  tooltip: true,
  emptyText: 'No data',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A day was clicked, or chosen with Enter. */
  select: [day: ContributionDay]
}>()
defineSlots<{
  /** Above the weeks, such as `1,204 contributions in the last year`. Receives `total` and its `text`, `from` and `to`. */
  summary?: (props: { total: number, text: string, from: string, to: string }) => unknown
  /** Replaces what is in the tooltip. Receives `index`, `row`, `title` and `items`. */
  tooltip?: (props: ChartTooltipScope) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()

const props = useDefaults(_props, 'MContributionGraph')
const { locale } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: chartMaterial, normal: chartNormal })
const look = computed(() => recipe.value({ type: 'heatmap', loading: !!props.loading }))
/** Every part with what `ui` adds to it, also in the tooltip. */
const ui = computed(() => withParts(look.value, props.ui))
/** For a part that is not the slot of its name: the body is `heatBody`, the names `heatTick`, the legend `heatLegend`. */
const part = (name: keyof NonNullable<ContributionGraphProps['ui']>): string | undefined => props.ui?.[name]
const plot = useTemplateRef<HTMLElement>('plot')

// ── Days ──────────────────────────────────────────────────────────────────────────────────

const firstDay = computed(() => props.firstDay ?? firstDayFor(locale.value))
const grid = computed(() => contributionGrid(props.data ?? [], {
  x: props.x,
  value: props.value,
  from: props.from,
  to: props.to,
  firstDay: firstDay.value,
  levels: Math.max(1, Math.round(props.levels)),
  thresholds: props.thresholds,
}))
const isEmpty = computed(() => !grid.value)
/** Without days, a year of made-up weeks stands in. */
const weekCount = computed(() => grid.value?.weeks ?? 53)
const levelCount = computed(() => grid.value?.bounds.length ?? Math.max(1, Math.round(props.levels)))
const cells = computed(() => grid.value?.cells ?? Array.from({ length: weekCount.value * 7 }, (_, index) => ({
  week: index % weekCount.value,
  weekday: Math.floor(index / weekCount.value),
  day: undefined,
})))
const heatOf = (level: number): number => Math.round(level / levelCount.value * 10_000) / 10_000

// ── Words ─────────────────────────────────────────────────────────────────────────────────

const write = computed(() => {
  const format = props.format
  if (typeof format === 'function')
    return (value: number) => format(value, 'tooltip')
  const intl = new Intl.NumberFormat(locale.value, format ?? { maximumFractionDigits: 2 })
  return (value: number) => intl.format(value)
})
const monthNames = computed(() => (grid.value?.months ?? []).map((month, index, all) => ({
  ...month,
  text: formatDate(month.date, locale.value, { month: 'short' }),
  // As wide as the weeks until the next one, so a name does not run into it. The last may run past the end.
  span: (all[index + 1]?.week ?? weekCount.value) - month.week,
})))
const weekdayNames = computed(() => weekdayDates(firstDay.value).map(date => formatDate(date, locale.value, { weekday: 'short' })))
function dayText(date: string): string {
  return formatDate(date, locale.value, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
const summary = computed(() => grid.value && {
  total: grid.value.total,
  text: write.value(grid.value.total),
  from: grid.value.from,
  to: grid.value.to,
})

// ── Pointing ──────────────────────────────────────────────────────────────────────────────

/** The colour of a tile as CSS, for the tooltip, which is not inside the chart. */
function colorOf(level: number): string {
  return `color-mix(in oklab, ${chartColor(props.color, 0, true)} ${heatOf(level) * 100}%, color-mix(in oklab, var(--mz-color-on-surface) 7%, var(--mz-color-surface)))`
}
function scopeOf(index: number): ChartTooltipScope | undefined {
  const day = cells.value[index]?.day
  if (!day)
    return undefined
  return {
    index,
    row: day.rows[0] ?? {},
    title: dayText(day.date),
    items: [
      {
        key: 'value',
        name: props.name,
        color: colorOf(day.level),
        value: day.value,
        text: write.value(day.value),
      },
    ],
  }
}

const pointed = ref<number | null>(null)
/** The keys move over the weeks as over any tiles, and a place before the first day or after the last goes to the nearest day. */
const active = computed<number | null>({
  get: () => pointed.value,
  set(index) {
    if (index === null || cells.value[index]?.day) {
      pointed.value = index
      return
    }
    const order = (at: number): number => (at % weekCount.value) * 7 + Math.floor(at / weekCount.value)
    let nearest: number | null = null
    cells.value.forEach((cell, at) => {
      if (cell.day && (nearest === null || Math.abs(order(at) - order(index)) < Math.abs(order(nearest) - order(index))))
        nearest = at
    })
    pointed.value = nearest
  },
})
const { isHere, pointer, current, attributes, listeners } = useChartPointer({
  plot,
  active,
  count: () => cells.value.length,
  enabled: () => !isEmpty.value,
  columns: () => weekCount.value,
  indexAt(event) {
    const box = plot.value!.getBoundingClientRect()
    const week = Math.floor((event.clientX - box.left) / box.width * weekCount.value)
    const weekday = Math.floor((event.clientY - box.top) / box.height * 7)
    if (week < 0 || weekday < 0 || week >= weekCount.value || weekday >= 7)
      return undefined
    const index = weekday * weekCount.value + week
    // Before the first day and after the last there is nothing to point at.
    return cells.value[index]?.day
      ? index
      : undefined
  },
  placeOf(index, event) {
    if (event?.pointerType === 'mouse')
      return { x: event.clientX, y: event.clientY }
    const box = plot.value!.getBoundingClientRect()
    return {
      x: box.left + (index % weekCount.value + 0.5) * box.width / weekCount.value,
      y: box.top + (Math.floor(index / weekCount.value) + 0.5) * box.height / 7,
    }
  },
  spoken: (index) => {
    const scope = scopeOf(index)
    return scope
      ? `${scope.title}: ${scope.items[0]!.text}`
      : ''
  },
  choose: (index) => {
    const day = cells.value[index]?.day
    if (day)
      emit('select', day)
  },
})
const scope = computed(() => current.value === undefined
  ? undefined
  : scopeOf(current.value))
const activeWeek = computed(() => current.value === undefined
  ? undefined
  : current.value % weekCount.value)
const activeWeekday = computed(() => current.value === undefined
  ? undefined
  : Math.floor(current.value / weekCount.value))
function swatchOf() {
  const day = current.value === undefined
    ? undefined
    : cells.value[current.value]?.day
  return {
    '--mz-series': day
      ? colorOf(day.level)
      : 'transparent',
  }
}

// ── Layout ────────────────────────────────────────────────────────────────────────────────

/** Smaller tiles could not be told apart: past this the weeks scroll, as on GitHub. */
const MIN_TILE = '0.5rem'
const body = useTemplateRef<HTMLElement>('body')
/** The latest weeks are what is looked for first: they stay in view until someone scrolls away from them. */
let atEnd = true
function toEnd(): void {
  if (body.value && atEnd)
    body.value.scrollLeft = body.value.scrollWidth
}
function onScroll(): void {
  const box = body.value!
  atEnd = box.scrollLeft + box.clientWidth >= box.scrollWidth - 2
}
// After mounting, so the first render is the server's; and whenever the box changes size.
onMounted(toEnd)
useResizeObserver(body, toEnd)
watch(weekCount, () => {
  atEnd = true
  void nextTick(toEnd)
})
const legendLevels = computed(() => Array.from({ length: levelCount.value + 1 }, (_, level) => heatOf(level)))
const layout = computed(() => ({
  gridTemplateColumns: `${props.weekdays ? 'max-content ' : ''}repeat(${weekCount.value}, minmax(${MIN_TILE}, ${toLength(props.cellSize)}))`,
  gridTemplateRows: `${props.months ? 'auto ' : ''}repeat(7, auto)`,
}))
const firstColumn = computed(() => props.weekdays ? 2 : 1)
const firstRow = computed(() => props.months ? 2 : 1)
const plotPlace = computed(() => ({
  gridColumn: `${firstColumn.value} / span ${weekCount.value}`,
  gridRow: `${firstRow.value} / span 7`,
}))
</script>

<template>
  <figure
    :class="ui.root({ class: [TONE_CLASS[props.color], '[--mz-heat-bg:var(--mz-card-bg,var(--mz-color-background))] w-fit max-w-full', props.class] })"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
  >
    <div v-if="$slots.summary && summary" :class="ui.heatSummary({ class: part('summary') })">
      <slot name="summary" v-bind="summary" />
    </div>

    <!-- Time goes from left to right in every language, as a calendar's weeks do not. -->
    <div ref="body" :class="ui.heatBody({ class: ['-m-1.5 overflow-x-auto overscroll-x-contain p-1.5', part('body')] })" :style="layout" dir="ltr" @scroll.passive="onScroll">
      <template v-if="props.months">
        <span
          v-for="(month, index) in monthNames"
          :key="month.date"
          aria-hidden="true"
          :class="ui.heatTick({ class: [index < monthNames.length - 1 && 'overflow-hidden', 'pb-1', part('xAxis')] })"
          :style="{ gridRow: 1, gridColumn: `${firstColumn + month.week} / span ${month.span}` }"
          :data-active="activeWeek !== undefined && activeWeek >= month.week && activeWeek < month.week + month.span ? '' : undefined"
          :data-text="month.text"
        >{{ month.text }}</span>
        <!-- Keeps the row as high as a name while there are none. -->
        <span v-if="!monthNames.length" aria-hidden="true" :class="ui.heatTick({ class: ['pb-1', part('xAxis')] })" :style="{ gridRow: 1, gridColumn: firstColumn }">&nbsp;</span>
      </template>
      <template v-if="props.weekdays">
        <span
          v-for="(weekday, row) in weekdayNames"
          :key="row"
          aria-hidden="true"
          :class="ui.heatTick({ class: ['sticky -left-1.5 z-1 col-start-1 -ms-1.5 self-stretch content-center bg-(--mz-heat-bg) ps-1.5 pe-1.5 text-end leading-none', part('yAxis')] })"
          :style="{ gridRow: firstRow + row }"
          :data-active="activeWeekday === row ? '' : undefined"
          :data-text="row % 2 === 1 ? weekday : ''"
        >{{ row % 2 === 1 ? weekday : '' }}</span>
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
          v-for="(cell, index) in cells"
          :key="index"
          aria-hidden="true"
          :class="ui.tile({ class: [
            'aspect-square rounded-[2px] shape-sharp:rounded-none',
            !cell.day && !isEmpty && 'invisible',
            !animationDisabled && 'transition-[background-color] motion-300',
          ] })"
          :style="cell.day ? { '--mz-heat': heatOf(cell.day.level) } : undefined"
          :data-heat="cell.day ? '' : undefined"
          :data-active="current === index ? '' : undefined"
        />
      </div>

      <div v-if="isEmpty && !props.loading" :class="ui.empty({ class: part('empty') })" :style="plotPlace">
        <slot name="empty">
          <span :class="ui.emptyLabel()">{{ props.emptyText }}</span>
        </slot>
      </div>
    </div>

    <div v-if="props.legend && !isEmpty" aria-hidden="true" :class="ui.heatLegend({ class: part('legend') })">
      <span :class="ui.legendLow()">{{ props.lessLabel }}</span>
      <span
        v-for="(heat, level) in legendLevels"
        :key="level"
        :class="look.tile({ class: ['size-2.5 rounded-[2px] shape-sharp:rounded-none', part('legendTile')] })"
        :style="{ '--mz-heat': heat }"
        data-heat
      />
      <span :class="ui.legendHigh()">{{ props.moreLabel }}</span>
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
