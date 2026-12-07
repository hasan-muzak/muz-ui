<script setup lang="ts">
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { GaugeBand, GaugeProps, GaugeScope } from './gauge'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { chartColor } from '../../utils/chart'
import { plainSpaces } from '../../utils/date'
import { gaugeAngle, gaugeArc, gaugeGeometry, gaugePoint, OPEN_ARC } from '../../utils/gauge'
import { toLength } from '../../utils/length'
import { forwardUi } from '../../utils/ui'
import MSkeleton from '../skeleton/Skeleton.vue'
import { GAUGE_SIZE } from './gauge'
import { gaugeMaterial } from './gauge.material'
import { gaugeNormal } from './gauge.normal'

const _props = withDefaults(defineProps<GaugeProps>(), {
  min: 0,
  max: 100,
  angle: 180,
  color: 'primary',
  size: 'md',
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the value in the middle. */
  default?: (props: GaugeScope) => unknown
  /** Replaces the `label` below it. */
  label?: (props: GaugeScope) => unknown
}>()

const props = useDefaults(_props, 'MGauge')
const { locale } = useMuzContext()
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: gaugeMaterial, normal: gaugeNormal })
const angle = computed(() => gaugeAngle(props.angle))
const ui = computed(() => recipe.value({ open: angle.value <= OPEN_ARC }))
const skeletonUi = computed(() => ({
  ...forwardUi<SkeletonSlots>(props.ui, 'skeleton'),
  root: undefined,
}))

const size = computed(() => typeof props.size === 'number'
  ? Math.max(1, props.size)
  : GAUGE_SIZE[props.size ?? 'md'])
const thickness = computed(() => Math.min(size.value / 3, Math.max(1, props.thickness ?? size.value / 10)))
const geometry = computed(() => gaugeGeometry(size.value, thickness.value, angle.value))

const low = computed(() => Math.min(props.min, props.max))
const high = computed(() => Math.max(props.min, props.max))
/** From 0 at the start of the arc to 1 at its end. */
function fractionOf(value: number): number {
  const span = high.value - low.value
  return span > 0
    ? Math.min(1, Math.max(0, (value - low.value) / span))
    : 0
}
const degreesOf = (value: number): number => geometry.value.start + fractionOf(value) * angle.value

function write(value: number): string {
  return plainSpaces(typeof props.format === 'function'
    ? props.format(value)
    : new Intl.NumberFormat(locale.value, props.format).format(value))
}

const value = computed(() => typeof props.value === 'number' && Number.isFinite(props.value)
  ? props.value
  : null)
const fraction = computed(() => value.value === null
  ? 0
  : fractionOf(value.value))

/** The bands in their order, each from where the one before ends. */
const bands = computed(() => {
  const sorted = [
    ...props.bands ?? [],
  ].sort((a, b) => a.to - b.to)
  let from = low.value
  return sorted.flatMap((band) => {
    const to = Math.min(high.value, band.to)
    const stretch = {
      band,
      from,
      to,
      css: chartColor(band.color, 0, false),
    }
    from = Math.max(from, to)
    return stretch.to > stretch.from
      ? [stretch]
      : []
  })
})
const band = computed<GaugeBand | undefined>(() => {
  if (value.value === null)
    return undefined
  const at = value.value
  return (bands.value.find(stretch => at <= stretch.to) ?? bands.value.at(-1))?.band
})
const barColor = computed(() => band.value
  ? chartColor(band.value.color, 0, false)
  : chartColor(props.color, 0, false))

const text = computed(() => props.valueText ?? (value.value === null
  ? '–'
  : write(value.value)))
const scope = computed<GaugeScope>(() => ({
  value: value.value,
  text: text.value,
  fraction: fraction.value,
  band: band.value,
}))

const track = computed(() => gaugeArc(geometry.value, geometry.value.start, geometry.value.end))
const stretches = computed(() => bands.value.map(stretch => ({
  key: `${stretch.from}-${stretch.to}`,
  css: stretch.css,
  path: gaugeArc(geometry.value, degreesOf(stretch.from), degreesOf(stretch.to)),
})))
const target = computed(() => {
  if (typeof props.target !== 'number')
    return undefined
  const degrees = degreesOf(props.target)
  const reach = thickness.value * 0.8
  const inner = gaugePoint(geometry.value, geometry.value.r - reach, degrees)
  const outer = gaugePoint(geometry.value, geometry.value.r + reach, degrees)
  return {
    path: `M${inner.x} ${inner.y}L${outer.x} ${outer.y}`,
    width: Math.max(1.5, thickness.value / 5),
  }
})

/** Over the line between the ends of an open arc, or around the middle of a closed one. */
const contentStyle = computed(() => {
  const { height, cy, r, end } = geometry.value
  if (angle.value > OPEN_ARC)
    return { top: `${cy / height * 100}%` }
  const ends = Math.max(cy, cy - r * Math.cos(end * Math.PI / 180))
  return { bottom: `${(height - ends) / height * 100}%`, top: `${thickness.value / height * 100}%` }
})
/** Below the ends, each in the middle of its end of the line. */
const limitsStyle = computed(() => {
  const { cx, r, end, width } = geometry.value
  const inset = (cx - r * Math.sin(end * Math.PI / 180)) / width * 100
  return { paddingInline: `${Math.max(0, inset - 4)}%` }
})

const spoken = computed(() => {
  if (props.valueText)
    return props.valueText
  if (value.value === null)
    return undefined
  return band.value?.label
    ? `${text.value}, ${band.value.label}`
    : text.value
})
</script>

<template>
  <div
    role="meter"
    :aria-label="props.label"
    :aria-valuemin="low"
    :aria-valuemax="high"
    :aria-valuenow="value ?? undefined"
    :aria-valuetext="spoken"
    :aria-busy="props.loading ? 'true' : undefined"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    :style="{ '--mz-gauge': toLength(size), '--mz-series': barColor, '--mz-progress': fraction }"
    :data-mz-motion="motionAttr"
    :data-empty="value === null && !props.loading ? '' : undefined"
  >
    <div :class="ui.dial({ class: props.ui?.dial })">
      <svg
        aria-hidden="true"
        :viewBox="`0 0 ${geometry.width} ${geometry.height}`"
        :class="ui.svg({ class: props.ui?.svg })"
      >
        <path :d="track" :stroke-width="thickness" :class="ui.track({ class: props.ui?.track })" />
        <path
          v-for="stretch in stretches"
          :key="stretch.key"
          :d="stretch.path"
          :stroke-width="thickness"
          :style="{ '--mz-band': stretch.css }"
          :class="ui.band({ class: props.ui?.band })"
        />
        <path
          v-if="value !== null"
          data-bar
          :d="track"
          pathLength="1"
          :stroke-width="thickness"
          :class="ui.bar({ class: props.ui?.bar })"
        />
        <path v-if="target" data-target :d="target.path" :stroke-width="target.width" :class="ui.target({ class: props.ui?.target })" />
      </svg>
      <div :class="ui.content({ class: props.ui?.content })" :style="contentStyle">
        <MSkeleton v-if="props.loading && value === null" :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="ui.skeleton({ class: props.ui?.skeleton })" />
        <span v-else aria-hidden="true" :class="ui.value({ class: props.ui?.value })">
          <slot v-bind="scope"><bdi>{{ text }}</bdi></slot>
        </span>
        <span v-if="$slots.label || props.label" aria-hidden="true" :class="ui.label({ class: props.ui?.label })">
          <slot name="label" v-bind="scope">{{ props.label }}</slot>
        </span>
      </div>
    </div>
    <div v-if="props.showLimits" aria-hidden="true" :class="ui.limits({ class: props.ui?.limits })" :style="limitsStyle">
      <bdi :class="ui.limit({ class: props.ui?.limit })">{{ write(low) }}</bdi>
      <bdi :class="ui.limit({ class: props.ui?.limit })">{{ write(high) }}</bdi>
    </div>
  </div>
</template>
