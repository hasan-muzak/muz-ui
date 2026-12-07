<script setup lang="ts">
import type { ProgressBarSlots } from '../progress-bar/progress-bar'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { CohortCell, CohortPeriod, CohortRow, CohortTableProps } from './cohort-table'
import { computed, getCurrentInstance, inject, nextTick, ref, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { cohortHeat, cohortMeans, cohortShown } from '../../utils/cohort'
import { toLength } from '../../utils/length'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import { CARD } from '../card/context'
import MProgressBar from '../progress-bar/ProgressBar.vue'
import MSkeleton from '../skeleton/Skeleton.vue'
import { cohortTableMaterial } from './cohort-table.material'
import { cohortTableNormal } from './cohort-table.normal'

const _props = withDefaults(defineProps<CohortTableProps>(), {
  relative: false,
  scale: 'table',
  color: 'primary',
  summary: true,
  summaryLabel: 'Mean',
  cohortLabel: 'Cohort',
  sizeLabel: 'Size',
  lowLabel: 'Low',
  highLabel: 'High',
  labelWidth: 128,
  placeholderRows: 6,
  emptyText: 'No data',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A value was clicked, or chosen with Enter. With a listener the values look pressable. */
  select: [cell: CohortCell, event: MouseEvent | KeyboardEvent]
}>()
defineSlots<{
  /** Replaces what is in a tile, such as the share with the count below it. */
  cell?: (props: CohortCell) => unknown
  /** Replaces the name of a cohort. */
  label?: (props: { row: CohortRow, index: number }) => unknown
  /** Replaces the name of a period. */
  header?: (props: { period: CohortPeriod, index: number }) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()

const props = useDefaults(_props, 'MCohortTable')
const { motionAttr } = useMotionSetting(props)
const { locale } = useMuzContext()
const card = inject(CARD, undefined)
const recipe = useThemeRecipe({ material: cohortTableMaterial, normal: cohortTableNormal })
const ui = computed(() => recipe.value({ size: props.size ?? card?.size.value ?? 'md' }))
const part = (name: keyof NonNullable<CohortTableProps['ui']>): string | undefined => props.ui?.[name]
// The parts of the bar and the skeletons inside. Their roots are this one's `progress` and `skeleton`, given as their class.
const progressUi = computed(() => ({
  ...forwardUi<ProgressBarSlots>(props.ui, 'progress'),
  root: undefined,
}))
const skeletonUi = computed(() => ({
  ...forwardUi<SkeletonSlots>(props.ui, 'skeleton'),
  root: undefined,
}))
const instance = getCurrentInstance()
const isPressable = computed(() => !!instance?.vnode.props?.onSelect)

// ── Values ────────────────────────────────────────────────────────────────────────────────

const rows = computed(() => props.rows ?? [])
const periods = computed<CohortPeriod[]>(() => {
  if (props.periods) {
    return props.periods.map(period => typeof period === 'string'
      ? { label: period }
      : period)
  }
  const longest = Math.max(0, ...rows.value.map(row => row.values.length))
  return Array.from({ length: longest }, (_, index) => ({
    label: String(index),
  }))
})
const shown = computed(() => rows.value.map(row => cohortShown(row, props.relative).slice(0, periods.value.length)))
const heat = computed(() => cohortHeat(shown.value, props.scale, periods.value.length))
const hasSize = computed(() => rows.value.some(row => typeof row.size === 'number'))
const means = computed(() => props.summary && rows.value.length
  ? cohortMeans(shown.value, rows.value.map(row => row.size), periods.value.length)
  : undefined)
const totalSize = computed(() => rows.value.reduce((sum, row) => sum + (row.size ?? 0), 0))

const write = computed(() => {
  const format = props.format
  if (typeof format === 'function')
    return format
  const intl = new Intl.NumberFormat(locale.value, format ?? (props.relative
    ? { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 }
    : { maximumFractionDigits: 1 }))
  return (value: number) => intl.format(value)
})
const writeSize = computed(() => {
  const intl = new Intl.NumberFormat(locale.value)
  return (value: number | undefined) => value === undefined
    ? ''
    : intl.format(value)
})

/** What a tile shows and the slot receives. */
function cellOf(rowIndex: number, periodIndex: number): CohortCell | undefined {
  const value = shown.value[rowIndex]?.[periodIndex]
  if (value === null || value === undefined)
    return undefined
  return {
    row: rows.value[rowIndex]!,
    rowIndex,
    period: periods.value[periodIndex]!,
    periodIndex,
    value: rows.value[rowIndex]!.values[periodIndex]!,
    shown: value,
    text: write.value(value),
    heat: heat.value[rowIndex]![periodIndex]!,
  }
}
const grid = computed(() => rows.value.map((row, rowIndex) => ({
  row,
  key: row.key ?? row.label,
  // Only as many as the cohort is old: a young one ends early.
  cells: Array.from({
    length: Math.min(row.values.length, periods.value.length),
  }, (_, periodIndex) => ({
    periodIndex,
    cell: cellOf(rowIndex, periodIndex),
  })),
})))

/** Light text on the tiles that are dark enough for it. */
const STRONG = 0.6

// ── Pointing and keys ─────────────────────────────────────────────────────────────────────

interface Place { row: number, column: number }
const hovered = ref<Place | null>(null)
const focused = ref<Place | null>(null)
/** What the header, the name and the column show: the tile that is pointed at, or has focus. */
const active = computed(() => hovered.value ?? focused.value)
/** The tile that is the stop of Tab. */
const current = ref<Place>({ row: 0, column: 0 })
const root = useTemplateRef<HTMLElement>('root')

function placeOf(target: EventTarget | null): Place | null {
  const cell = (target as Element | null)?.closest?.('[data-mz-cohort-cell]') as HTMLElement | null
  return cell
    ? {
        row: Number(cell.dataset.row),
        column: Number(cell.dataset.column),
      }
    : null
}
function onPointerOver(event: PointerEvent): void {
  const place = placeOf(event.target)
  if (place?.row !== hovered.value?.row || place?.column !== hovered.value?.column)
    hovered.value = place
}
function onFocusIn(event: FocusEvent): void {
  const place = placeOf(event.target)
  focused.value = place
  if (place)
    current.value = place
}

function choose(place: Place, event: MouseEvent | KeyboardEvent): void {
  const cell = cellOf(place.row, place.column)
  if (cell)
    emit('select', cell, event)
}
function onClick(event: MouseEvent): void {
  const place = placeOf(event.target)
  if (place && isPressable.value)
    choose(place, event)
}

const isRtl = (): boolean => !!root.value && getComputedStyle(root.value).direction === 'rtl'
function onKeydown(event: KeyboardEvent): void {
  const from = placeOf(event.target)
  if (!from)
    return
  const last = grid.value.length - 1
  const lengthOf = (row: number) => grid.value[row]!.cells.length
  const forward = isRtl()
    ? 'ArrowLeft'
    : 'ArrowRight'
  if (event.key === 'Enter' || event.key === ' ') {
    if (isPressable.value) {
      event.preventDefault()
      choose(from, event)
    }
    return
  }
  const { row: at, column: on } = from
  /** Where each key goes from here. */
  const moves: Record<string, Place> = {
    ArrowUp: {
      row: Math.max(0, at - 1),
      column: on,
    },
    ArrowDown: {
      row: Math.min(last, at + 1),
      column: on,
    },
    PageUp: {
      row: Math.max(0, at - 10),
      column: on,
    },
    PageDown: {
      row: Math.min(last, at + 10),
      column: on,
    },
    Home: { row: at, column: 0 },
    End: { row: at, column: lengthOf(at) - 1 },
    ArrowLeft: { row: at, column: on + (forward === 'ArrowLeft'
      ? 1
      : -1) },
    ArrowRight: { row: at, column: on + (forward === 'ArrowRight'
      ? 1
      : -1) },
  }
  const move = moves[event.key]
  if (!move)
    return
  const row = move.row
  let column = move.column
  event.preventDefault()
  // A younger cohort has fewer periods: stay in the last one it has.
  column = Math.max(0, Math.min(column, lengthOf(row) - 1))
  current.value = { row, column }
  void nextTick(() => {
    root.value?.querySelector<HTMLElement>(`[data-mz-cohort-cell][data-row="${row}"][data-column="${column}"]`)?.focus()
  })
}
/** The stop of Tab, also after the rows changed under it. */
const stop = computed<Place>(() => {
  const { row, column } = current.value
  const cells = grid.value[row]?.cells.length ?? 0
  return cells > column
    ? current.value
    : { row: 0, column: 0 }
})

// ── Loading and scrolling ─────────────────────────────────────────────────────────────────

const isSkeleton = computed(() => props.loading && !rows.value.length)
/** As many columns as there will be, or a few: a triangle, as cohorts make. */
const skeletonColumns = computed(() => periods.value.length || 8)
/** Something is below the names and sizes, which then have a shadow. */
const scrolled = ref(false)
function onScroll(event: Event): void {
  scrolled.value = Math.abs((event.target as HTMLElement).scrollLeft) > 0
}

const style = computed(() => ({
  '--mz-cohort-label': `calc(${toLength(props.labelWidth)} + var(--mz-cohort-inset))`,
}))
/** The last of the columns that stay at the start has the shadow. */
const labelEdge = computed(() => hasSize.value
  ? undefined
  : ui.value.edge({
      class: part('edge'),
    }))
const sizeEdge = computed(() => ui.value.edge({
  class: part('edge'),
}))
</script>

<template>
  <div
    ref="root"
    :class="ui.root({ class: [TONE_CLASS[props.color], part('root'), props.class] })"
    :style="style"
    :data-mz-motion="motionAttr"
  >
    <div v-if="props.legend" aria-hidden="true" :class="ui.legend({ class: part('legend') })">
      {{ props.lowLabel }}
      <span :class="ui.legendBar({ class: part('legendBar') })" />
      {{ props.highLabel }}
    </div>

    <!-- The bar is outside what scrolls, so it stays at the top. -->
    <div :class="ui.frame({ class: part('frame') })">
      <MProgressBar
        v-if="props.loading && !isSkeleton"
        size="xs"
        radius="none"
        :color="props.color === 'neutral' ? 'primary' : props.color"
        :class="ui.progress({ class: part('progress') })"
        :ui="progressUi"
      />
      <div
        :class="ui.scroller({ class: part('scroller') })"
        :data-scrolled="scrolled ? '' : undefined"
        :style="{ maxHeight: props.maxHeight === undefined ? undefined : toLength(props.maxHeight) }"
        @scroll.passive="onScroll"
      >
        <table
          role="grid"
          :aria-label="props.label"
          :aria-busy="props.loading ? 'true' : undefined"
          aria-readonly="true"
          :class="ui.table({ class: part('table') })"
        >
          <colgroup>
            <col>
            <col v-if="hasSize">
            <col v-for="(period, index) in periods" :key="period.key ?? period.label" :class="ui.col({ class: part('col') })" :data-active="active?.column === index ? '' : undefined">
          </colgroup>
          <thead :class="ui.head({ class: part('head') })">
            <tr>
              <th scope="col" :class="ui.label({ class: ['text-on-surface-variant', labelEdge, part('th')] })">
                {{ props.cohortLabel }}
              </th>
              <th v-if="hasSize" scope="col" :class="ui.size({ class: ['font-normal', sizeEdge, part('th')] })">
                {{ props.sizeLabel }}
              </th>
              <th
                v-for="(period, index) in periods"
                :key="period.key ?? period.label"
                scope="col"
                :class="ui.th({ class: part('th') })"
                :data-active="active?.column === index ? '' : undefined"
              >
                <slot name="header" :period="period" :index="index">
                  {{ period.label }}
                </slot>
              </th>
            </tr>
            <tr v-if="means" :class="ui.summaryRow({ class: part('summaryRow') })">
              <th scope="row" :class="ui.label({ class: ['font-medium', labelEdge, part('label')] })">
                {{ props.summaryLabel }}
              </th>
              <td v-if="hasSize" :class="ui.size({ class: ['font-medium text-on-surface', sizeEdge, part('size')] })">
                {{ writeSize(totalSize) }}
              </td>
              <td v-for="(mean, index) in means" :key="index" :class="ui.cell({ class: [mean !== null && ui.summary({ class: part('summary') }), part('cell')] })">
                {{ mean === null ? '' : write(mean) }}
              </td>
            </tr>
          </thead>

          <tbody v-if="isSkeleton">
            <tr v-for="line in props.placeholderRows" :key="line">
              <th scope="row" :class="ui.label({ class: [labelEdge, part('label')] })">
                <MSkeleton :disable-animation="props.disableAnimation" :class="ui.skeleton({ class: ['max-w-24', part('skeleton')] })" :ui="skeletonUi" />
              </th>
              <td v-for="column in skeletonColumns" :key="column" :class="ui.cell({ class: part('cell') })">
                <MSkeleton v-if="column <= Math.max(1, skeletonColumns - line + 1)" :disable-animation="props.disableAnimation" :class="ui.skeleton({ class: part('skeleton') })" :ui="skeletonUi" />
              </td>
            </tr>
          </tbody>
          <tbody v-else-if="!rows.length" aria-hidden="true">
            <tr v-for="line in props.placeholderRows" :key="line">
              <th scope="row" :class="ui.label({ class: [labelEdge, part('label')] })" />
              <td v-for="column in skeletonColumns" :key="column" :class="ui.cell({ class: [column <= Math.max(1, skeletonColumns - line + 1) && ui.ghost({ class: part('ghost') }), part('cell')] })" />
            </tr>
          </tbody>
          <tbody
            v-else
            @pointerover="onPointerOver"
            @pointerleave="hovered = null"
            @focusin="onFocusIn"
            @focusout="focused = null"
            @click="onClick"
            @keydown="onKeydown"
          >
            <tr v-for="(line, rowIndex) in grid" :key="line.key">
              <th scope="row" :class="ui.label({ class: [labelEdge, part('label')] })" :data-active="active?.row === rowIndex ? '' : undefined">
                <slot name="label" :row="line.row" :index="rowIndex">
                  {{ line.row.label }}
                </slot>
              </th>
              <td v-if="hasSize" :class="ui.size({ class: [sizeEdge, part('size')] })">
                {{ writeSize(line.row.size) }}
              </td>
              <td
                v-for="{ periodIndex, cell } in line.cells"
                :key="periodIndex"
                data-mz-cohort-cell
                :data-row="rowIndex"
                :data-column="periodIndex"
                :tabindex="stop.row === rowIndex && stop.column === periodIndex ? 0 : -1"
                :class="ui.cell({ class: part('cell') })"
                :style="cell ? { '--mz-heat': cell.heat } : undefined"
                :data-heat="cell ? '' : undefined"
                :data-strong="cell && cell.heat >= STRONG ? '' : undefined"
                :data-active="active?.row === rowIndex && active?.column === periodIndex ? '' : undefined"
                :data-pressable="cell && isPressable ? '' : undefined"
              >
                <slot v-if="cell" name="cell" v-bind="cell">
                  {{ cell.text }}
                </slot>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="!isSkeleton && !rows.length" :class="ui.empty({ class: part('empty') })">
        <span :class="ui.emptyText({ class: part('emptyText') })">
          <slot name="empty">
            {{ props.emptyText }}
          </slot>
        </span>
      </div>
    </div>
  </div>
</template>
