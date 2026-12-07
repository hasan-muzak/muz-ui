<script setup lang="ts">
import type { GeoArea, GeoKey } from '../../utils/geo'
import type { ChartTooltipScope, GeoChartPoint, GeoChartProps } from './chart'
import { computed, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import ChartTooltip from '../../internal/ChartTooltip.vue'
import { useChartPointer } from '../../internal/useChartPointer'
import { chartColor } from '../../utils/chart'
import { withParts } from '../../utils/chart-parts'
import { geoAreas, geoKeyOf, geoScale, geoShapes, readFeature } from '../../utils/geo'
import { toLength } from '../../utils/length'
import { TONE_CLASS } from '../../utils/tone'
import { chartMaterial } from './chart.material'
import { chartNormal } from './chart.normal'

const _props = withDefaults(defineProps<GeoChartProps>(), {
  dataKey: 'id',
  value: 'value',
  featureKey: 'id',
  featureName: 'name',
  projection: 'auto',
  color: 'primary',
  scale: 'linear',
  legend: true,
  tooltip: true,
  emptyText: 'No data',
  noDataText: 'No data',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A place was clicked, or chosen with Enter. */
  select: [point: GeoChartPoint]
}>()
defineSlots<{
  /** Replaces what is in the tooltip. Receives `index`, `row`, `title` and `items`. */
  tooltip?: (props: ChartTooltipScope) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()
/** The key of the place that is pointed at. Give an `MBarList` the same one and they point together. */
const active = defineModel<GeoKey | null>('active', { default: null })

const props = useDefaults(_props, 'MGeoChart')
const { locale } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: chartMaterial, normal: chartNormal })
const look = computed(() => recipe.value({ type: 'geo', loading: !!props.loading }))
/** Every part with what `ui` adds to it, also in the tooltip. */
const ui = computed(() => withParts(look.value, props.ui))
/** For a part that is not the slot of its name: the map is `geoPlot`, the legend `geoLegend`, its steps `tile`. */
const part = (name: keyof NonNullable<GeoChartProps['ui']>): string | undefined => props.ui?.[name]
const plot = useTemplateRef<HTMLElement>('plot')
const svg = useTemplateRef<SVGSVGElement>('svg')

// ── Places ────────────────────────────────────────────────────────────────────────────────

/** Only the shapes: new data colours them again without drawing them again. */
const map = computed(() => geoShapes(props.geo?.features ?? [], props.projection))
const areas = computed<GeoArea[]>(() => geoAreas(map.value.shapes, props.data ?? [], {
  dataKey: props.dataKey,
  value: props.value,
  featureKey: props.featureKey,
  featureName: props.featureName,
}))
/** What has a shape but nothing to join on, such as a lake. Drawn, and never pointed at. */
const loose = computed(() => map.value.shapes.filter(shape => shape.d && geoKeyOf(readFeature(shape.feature, props.featureKey)) === undefined))
const values = computed(() => areas.value.flatMap(area => area.value === null
  ? []
  : [area.value]))
const isEmpty = computed(() => !values.value.length)
const hasMissing = computed(() => areas.value.some(area => area.value === null))

const steps = computed(() => props.scale === 'quantile'
  ? props.steps ?? 5
  : props.steps)
const scale = computed(() => geoScale(values.value, {
  scale: props.scale,
  min: props.min,
  max: props.max,
  steps: steps.value,
}))
/** The least is still a colour, so it is not taken for a place without a value. */
const FLOOR = 0.12
const strength = (heat: number): number => Math.round((FLOOR + (1 - FLOOR) * heat) * 10_000) / 10_000
const heats = computed(() => areas.value.map(area => area.value === null
  ? undefined
  : strength(scale.value.heat(area.value))))

// ── Words ─────────────────────────────────────────────────────────────────────────────────

function writer(place: 'axis' | 'tooltip'): (value: number) => string {
  const format = props.format
  if (typeof format === 'function')
    return value => format(value, place)
  const intl = new Intl.NumberFormat(locale.value, format ?? (place === 'axis'
    // Where a step begins is a round number to read, not a measurement: 640 and not 644.5.
    ? { notation: 'compact', maximumSignificantDigits: 2 }
    : { maximumFractionDigits: 2 }))
  return value => intl.format(value)
}
const write = computed(() => writer('tooltip'))
const writeShort = computed(() => writer('axis'))

// ── Pointing ──────────────────────────────────────────────────────────────────────────────

const index = computed<number | null>({
  get: () => {
    const id = geoKeyOf(active.value)
    const at = id === undefined
      ? -1
      : areas.value.findIndex(area => area.id === id)
    return at < 0
      ? null
      : at
  },
  set: (at) => {
    active.value = at === null
      ? null
      : areas.value[at]?.key ?? null
  },
})
const toneCss = computed(() => chartColor(props.color, 0, true))
/** The colour of a place as CSS, for the tooltip, which is not inside the chart. */
function colorOf(at: number): string {
  const heat = heats.value[at]
  return heat === undefined
    ? 'color-mix(in oklab, var(--mz-color-on-surface) 6%, var(--mz-color-surface))'
    : `color-mix(in oklab, ${toneCss.value} ${heat * 100}%, color-mix(in oklab, var(--mz-color-on-surface) 7%, var(--mz-color-surface)))`
}
function textOf(area: GeoArea): string {
  return area.value === null
    ? props.noDataText
    : write.value(area.value)
}
function scopeOf(at: number): ChartTooltipScope {
  const area = areas.value[at]!
  return {
    index: at,
    row: area.row ?? {},
    title: area.name,
    items: [
      {
        key: 'value',
        name: props.name ?? props.value,
        color: colorOf(at),
        value: area.value,
        text: textOf(area),
      },
    ],
  }
}
function pointOf(at: number): GeoChartPoint {
  const area = areas.value[at]!
  return {
    key: area.key,
    name: area.name,
    value: area.value,
    row: area.row,
  }
}

const { isHere, pointer, current, attributes, listeners } = useChartPointer({
  plot,
  active: index,
  count: () => areas.value.length,
  enabled: () => areas.value.length > 0,
  // The keys go down the places from the largest value, as a list of them does, and round.
  isRound: true,
  indexAt(event) {
    const target = (event.target as Element | null)?.closest?.('[data-index]')
    const at = Number(target?.getAttribute('data-index') ?? Number.NaN)
    return Number.isInteger(at)
      ? at
      : undefined
  },
  placeOf(at, event) {
    if (event?.pointerType === 'mouse')
      return { x: event.clientX, y: event.clientY }
    const [x, y] = areas.value[at]!.center
    const matrix = svg.value?.getScreenCTM?.()
    if (matrix && Number.isFinite(x))
      return { x: matrix.a * x + matrix.c * y + matrix.e, y: matrix.b * x + matrix.d * y + matrix.f }
    const box = plot.value!.getBoundingClientRect()
    return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
  },
  spoken: (at) => {
    const area = areas.value[at]!
    return `${area.name}: ${textOf(area)}`
  },
  choose: at => emit('select', pointOf(at)),
})
const scope = computed(() => current.value === undefined
  ? undefined
  : scopeOf(current.value))
function swatchOf() {
  return {
    '--mz-series': current.value === undefined
      ? 'transparent'
      : colorOf(current.value),
  }
}
const selectedIds = computed(() => new Set([props.selected ?? []].flat().map(geoKeyOf)))
const marked = computed(() => areas.value.filter(area => selectedIds.value.has(area.id)))

// ── Legend ────────────────────────────────────────────────────────────────────────────────

const legendKind = computed(() => props.legend === true
  ? steps.value
    ? 'steps'
    : 'gradient'
  : props.legend)
/** Tiles from low to high. */
const legendSteps = computed(() => {
  const count = scale.value.breaks.length + 1
  return Array.from({ length: count }, (_, step) => ({
    heat: strength((step + 1) / count),
  }))
})
/** The values at the ends of the tiles. */
const legendTicks = computed(() => [scale.value.low, ...scale.value.breaks, scale.value.high])
const rampStyle = computed(() => ({
  backgroundImage: `linear-gradient(to right, ${[FLOOR, 1].map(heat => `color-mix(in oklab, var(--mz-tone) ${heat * 100}%, var(--mz-heat-base))`).join(', ')})`,
}))
/** On the ramp, where the value of the place that is pointed at is. */
const activeHeat = computed(() => {
  const area = current.value === undefined
    ? undefined
    : areas.value[current.value]
  return area?.value === null || area === undefined
    ? undefined
    : scale.value.heat(area.value)
})
const activeStep = computed(() => activeHeat.value === undefined
  ? undefined
  : Math.max(0, Math.ceil(activeHeat.value * legendSteps.value.length) - 1))

const svgStyle = computed(() => props.height === undefined
  ? undefined
  : {
      height: toLength(props.height),
    })
</script>

<template>
  <figure
    :class="ui.root({ class: [TONE_CLASS[props.color], '[--mz-heat-bg:var(--mz-card-bg,var(--mz-color-surface))] [--mz-heat-base:color-mix(in_oklab,var(--mz-color-on-surface)_7%,var(--mz-heat-bg))]', props.class] })"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
  >
    <div
      ref="plot"
      :class="ui.plot({ class: 'grid place-items-center' })"
      :aria-label="props.label"
      v-bind="attributes"
      v-on="listeners"
    >
      <svg
        ref="svg"
        aria-hidden="true"
        :viewBox="map.viewBox"
        :class="ui.geoPlot({ class: [props.height !== undefined && 'w-auto', part('map')] })"
        :style="svgStyle"
      >
        <path v-for="(shape, at) in loose" :key="`loose-${at}`" :d="shape.d" :class="ui.region()" />
        <path
          v-for="(area, at) in areas"
          :key="area.id"
          :d="area.d"
          :data-index="at"
          :data-heat="heats[at] === undefined ? undefined : ''"
          :style="heats[at] === undefined ? undefined : { '--mz-heat': heats[at] }"
          :class="ui.region({ class: !animationDisabled && 'transition-[fill] motion-300' })"
        />
        <template v-for="area in marked" :key="`marked-${area.id}`">
          <path :d="area.d" :class="ui.regionHalo({ class: '[stroke-width:5px]' })" />
          <path :d="area.d" :class="ui.regionMark({ class: '[stroke-width:2px]' })" />
        </template>
        <template v-if="current !== undefined">
          <path :d="areas[current]!.d" :class="ui.regionHalo()" />
          <path :d="areas[current]!.d" :class="ui.regionMark()" />
        </template>
      </svg>

      <div v-if="(isEmpty || !areas.length) && !props.loading" :class="ui.empty()">
        <slot name="empty">
          <span :class="ui.emptyLabel()">{{ props.emptyText }}</span>
        </slot>
      </div>
    </div>

    <div v-if="props.legend && !isEmpty" aria-hidden="true" :class="ui.geoLegend({ class: part('legend') })">
      <!-- Each key is a row of colour with its values below, as an axis: a step is between the two numbers under its ends. -->
      <span v-if="hasMissing" :class="ui.legendMissing()">
        <span :class="ui.missingSwatch()" />
        <span>{{ props.noDataText }}</span>
      </span>
      <span v-if="legendKind === 'gradient'" :class="ui.legendScale()" dir="ltr">
        <span :class="ui.ramp()" :style="rampStyle">
          <span v-if="activeHeat !== undefined" :class="ui.rampMark()" :style="{ left: `${activeHeat * 100}%` }" />
        </span>
        <span :class="ui.rampLabels()">
          <span>{{ writeShort(scale.low) }}</span>
          <span>{{ writeShort(scale.high) }}</span>
        </span>
      </span>
      <!-- Every value is centred under its edge, the ends too, which the space around makes room for. -->
      <span v-else :class="ui.legendSteps()" :style="{ gridTemplateColumns: `repeat(${legendSteps.length}, 2.5rem)` }" dir="ltr">
        <span
          v-for="(step, at) in legendSteps"
          :key="at"
          :class="look.tile({ class: ['h-2.5 rounded-[2px] shape-sharp:rounded-none', part('legendTile')] })"
          :style="{ '--mz-heat': step.heat }"
          data-heat
          :data-active="activeStep === at ? '' : undefined"
        />
        <span :class="ui.stepLabels()">
          <span
            v-for="(value, at) in legendTicks"
            :key="at"
            :class="ui.stepLabel()"
            :style="{ left: `${at / (legendTicks.length - 1) * 100}%` }"
          >{{ writeShort(value) }}</span>
        </span>
      </span>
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
