<script setup lang="ts">
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { StatusDotSlots } from '../status-dot/status-dot'
import type { TooltipSlots } from '../tooltip/tooltip'
import type { StatusTrackerItem, StatusTrackerProps } from './status-tracker'
import { RovingFocusGroup, RovingFocusItem } from 'reka-ui'
import { computed, ref, useId } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi, mergeUi } from '../../utils/ui'
import MSkeleton from '../skeleton/Skeleton.vue'
import { STATUS_COLOR, STATUS_TEXT } from '../status-dot/status-dot'
import MStatusDot from '../status-dot/StatusDot.vue'
import MTooltip from '../tooltip/Tooltip.vue'
import { statusTrackerMaterial } from './status-tracker.material'
import { statusTrackerNormal } from './status-tracker.normal'

const _props = withDefaults(defineProps<StatusTrackerProps>(), {
  size: 'md',
  placeholderBars: 30,
  emptyText: 'No data',
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces `title`. */
  title?: () => unknown
  /** Replaces `summary`. */
  summary?: () => unknown
  /** Replaces `start`. */
  start?: () => unknown
  /** Replaces `end`. */
  end?: () => unknown
  /** Replaces what a bar's tooltip says under its date: a status dot with the label. */
  tooltip?: (props: { item: StatusTrackerItem, index: number, text: string }) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()

const props = useDefaults(_props, 'MStatusTracker')
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: statusTrackerMaterial, normal: statusTrackerNormal })
const ui = computed(() => recipe.value({ size: props.size }))
const id = useId()
const radius = computed(() => props.radius && RADIUS_CLASS[props.radius])

const tooltipUi = computed(() => forwardUi<TooltipSlots>(props.ui, 'tooltip'))
const dotUi = computed(() => forwardUi<StatusDotSlots>(props.ui, 'dot'))
const skeletonUi = computed(() => ({
  ...forwardUi<SkeletonSlots>(props.ui, 'skeleton'),
  root: undefined,
}))

const rows = computed(() => (props.items ?? []).map((item, index) => {
  const status = item.status ?? 'unknown'
  const text = item.label ?? STATUS_TEXT[status]
  return {
    item,
    index,
    key: item.key ?? index,
    /** Tells bars apart for the arrow keys, which need a string. */
    stop: String(item.key ?? index),
    status,
    text,
    // Read as one: when, then what.
    name: item.date
      ? `${item.date}: ${text}`
      : text,
    tone: TONE_CLASS[item.color ?? STATUS_COLOR[status] ?? 'neutral'],
    tooltipUi: mergeUi(tooltipUi.value, forwardUi<TooltipSlots>(item.ui, 'tooltip')),
    dotUi: mergeUi(dotUi.value, forwardUi<StatusDotSlots>(item.ui, 'dot')),
  }
}))
const isSkeleton = computed(() => props.loading && !rows.value.length)

/** The bar pointed at or focused. The others step back. */
const active = ref<number | null>(null)
</script>

<template>
  <div
    role="group"
    :aria-labelledby="$slots.title || props.title ? `${id}-title` : undefined"
    :aria-busy="props.loading ? 'true' : undefined"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    :data-mz-motion="motionAttr"
  >
    <div v-if="$slots.title || props.title || $slots.summary || props.summary" :class="ui.header({ class: props.ui?.header })">
      <span v-if="$slots.title || props.title" :id="`${id}-title`" :class="ui.title({ class: props.ui?.title })"><slot name="title">{{ props.title }}</slot></span>
      <span v-if="$slots.summary || props.summary" :class="ui.summary({ class: props.ui?.summary })"><slot name="summary">{{ props.summary }}</slot></span>
    </div>

    <div v-if="isSkeleton" aria-hidden="true" :class="ui.bars({ class: props.ui?.bars })">
      <MSkeleton
        v-for="bar in props.placeholderBars"
        :key="bar"
        shape="box"
        :disable-animation="props.disableAnimation"
        :ui="skeletonUi"
        :class="ui.skeleton({ class: [radius, props.ui?.skeleton] })"
      />
    </div>
    <div v-else-if="!rows.length" :class="ui.bars({ class: [ui.empty(), props.ui?.bars, props.ui?.empty] })">
      <span v-for="bar in props.placeholderBars" :key="bar" aria-hidden="true" :class="ui.ghost({ class: [radius, props.ui?.ghost] })" />
      <span :class="ui.emptyText({ class: props.ui?.emptyText })">
        <slot name="empty">{{ props.emptyText }}</slot>
      </span>
    </div>
    <!-- One stop for Tab, which lands on the latest bar; the arrow keys, Home and End go from bar to bar and open their tooltips. -->
    <RovingFocusGroup
      v-else
      orientation="horizontal"
      :default-current-tab-stop-id="rows.at(-1)!.stop"
      :class="ui.bars({ class: props.ui?.bars })"
      @pointerleave="active = null"
    >
      <MTooltip
        v-for="row in rows"
        :key="row.key"
        :delay="150"
        :disable-animation="props.disableAnimation"
        :ui="row.tooltipUi"
      >
        <RovingFocusItem as-child :tab-stop-id="row.stop">
          <span
            role="img"
            :aria-label="row.name"
            :class="ui.bar({ class: [row.tone, radius, props.ui?.bar, row.item.ui?.bar] })"
            :data-status="row.status"
            :data-dimmed="active !== null && active !== row.index ? '' : undefined"
            @pointerenter="active = row.index"
            @focus="active = row.index"
            @blur="active = null"
          />
        </RovingFocusItem>
        <template #content>
          <span v-if="row.item.date" :class="ui.detailDate({ class: [props.ui?.detailDate, row.item.ui?.detailDate] })">{{ row.item.date }}</span>
          <slot name="tooltip" :item="row.item" :index="row.index" :text="row.text">
            <MStatusDot
              :status="row.status"
              :color="row.item.color"
              :label="row.text"
              size="sm"
              :disable-animation="props.disableAnimation"
              :ui="row.dotUi"
            />
          </slot>
        </template>
      </MTooltip>
    </RovingFocusGroup>

    <div v-if="$slots.start || props.start || $slots.end || props.end" :class="ui.footer({ class: props.ui?.footer })">
      <span :class="ui.start({ class: props.ui?.start })"><slot name="start">{{ props.start }}</slot></span>
      <span :class="ui.end({ class: props.ui?.end })"><slot name="end">{{ props.end }}</slot></span>
    </div>
  </div>
</template>
