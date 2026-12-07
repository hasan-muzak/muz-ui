<script setup lang="ts">
import type { ChartTooltipScope } from '../chart/chart'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { FunnelChartProps, FunnelChartSelection, FunnelChartSlots, FunnelChartStep, FunnelChartStepSlots } from './funnel-chart'
import { computed, inject, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import ChartTooltip from '../../internal/ChartTooltip.vue'
import { useChartPointer } from '../../internal/useChartPointer'
import { chartColor } from '../../utils/chart'
import { withParts } from '../../utils/chart-parts'
import { plainSpaces } from '../../utils/date'
import { toLength } from '../../utils/length'
import { forwardUi } from '../../utils/ui'
import { CARD } from '../card/context'
import { chartMaterial } from '../chart/chart.material'
import { chartNormal } from '../chart/chart.normal'
import MSkeleton from '../skeleton/Skeleton.vue'
import { funnelChartMaterial } from './funnel-chart.material'
import { funnelChartNormal } from './funnel-chart.normal'

const _props = withDefaults(defineProps<FunnelChartProps>(), {
  orientation: 'horizontal',
  labels: () => ['value', 'share', 'drop'],
  color: 1,
  height: 192,
  radius: 'xs',
  tooltip: true,
  conversionLabel: 'From previous',
  placeholderSteps: 4,
  emptyText: 'No data',
  // Would otherwise be `false` when absent.
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A step was clicked, or chosen with Enter. */
  select: [selection: FunnelChartSelection]
}>()
defineSlots<{
  /** Replaces the name of a step. */
  label?: (props: { step: FunnelChartStep, index: number }) => unknown
  /** Replaces what is in the tooltip. Receives `index`, `row` (the step), `title`, `items` and `total` (the share of the step before). */
  tooltip?: (props: ChartTooltipScope) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()
/** The key of the step that is pointed at. The others step back. */
const active = defineModel<string | number | null>('active', { default: null })

const props = useDefaults(_props, 'MFunnelChart')
const { locale } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const card = inject(CARD, undefined)
const recipe = useThemeRecipe({ material: funnelChartMaterial, normal: funnelChartNormal })
const look = computed(() => recipe.value({
  orientation: props.orientation,
  size: props.size ?? card?.size.value ?? 'md',
  loading: !!props.loading,
}))
/** The tooltip is the one of the other charts, with its parts. */
const chartRecipe = useThemeRecipe({ material: chartMaterial, normal: chartNormal })
const chartUi = computed(() => withParts(chartRecipe.value({ type: 'bar', animated: !animationDisabled.value }), props.ui))
const skeletonUi = computed(() => ({
  ...forwardUi<SkeletonSlots>(props.ui, 'skeleton'),
  root: undefined,
}))

type Part = keyof FunnelChartSlots & keyof ReturnType<typeof funnelChartMaterial>
/** A part's classes: the theme's, then the funnel's `ui`, then what a step gives itself. */
function cls(name: Part, own?: FunnelChartStepSlots, extra?: string | false): string {
  return look.value[name]({
    class: [
      extra,
      props.ui?.[name],
      own?.[name as keyof FunnelChartStepSlots],
    ],
  })
}

/* ── Values ── */

function write(value: number, place: 'axis' | 'tooltip'): string {
  return plainSpaces(typeof props.format === 'function'
    ? props.format(value, place)
    : new Intl.NumberFormat(locale.value, props.format).format(value))
}
function writeShare(share: number, signed = false): string {
  const size = Math.abs(share)
  return plainSpaces(new Intl.NumberFormat(locale.value, {
    style: 'percent',
    signDisplay: signed
      ? 'exceptZero'
      : 'auto',
    // Not zero for what is there, and not all of it when there is more.
    maximumFractionDigits: (size && size < 0.01) || (size < 1 && size > 0.99)
      ? 1
      : 0,
  }).format(share))
}

const shows = computed(() => new Set(props.labels || []))

const rows = computed(() => {
  const steps = props.steps ?? []
  const values = steps.map(step => Math.max(0, step.value))
  const first = values[0] ?? 0
  // The bars are on the scale of the largest: a later step can have more than the first.
  const scale = Math.max(0, ...values)
  return steps.map((step, index) => {
    const value = values[index]!
    const before = index > 0
      ? values[index - 1]!
      : undefined
    const share = first > 0
      ? value / first
      : 0
    const conversion = before
      ? value / before
      : undefined
    const said: string[] = []
    if (conversion !== undefined && shows.value.has('conversion'))
      said.push(writeShare(conversion))
    if (conversion !== undefined && shows.value.has('drop'))
      said.push(writeShare(conversion - 1, true))
    return {
      step,
      index,
      key: step.key ?? step.label,
      value,
      size: scale > 0
        ? value / scale
        : 0,
      // What the step before had, behind the bar: the part that dropped out.
      sizeBefore: scale > 0
        ? (before ?? value) / scale
        : 0,
      css: chartColor(step.color ?? props.color, 0, false),
      text: write(value, 'axis'),
      shareText: writeShare(share),
      share,
      conversion,
      conversionText: said.join(' · '),
    }
  })
})
const isEmpty = computed(() => !rows.value.length || !rows.value[0]!.value)
const isSkeleton = computed(() => !!props.loading && isEmpty.value)
const isVertical = computed(() => props.orientation === 'vertical')

/** Of the made-up steps: falling, as a real funnel does. */
const GHOST_SIZES = [
  1,
  0.62,
  0.38,
  0.22,
  0.12,
]
const ghosts = computed(() => Array.from({
  length: Math.max(1, props.placeholderSteps),
}, (_, index) => GHOST_SIZES[index % GHOST_SIZES.length]!))

/** Where a bar stands in its track, as high or as wide as its size. */
function extent(size: number): Record<string, string> {
  return isVertical.value
    ? { width: `${size * 100}%` }
    : { height: `${size * 100}%` }
}
const trackStyle = computed(() => isVertical.value
  ? undefined
  : {
      height: toLength(props.height),
    })
const radiusStyle = computed(() => ({
  '--mz-bar-radius': props.radius === 'none'
    ? '0px'
    : `var(--mz-shape-${props.radius})`,
}))

/* ── Pointing at it ── */

const plot = useTemplateRef<HTMLElement>('plot')
const index = computed({
  get: () => {
    const at = rows.value.findIndex(row => row.key === active.value)
    return at < 0
      ? null
      : at
  },
  set: (at) => {
    active.value = at === null
      ? null
      : rows.value[at]?.key ?? null
  },
})
function scopeOf(at: number): ChartTooltipScope {
  const row = rows.value[at]!
  return {
    index: at,
    row: row.step,
    title: '',
    items: [
      {
        key: String(row.key),
        name: row.step.label,
        color: row.css,
        value: row.value,
        text: write(row.value, 'tooltip'),
        share: row.share,
      },
    ],
    total: row.conversion === undefined
      ? undefined
      : writeShare(row.conversion),
  }
}
const { isHere, pointer, current, attributes, listeners } = useChartPointer({
  plot,
  active: index,
  count: () => rows.value.length,
  enabled: () => !isEmpty.value,
  // One row of steps, or one column: the keys go along it and stop at its ends.
  columns: () => isVertical.value
    ? 1
    : rows.value.length,
  indexAt(event) {
    const step = (event.target as Element | null)?.closest?.('[data-step]')
    return step && plot.value?.contains(step)
      ? Number(step.getAttribute('data-step'))
      : undefined
  },
  placeOf(at, event) {
    if (event?.pointerType === 'mouse')
      return { x: event.clientX, y: event.clientY }
    const box = plot.value!.querySelectorAll('[data-bar]')[at]!.getBoundingClientRect()
    return isVertical.value
      ? { x: box.right, y: box.top + box.height / 2 }
      : { x: box.left + box.width / 2, y: box.top }
  },
  spoken: (at) => {
    const row = rows.value[at]!
    return row.conversion === undefined
      ? `${row.step.label}: ${row.text}, ${row.shareText}`
      : `${row.step.label}: ${row.text}, ${row.shareText}, ${props.conversionLabel} ${writeShare(row.conversion)}`
  },
  choose: (at) => {
    emit('select', { step: rows.value[at]!.step, index: at })
  },
})
const scope = computed(() => current.value === undefined
  ? undefined
  : scopeOf(current.value))
const isDim = (at: number): boolean => current.value !== undefined && current.value !== at
const swatchOf = (key: string): Record<string, string> => ({ '--mz-series': rows.value.find(row => String(row.key) === key)?.css ?? '' })
</script>

<template>
  <figure
    :class="look.root({ class: [props.ui?.root, props.class] })"
    :style="radiusStyle"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
    :data-orientation="props.orientation"
    :data-empty="isEmpty && !props.loading ? '' : undefined"
  >
    <!-- Steps that stand in while they load: their names are skeletons. -->
    <div v-if="isSkeleton" aria-hidden="true" :class="cls('plot')">
      <div v-for="(size, at) in ghosts" :key="at" :class="cls('ghost')">
        <MSkeleton :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="cls('skeleton')" />
        <span :class="cls('track')" :style="trackStyle">
          <span :class="cls('ghostBar')" :style="extent(size)" />
        </span>
      </div>
    </div>

    <div v-else-if="isEmpty" :class="cls('empty')">
      <div aria-hidden="true" :class="cls('plot')">
        <div v-for="(size, at) in ghosts" :key="at" :class="cls('ghost')">
          <span :class="cls('track')" :style="trackStyle">
            <span :class="cls('ghostBar')" :style="extent(size)" />
          </span>
        </div>
      </div>
      <div :class="cls('emptyLabel')">
        <span :class="cls('emptyText')">
          <slot name="empty">
            {{ props.emptyText }}
          </slot>
        </span>
      </div>
    </div>

    <div
      v-else
      ref="plot"
      :class="cls('plot')"
      :aria-label="props.label ?? rows.map(row => row.step.label).join(', ')"
      v-bind="attributes"
      v-on="listeners"
    >
      <div
        v-for="row in rows"
        :key="row.key"
        :data-step="row.index"
        :data-active="current === row.index ? '' : undefined"
        :data-dim="isDim(row.index) ? '' : undefined"
        :class="cls('step', row.step.ui)"
        :style="{ '--mz-series': row.css }"
      >
        <span :class="cls('label', row.step.ui)">
          <slot name="label" :step="row.step" :index="row.index">{{ row.step.label }}</slot>
        </span>
        <span v-if="shows.has('value') || shows.has('share')" :class="cls('figures', row.step.ui)">
          <bdi v-if="shows.has('value')" :class="cls('value', row.step.ui)">{{ row.text }}</bdi>
          <bdi v-if="shows.has('share')" :class="cls('share', row.step.ui)">{{ row.shareText }}</bdi>
        </span>
        <!-- Side by side, the first step keeps the line, so the bars begin at one height. -->
        <bdi v-if="row.conversionText" :class="cls('conversion', row.step.ui)">{{ row.conversionText }}</bdi>
        <span v-else-if="!isVertical && (shows.has('conversion') || shows.has('drop'))" aria-hidden="true" :class="cls('conversion', row.step.ui, 'invisible')">–</span>
        <span :class="cls('track', row.step.ui)" :style="trackStyle">
          <span :class="cls('dropped', row.step.ui)" :style="extent(row.sizeBefore)" />
          <span data-bar :class="cls('bar', row.step.ui)" :style="extent(row.size)" />
        </span>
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
      :share="writeShare"
      :total-label="props.conversionLabel"
    >
      <slot v-if="$slots.tooltip" name="tooltip" v-bind="scope" />
    </ChartTooltip>
  </figure>
</template>
