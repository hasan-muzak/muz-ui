<script setup lang="ts">
import type { CalendarDate } from '@internationalized/date'
import type { ChartTooltipScope } from '../chart/chart'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { GanttChartProps, GanttChartSelection, GanttChartSlots, GanttTask } from './gantt-chart'
import { computed, inject, useId, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import ChartTooltip from '../../internal/ChartTooltip.vue'
import { useChartPointer } from '../../internal/useChartPointer'
import { chartColor } from '../../utils/chart'
import { withParts } from '../../utils/chart-parts'
import { countText, firstDayFor, formatDate, formatDateRange, plainSpaces, readDate } from '../../utils/date'
import { ganttAt, ganttDays, ganttRange, ganttTicks } from '../../utils/gantt'
import { forwardUi } from '../../utils/ui'
import { CARD } from '../card/context'
import { chartMaterial } from '../chart/chart.material'
import { chartNormal } from '../chart/chart.normal'
import MSkeleton from '../skeleton/Skeleton.vue'
import { ganttChartMaterial } from './gantt-chart.material'
import { ganttChartNormal } from './gantt-chart.normal'

const _props = withDefaults(defineProps<GanttChartProps>(), {
  color: 1,
  labelWidth: '12rem',
  showProgress: true,
  showLinks: true,
  tooltip: true,
  progressLabel: 'Done',
  placeholderRows: 5,
  emptyText: 'No tasks yet',
  emptyDescription: 'Once there is a plan, each task will be a bar on its dates, with what waits for what.',
  // Would otherwise be `false` when absent.
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A task was clicked, or chosen with Enter. */
  select: [selection: GanttChartSelection]
}>()
defineSlots<{
  /** Replaces the name of a task. */
  label?: (props: { task: GanttTask, index: number }) => unknown
  /** Replaces the name of a group. */
  group?: (props: { group: string, tasks: GanttTask[] }) => unknown
  /** Replaces what is in the tooltip. Receives `index`, `row` (the task), `title`, `items` and `total` (what is done). */
  tooltip?: (props: ChartTooltipScope) => unknown
  /** Replaces `emptyText` and `emptyDescription`. */
  empty?: () => unknown
}>()
/** The key of the task that is pointed at. The others step back. */
const active = defineModel<string | number | null>('active', { default: null })

const props = useDefaults(_props, 'MGanttChart')
const { locale } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const card = inject(CARD, undefined)
const recipe = useThemeRecipe({ material: ganttChartMaterial, normal: ganttChartNormal })
const look = computed(() => recipe.value({
  size: props.size ?? card?.size.value ?? 'md',
  loading: !!props.loading,
}))
/** The tooltip is the one of the other charts, with its parts. */
const chartRecipe = useThemeRecipe({ material: chartMaterial, normal: chartNormal })
const chartUi = computed(() => withParts(chartRecipe.value({ type: 'bar', animated: !animationDisabled.value }), props.ui))

type Part = keyof GanttChartSlots & keyof ReturnType<typeof ganttChartMaterial>
function cls(name: Part, extra?: string | false): string {
  return look.value[name]({
    class: [extra, props.ui?.[name]],
  })
}

const firstDay = computed(() => props.firstDay ?? firstDayFor(locale.value))
const range = computed(() => ganttRange(props.tasks ?? [], {
  from: props.from,
  to: props.to,
  scale: props.scale,
  firstDay: firstDay.value,
}))
const percent = (fraction: number): string => `${Math.min(100, Math.max(0, fraction * 100))}%`

/* ── Rows ── */

interface TaskRow {
  kind: 'task'
  task: GanttTask
  /** Among the tasks shown: what the keys walk along. */
  index: number
  key: string | number
  start: CalendarDate
  end: CalendarDate
  css: string
  left: number
  right: number
  progress?: number
}
interface GroupRow {
  kind: 'group'
  name: string
  tasks: GanttTask[]
  left: number
  right: number
}

const rows = computed<(TaskRow | GroupRow)[]>(() => {
  const span = range.value
  if (!span)
    return []
  // Groups in the order of their first task; tasks without one stand where they are.
  const sections: { name?: string, tasks: { task: GanttTask, start: CalendarDate, end: CalendarDate }[] }[] = []
  const byName = new Map<string, (typeof sections)[number]>()
  for (const task of props.tasks ?? []) {
    const days = ganttDays(task)
    if (!days)
      continue
    if (task.group === undefined) {
      sections.push({
        tasks: [
          { task, ...days },
        ],
      })
      continue
    }
    let section = byName.get(task.group)
    if (!section) {
      section = { name: task.group, tasks: [] }
      byName.set(task.group, section)
      sections.push(section)
    }
    section.tasks.push({ task, ...days })
  }
  const out: (TaskRow | GroupRow)[] = []
  let index = 0
  for (const section of sections) {
    if (section.name !== undefined) {
      const first = section.tasks.reduce((least, entry) => entry.start.compare(least) < 0
        ? entry.start
        : least, section.tasks[0]!.start)
      const last = section.tasks.reduce((most, entry) => entry.end.compare(most) > 0
        ? entry.end
        : most, section.tasks[0]!.end)
      out.push({
        kind: 'group',
        name: section.name,
        tasks: section.tasks.map(entry => entry.task),
        left: ganttAt(span, first),
        right: ganttAt(span, last.add({ days: 1 })),
      })
    }
    for (const { task, start, end } of section.tasks) {
      out.push({
        kind: 'task',
        task,
        index: index++,
        key: task.key ?? task.label,
        start,
        end,
        css: chartColor(task.color ?? props.color, 0, false),
        left: ganttAt(span, start),
        right: ganttAt(span, end.add({ days: 1 })),
        progress: typeof task.progress === 'number'
          ? Math.min(1, Math.max(0, task.progress))
          : undefined,
      })
    }
  }
  return out
})
const tasks = computed(() => rows.value.filter((row): row is TaskRow => row.kind === 'task'))
const isEmpty = computed(() => !tasks.value.length)

/* ── Scale ── */

/** How wide a step of the scale is at least, so the days do not crowd. */
const STEP = { day: 2, week: 3.5, month: 4 }
const scale = computed(() => {
  const span = range.value
  if (!span)
    return { ticks: [], periods: [] }
  const { ticks, periods } = ganttTicks(span, firstDay.value)
  const tickFormat: Intl.DateTimeFormatOptions = span.scale === 'month'
    ? { month: 'short' }
    : { day: 'numeric' }
  const periodFormat: Intl.DateTimeFormatOptions = span.scale === 'month'
    ? { year: 'numeric' }
    : { month: 'short', year: 'numeric' }
  return {
    ticks: ticks.map(tick => ({
      ...tick,
      text: formatDate(tick.date, locale.value, tickFormat),
    })),
    periods: periods.map(period => ({
      ...period,
      text: formatDate(period.date, locale.value, periodFormat),
    })),
  }
})
const plotStyle = computed(() => ({
  gridTemplateColumns: `${props.labelWidth} minmax(${scale.value.ticks.length * STEP[range.value?.scale ?? 'day']}rem, 1fr)`,
  gridTemplateRows: `auto repeat(${rows.value.length}, var(--mz-row))`,
}))
const todayAt = computed(() => {
  const span = range.value
  const day = readDate(props.today)
  if (!span || !day)
    return undefined
  const at = ganttAt(span, day)
  return at >= 0 && at < 1
    ? at
    : undefined
})

/* ── Arrows ── */

/** Rows are one unit high and the width is 100 units, as the percentages. */
const TURN = 0.6
const arrows = computed(() => {
  if (!props.showLinks)
    return []
  const rowOf = new Map<string | number, { row: TaskRow, line: number }>()
  rows.value.forEach((row, line) => {
    if (row.kind === 'task')
      rowOf.set(row.key, { row, line })
  })
  const out: { key: string, path: string, x: number, y: number }[] = []
  for (const [line, row] of rows.value.entries()) {
    if (row.kind !== 'task')
      continue
    for (const key of row.task.dependsOn ?? []) {
      const before = rowOf.get(key)
      if (!before)
        continue
      const x1 = (before.row.task.milestone ? before.row.left : before.row.right) * 100
      const x2 = row.left * 100
      const y1 = before.line + 0.5
      const y2 = line + 0.5
      const path = x2 - TURN >= x1 + TURN
        ? `M${x1} ${y1}H${x1 + TURN}V${y2}H${x2}`
        : `M${x1} ${y1}H${x1 + TURN}V${(y1 + y2) / 2}H${x2 - TURN}V${y2}H${x2}`
      out.push({
        key: `${before.row.key}→${row.key}`,
        path,
        x: x2,
        y: y2 / rows.value.length,
      })
    }
  }
  return out
})

/* ── Pointing at it ── */

function rangeText(row: TaskRow): string {
  return row.task.milestone || row.start.compare(row.end) === 0
    ? formatDate(row.start.toString(), locale.value)
    : formatDateRange([
        row.start.toString(),
        row.end.toString(),
      ], locale.value)
}
function writeShare(share: number): string {
  return plainSpaces(new Intl.NumberFormat(locale.value, { style: 'percent' }).format(share))
}
const daysOf = (row: TaskRow): number => row.end.compare(row.start) + 1

const plot = useTemplateRef<HTMLElement>('plot')
const index = computed({
  get: () => {
    const at = tasks.value.findIndex(row => row.key === active.value)
    return at < 0
      ? null
      : at
  },
  set: (at) => {
    active.value = at === null
      ? null
      : tasks.value[at]?.key ?? null
  },
})
function scopeOf(at: number): ChartTooltipScope {
  const row = tasks.value[at]!
  return {
    index: at,
    row: row.task as unknown as ChartTooltipScope['row'],
    title: row.task.label,
    items: [
      {
        key: String(row.key),
        name: rangeText(row),
        color: row.css,
        value: daysOf(row),
        text: row.task.milestone
          ? ''
          : countText(daysOf(row), 'day', locale.value),
      },
    ],
    total: row.progress === undefined
      ? undefined
      : writeShare(row.progress),
  }
}
const { isHere, pointer, current, attributes, listeners } = useChartPointer({
  plot,
  active: index,
  count: () => tasks.value.length,
  enabled: () => !isEmpty.value,
  isVertical: () => true,
  indexAt(event) {
    const row = (event.target as Element | null)?.closest?.('[data-task]')
    return row && plot.value?.contains(row)
      ? Number(row.getAttribute('data-task'))
      : undefined
  },
  placeOf(at, event) {
    if (event?.pointerType === 'mouse')
      return { x: event.clientX, y: event.clientY }
    const box = plot.value!.querySelector(`[data-mark="${at}"]`)!.getBoundingClientRect()
    return { x: box.right, y: box.top + box.height / 2 }
  },
  spoken: (at) => {
    const row = tasks.value[at]!
    const said = [`${row.task.label}: ${rangeText(row)}`]
    if (!row.task.milestone)
      said.push(countText(daysOf(row), 'day', locale.value))
    if (row.progress !== undefined)
      said.push(`${props.progressLabel} ${writeShare(row.progress)}`)
    return said.join(', ')
  },
  choose: (at) => {
    emit('select', { task: tasks.value[at]!.task, index: at })
  },
})
const scope = computed(() => current.value === undefined
  ? undefined
  : scopeOf(current.value))
function stateOf(at: number): Record<string, string | undefined> {
  return {
    'data-active': current.value === at
      ? ''
      : undefined,
    'data-dim': current.value !== undefined && current.value !== at
      ? ''
      : undefined,
  }
}
const swatchOf = (key: string): Record<string, string> => ({ '--mz-series': tasks.value.find(row => String(row.key) === key)?.css ?? '' })

/**
 * Made-up rows while it loads, as a plan has them: names of different lengths, bars one
 * after the other and some side by side, and a milestone at the end.
 */
const GHOSTS: { name: number, from: number, to?: number }[] = [
  { name: 0.7, from: 0, to: 0.3 },
  { name: 0.5, from: 0.2, to: 0.48 },
  { name: 0.62, from: 0.42, to: 0.66 },
  { name: 0.45, from: 0.5, to: 0.84 },
  { name: 0.56, from: 0.9 },
]
const ghosts = computed(() => Array.from({
  length: Math.max(1, props.placeholderRows),
}, (_, at) => {
  const { name, from, to } = GHOSTS[at % GHOSTS.length]!
  return {
    name: {
      width: percent(name),
    },
    bar: to === undefined
      ? undefined
      : {
          left: percent(from),
          width: percent(to - from),
        },
    milestone: to === undefined
      ? {
          left: percent(from),
        }
      : undefined,
  }
}))
/** Where the made-up dates and the lines below them are. */
const GHOST_TICKS = [0, 1, 2, 3, 4, 5].map(at => percent(at / 6))
const skeletonUi = computed(() => ({
  ...forwardUi<SkeletonSlots>(props.ui, 'skeleton'),
  root: undefined,
}))

// Ids of this chart's own gradients, so that two charts on a page do not share them.
const id = useId()
const gradient = { accent: `${id}-accent`, bar: `${id}-bar` }
/**
 * The drawing without tasks, in a box 320 by 200: a small gantt chart, with a scale of
 * dates, names, bars one after the other with arrows between them, and today.
 */
const ART = (() => {
  const TOP = 36
  const ROW = 38
  const HEIGHT = 16
  const spans = [
    [108, 170],
    [150, 226],
    [200, 262],
    [240, 300],
  ]
  const bars = spans.map(([x0, x1], at) => {
    const middle = TOP + 8 + at * ROW + ROW / 2
    return {
      x: x0!,
      y: middle - HEIGHT / 2,
      w: x1! - x0!,
      h: HEIGHT,
      middle,
      isAccent: at === 0,
      name: { x: 16, y: middle - 2.5, w: [56, 40, 48, 34][at]! },
    }
  })
  // Down from each bar and round the corner into the next, as the chart draws what waits for what.
  const links = bars.slice(1).map((bar, at) => {
    const from = bars[at]!
    const x = from.x + 14
    const end = bar.x - 1
    return {
      line: `M${x} ${from.y + from.h}V${bar.middle - 5}Q${x} ${bar.middle} ${x + 5} ${bar.middle}H${end - 5}`,
      head: `M${end - 6} ${bar.middle - 3.5}L${end} ${bar.middle}L${end - 6} ${bar.middle + 3.5}Z`,
    }
  })
  return {
    top: TOP,
    ticks: [112, 154, 196, 238, 280],
    lines: [146, 188, 230, 272],
    today: 186,
    bars,
    links,
  }
})()
</script>

<template>
  <figure
    :class="look.root({ class: [props.ui?.root, props.class] })"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
    :data-empty="isEmpty && !props.loading ? '' : undefined"
  >
    <!-- While it loads: a made-up scale and rows, laid out as the chart will be. -->
    <div
      v-if="isEmpty && props.loading"
      aria-hidden="true"
      :class="cls('loading')"
      :style="{
        gridTemplateColumns: `${props.labelWidth} minmax(0, 1fr)`,
        gridTemplateRows: `auto repeat(${ghosts.length}, var(--mz-row))`,
      }"
    >
      <div :class="cls('loadingCorner')" />
      <div :class="cls('loadingScale')">
        <MSkeleton v-for="left in GHOST_TICKS" :key="left" shape="box" :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="[cls('skeleton'), cls('loadingTick')]" :style="{ left }" />
      </div>
      <div :class="cls('loadingGrid')" :style="{ gridRow: `2 / span ${ghosts.length}` }">
        <span v-for="left in GHOST_TICKS.slice(1)" :key="left" :class="cls('loadingGridLine')" :style="{ left }" />
      </div>
      <div v-for="(ghost, at) in ghosts" :key="at" :class="cls('loadingRow')" :style="{ gridRow: at + 2 }">
        <div :class="cls('loadingName')">
          <MSkeleton shape="box" :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="[cls('skeleton'), cls('loadingLine')]" :style="ghost.name" />
        </div>
        <div :class="cls('loadingTrack')">
          <MSkeleton v-if="ghost.bar" shape="box" :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="[cls('skeleton'), cls('loadingBar')]" :style="ghost.bar" />
          <MSkeleton v-else shape="box" :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="[cls('skeleton'), cls('loadingMilestone')]" :style="ghost.milestone" />
        </div>
      </div>
    </div>

    <!-- Without tasks: a drawing of a plan, and what will be here. -->
    <div v-else-if="isEmpty" :class="cls('empty')">
      <div aria-hidden="true" :class="cls('emptyArt')">
        <svg viewBox="0 0 320 200" :class="cls('emptyDrawing')">
          <defs>
            <linearGradient :id="gradient.accent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" style="stop-color: var(--mz-color-primary); stop-opacity: 0.7" />
              <stop offset="1" style="stop-color: var(--mz-color-primary); stop-opacity: 0.4" />
            </linearGradient>
            <linearGradient :id="gradient.bar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style="stop-color: var(--mz-color-on-surface); stop-opacity: 0.32" />
              <stop offset="1" style="stop-color: var(--mz-color-on-surface); stop-opacity: 0.16" />
            </linearGradient>
          </defs>
          <rect x="0.5" y="0.5" width="319" height="199" rx="14" :class="cls('emptyPanel')" />
          <rect v-for="x in ART.ticks" :key="`t${x}`" :x="x" y="15.5" width="24" height="5" rx="2.5" :class="cls('emptyLine')" />
          <path :d="`M0.5 ${ART.top}H319.5`" :class="cls('emptyRule')" />
          <path v-for="x in ART.lines" :key="`g${x}`" :d="`M${x} ${ART.top}V199.5`" :class="cls('emptyGridLine')" />
          <path :d="`M${ART.today} ${ART.top}V199.5`" :class="cls('emptyToday')" />
          <g v-for="(link, at) in ART.links" :key="`l${at}`">
            <path :d="link.line" :class="cls('emptyLink')" />
            <path :d="link.head" :class="cls('emptyArrow')" />
          </g>
          <g v-for="(bar, at) in ART.bars" :key="at">
            <rect :x="bar.name.x" :y="bar.name.y" :width="bar.name.w" height="5" rx="2.5" :class="cls('emptyLine')" />
            <rect :x="bar.x" :y="bar.y" :width="bar.w" :height="bar.h" rx="4" :fill="`url(#${bar.isAccent ? gradient.accent : gradient.bar})`" :class="cls(bar.isAccent ? 'emptyAccent' : 'emptyBar')" />
          </g>
        </svg>
      </div>
      <div :class="cls('emptyLabel')">
        <slot name="empty">
          <span :class="cls('emptyText')">{{ props.emptyText }}</span>
          <span v-if="props.emptyDescription" :class="cls('emptyDescription')">{{ props.emptyDescription }}</span>
        </slot>
      </div>
    </div>

    <div v-else :class="cls('scroll')">
      <div
        ref="plot"
        :class="cls('plot')"
        :style="plotStyle"
        :aria-label="props.label"
        v-bind="attributes"
        v-on="listeners"
      >
        <div :class="cls('corner')" :style="{ gridRow: 1, gridColumn: 1 }" />
        <div aria-hidden="true" :class="cls('scale')" :style="{ gridRow: 1, gridColumn: 2 }">
          <div :class="cls('periods')">
            <span v-for="period in scale.periods" :key="period.date" :class="cls('period')" :style="{ insetInlineStart: percent(period.at), width: percent(period.width) }">{{ period.text }}</span>
          </div>
          <div :class="cls('ticks')">
            <span v-for="tick in scale.ticks" :key="tick.date" :class="cls('tick')" :style="{ insetInlineStart: percent(tick.at), width: percent(tick.width) }">{{ tick.text }}</span>
          </div>
        </div>

        <template v-for="(row, line) in rows" :key="row.kind === 'task' ? `t${row.key}` : `g${row.name}`">
          <template v-if="row.kind === 'group'">
            <div :class="cls('groupLabel')" :style="{ gridRow: line + 2, gridColumn: 1 }">
              <slot name="group" :group="row.name" :tasks="row.tasks">
                {{ row.name }}
              </slot>
            </div>
            <div aria-hidden="true" :class="cls('groupRow')" :style="{ gridRow: line + 2, gridColumn: 2 }">
              <span :class="cls('groupBar')" :style="{ insetInlineStart: percent(row.left), width: percent(row.right - row.left) }" />
            </div>
          </template>
          <template v-else>
            <div :data-task="row.index" v-bind="stateOf(row.index)" :class="cls('label')" :style="{ gridRow: line + 2, gridColumn: 1 }">
              <slot name="label" :task="row.task" :index="row.index">
                {{ row.task.label }}
              </slot>
            </div>
            <div :data-task="row.index" aria-hidden="true" :class="cls('row')" :style="{ 'gridRow': line + 2, 'gridColumn': 2, '--mz-series': row.css }">
              <span
                v-if="row.task.milestone"
                :data-mark="row.index"
                v-bind="stateOf(row.index)"
                :class="cls('milestone')"
                :style="{ insetInlineStart: percent(row.left) }"
              />
              <span
                v-else
                :data-mark="row.index"
                v-bind="stateOf(row.index)"
                :class="cls('bar')"
                :style="{ insetInlineStart: percent(row.left), width: percent(row.right - row.left) }"
              >
                <span v-if="props.showProgress && row.progress" :class="cls('progress')" :style="{ width: percent(row.progress) }" />
              </span>
            </div>
          </template>
        </template>

        <div aria-hidden="true" :class="cls('canvas')" :style="{ gridRow: `2 / span ${rows.length}` }">
          <span v-for="tick in scale.ticks.slice(1)" :key="tick.date" :class="cls('line')" :style="{ insetInlineStart: percent(tick.at) }" />
          <span v-if="todayAt !== undefined" data-today :class="cls('today')" :style="{ insetInlineStart: percent(todayAt) }" />
          <template v-if="arrows.length">
            <svg :viewBox="`0 0 100 ${rows.length}`" preserveAspectRatio="none" :class="cls('links', 'rtl:-scale-x-100')">
              <path v-for="arrow in arrows" :key="arrow.key" :d="arrow.path" :class="cls('link')" />
            </svg>
            <span v-for="arrow in arrows" :key="arrow.key" :class="cls('arrow')" :style="{ insetInlineStart: `${arrow.x}%`, top: percent(arrow.y) }" />
          </template>
        </div>
      </div>
    </div>

    <ChartTooltip
      v-if="isHere && scope && props.tooltip"
      :x="pointer.x"
      :y="pointer.y"
      :still="animationDisabled"
      :ui="chartUi"
      :scope="scope"
      :swatch-of="swatchOf"
      :total-label="props.progressLabel"
    >
      <slot v-if="$slots.tooltip" name="tooltip" v-bind="scope" />
    </ChartTooltip>
  </figure>
</template>
