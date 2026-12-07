<script setup lang="ts">
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { TooltipSlots } from '../tooltip/tooltip'
import type { CategoryBarItem, CategoryBarItemSlots, CategoryBarProps, CategoryBarSlots } from './category-bar'
import { computed, inject, ref, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useDirection } from '../../internal/useDirection'
import { chartColor } from '../../utils/chart'
import { plainSpaces } from '../../utils/date'
import { RADIUS_CLASS } from '../../utils/radius'
import { forwardUi } from '../../utils/ui'
import { CARD } from '../card/context'
import MSkeleton from '../skeleton/Skeleton.vue'
import MTooltip from '../tooltip/Tooltip.vue'
import { categoryBarMaterial } from './category-bar.material'
import { categoryBarNormal } from './category-bar.normal'

const _props = withDefaults(defineProps<CategoryBarProps>(), {
  legendValue: 'share',
  radius: 'full',
  emptyText: 'No data',
  // Would otherwise be `false` when absent.
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces what the tooltip of a part says. Receives the `item` (none for the rest), and its `text` and `share` written out. */
  tooltip?: (props: { item?: CategoryBarItem, label: string, text: string, share: string }) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()
/** The key of the part that is pointed at, in the bar or in the legend. The others step back. */
const active = defineModel<string | number | null>('active', { default: null })

const props = useDefaults(_props, 'MCategoryBar')
const { motionAttr } = useMotionSetting(props)
const { locale } = useMuzContext()
const card = inject(CARD, undefined)
const direction = useDirection()
const recipe = useThemeRecipe({ material: categoryBarMaterial, normal: categoryBarNormal })
const look = computed(() => recipe.value({ size: props.size ?? card?.size.value ?? 'md' }))

type Part = keyof CategoryBarSlots & keyof ReturnType<typeof categoryBarMaterial>
/** A part's classes: the theme's, then the bar's `ui`, then what an item gives itself. */
function cls(name: Part, own?: CategoryBarItemSlots, extra?: string | false): string {
  return look.value[name]({
    class: [
      extra,
      props.ui?.[name],
      own?.[name as keyof CategoryBarItemSlots],
    ],
  })
}
const skeletonUi = computed(() => ({
  ...forwardUi<SkeletonSlots>(props.ui, 'skeleton'),
  root: undefined,
}))
const tooltipUi = computed(() => forwardUi<TooltipSlots>(props.ui, 'tooltip'))
const markerTooltipUi = computed(() => forwardUi<TooltipSlots>(props.ui, 'markerTooltip'))

/* ── Values ── */

function write(value: number, place: 'axis' | 'tooltip' = 'tooltip'): string {
  return plainSpaces(typeof props.format === 'function'
    ? props.format(value, place)
    : new Intl.NumberFormat(locale.value, props.format).format(value))
}
function writeShare(share: number): string {
  return plainSpaces(new Intl.NumberFormat(locale.value, {
    style: 'percent',
    // Not zero for what is there, and not all of it when there is more.
    maximumFractionDigits: (share && share < 0.01) || (share < 1 && share > 0.99)
      ? 1
      : 0,
  }).format(share))
}

interface Piece {
  key: string | number
  label: string
  value: number
  share: number
  css: string
  item?: CategoryBarItem
  text: string
  shareText: string
}

const items = computed(() => props.items ?? [])
const sum = computed(() => items.value.reduce((total, item) => total + Math.max(0, item.value), 0))
/** Never less than the parts: a `max` below their sum would cut them off. */
const whole = computed(() => Math.max(sum.value, props.max ?? 0))
const restValue = computed(() => whole.value - sum.value)

function piece(key: string | number, label: string, value: number, css: string, item?: CategoryBarItem): Piece {
  const share = whole.value > 0
    ? value / whole.value
    : 0
  return {
    key,
    label,
    value,
    share,
    css,
    item,
    text: write(value),
    shareText: writeShare(share),
  }
}

const pieces = computed(() => items.value.map((item, index) => piece(
  item.key ?? item.label,
  item.label,
  Math.max(0, item.value),
  // One part alone is the accent, as a single series is.
  chartColor(item.color, index, items.value.length === 1),
  item,
)))
/** The rest of `max`, a part of its own when it has a name. */
const rest = computed(() => restValue.value > 0
  ? piece(props.restLabel ?? '', props.restLabel ?? '', restValue.value, '')
  : undefined)

/** What the bar draws: the parts that are there, then the rest. */
const drawn = computed(() => pieces.value.filter(part => part.value > 0))
const isEmpty = computed(() => whole.value <= 0)
const isSkeleton = computed(() => !!props.loading && isEmpty.value)
/** What can be focused, in order: the parts, and the rest with a name. */
const reachable = computed(() => rest.value && props.restLabel
  ? [...drawn.value, rest.value]
  : drawn.value)

const legendEntries = computed(() => rest.value && props.restLabel
  ? [...pieces.value, rest.value]
  : pieces.value)

/* ── Pointing at it ── */

function point(key: string | number | null): void {
  active.value = key
}
const isDim = (key: string | number): boolean => active.value !== null && active.value !== key

/** The part that is reached with Tab. The others are reached with the arrow keys. */
const current = ref<string | number>()
const tabStop = computed(() => reachable.value.some(part => part.key === current.value)
  ? current.value
  : reachable.value[0]?.key)

const bar = useTemplateRef<HTMLElement>('bar')
function onKeydown(event: KeyboardEvent): void {
  const count = reachable.value.length
  const at = reachable.value.findIndex(part => part.key === tabStop.value)
  const forward = direction.value === 'rtl'
    ? 'ArrowLeft'
    : 'ArrowRight'
  const backward = direction.value === 'rtl'
    ? 'ArrowRight'
    : 'ArrowLeft'
  const next = {
    [forward]: Math.min(count - 1, at + 1),
    ArrowDown: Math.min(count - 1, at + 1),
    [backward]: Math.max(0, at - 1),
    ArrowUp: Math.max(0, at - 1),
    Home: 0,
    End: count - 1,
  }[event.key]
  if (next === undefined || !count)
    return
  event.preventDefault()
  current.value = reachable.value[next]!.key
  bar.value?.querySelectorAll<HTMLElement>('[data-part]')[next]?.focus()
}

/* ── Around it ── */

/** From 0 to 100: where a value is on the bar. */
function placeOf(value: number): number {
  return whole.value > 0
    ? Math.min(100, Math.max(0, value / whole.value * 100))
    : 0
}

const ticks = computed(() => {
  if (!props.ticks || isEmpty.value)
    return []
  let values: number[]
  if (Array.isArray(props.ticks)) {
    values = props.ticks
  }
  else {
    let end = 0
    values = [0]
    for (const part of drawn.value) {
      end += part.value
      values.push(end)
    }
    values.push(whole.value)
  }
  return [
    ...new Set(values),
  ].map((value) => {
    const at = placeOf(value)
    const edge = at <= 0
      ? 'start'
      : at >= 100
        ? 'end'
        : undefined
    return {
      value,
      text: write(value, 'axis'),
      edge,
      // At the ends they are flush with the bar, in either direction.
      style: edge === 'end'
        ? { insetInlineEnd: '0' }
        : { insetInlineStart: `${at}%` },
    }
  })
})

const marker = computed(() => props.marker && !isEmpty.value
  ? {
      at: placeOf(props.marker.value),
      text: props.marker.label
        ? `${props.marker.label}: ${write(props.marker.value)}`
        : write(props.marker.value),
    }
  : undefined)

function legendText(part: Piece): { value?: string, share?: string } {
  const kind = props.legendValue
  return {
    value: kind === 'value' || kind === 'both'
      ? part.text
      : undefined,
    share: kind === 'share' || kind === 'both'
      ? part.shareText
      : undefined,
  }
}
</script>

<template>
  <div
    role="group"
    :aria-label="props.label"
    :aria-busy="props.loading ? 'true' : undefined"
    :class="look.root({ class: [props.ui?.root, props.class] })"
    :data-mz-motion="motionAttr"
    :data-empty="isEmpty ? '' : undefined"
  >
    <div v-if="marker" :class="cls('markerTrack')">
      <MTooltip :text="marker.text" :delay="0" :disable-animation="props.disableAnimation" :ui="markerTooltipUi">
        <span
          tabindex="0"
          role="img"
          :aria-label="marker.text"
          :class="cls('marker')"
          :style="{ insetInlineStart: `${marker.at}%` }"
        >
          <svg viewBox="0 0 10 6" aria-hidden="true" preserveAspectRatio="none" :class="cls('markerIcon')">
            <path d="M0 0H10L5 6Z" />
          </svg>
        </span>
      </MTooltip>
    </div>

    <div v-if="isSkeleton" :class="cls('bar', undefined, RADIUS_CLASS[props.radius])">
      <MSkeleton shape="box" :radius="props.radius" :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="cls('skeleton')" />
    </div>
    <ul
      v-else
      ref="bar"
      role="list"
      :class="cls('bar', undefined, RADIUS_CLASS[props.radius])"
      @keydown="onKeydown"
      @pointerleave="point(null)"
    >
      <MTooltip
        v-for="part in drawn"
        :key="part.key"
        :delay="0"
        :disable-animation="props.disableAnimation"
        :ui="tooltipUi"
      >
        <li
          data-part
          :tabindex="tabStop === part.key ? 0 : -1"
          :class="cls('part', part.item?.ui)"
          :style="{ 'flexGrow': part.value, '--mz-series': part.css }"
          :data-active="active === part.key ? '' : undefined"
          :data-dim="isDim(part.key) ? '' : undefined"
          @pointerenter="point(part.key)"
          @focus="current = part.key; point(part.key)"
          @blur="point(null)"
        >
          <span class="sr-only">{{ part.label }}: {{ part.text }}, {{ part.shareText }}</span>
        </li>
        <template #content>
          <slot name="tooltip" :item="part.item" :label="part.label" :text="part.text" :share="part.shareText">
            <span :class="cls('tip')">
              <span :class="cls('tipSwatch')" :style="{ '--mz-series': part.css }" />
              <span :class="cls('tipLabel')">{{ part.label }}</span>
              <bdi :class="cls('tipValue')">{{ part.text }}</bdi>
              <bdi :class="cls('tipShare')">{{ part.shareText }}</bdi>
            </span>
          </slot>
        </template>
      </MTooltip>
      <!-- The rest: a part with a name, or else only the track. -->
      <MTooltip
        v-if="rest && props.restLabel"
        :delay="0"
        :disable-animation="props.disableAnimation"
        :ui="tooltipUi"
      >
        <li
          data-part
          :tabindex="tabStop === rest.key ? 0 : -1"
          :class="cls('rest')"
          :style="{ flexGrow: rest.value }"
          :data-active="active === rest.key ? '' : undefined"
          :data-dim="isDim(rest.key) ? '' : undefined"
          @pointerenter="point(rest.key)"
          @focus="current = rest.key; point(rest.key)"
          @blur="point(null)"
        >
          <span class="sr-only">{{ rest.label }}: {{ rest.text }}, {{ rest.shareText }}</span>
        </li>
        <template #content>
          <slot name="tooltip" :label="rest.label" :text="rest.text" :share="rest.shareText">
            <span :class="cls('tip')">
              <span :class="cls('tipSwatch', undefined, 'bg-surface-container-highest')" />
              <span :class="cls('tipLabel')">{{ rest.label }}</span>
              <bdi :class="cls('tipValue')">{{ rest.text }}</bdi>
              <bdi :class="cls('tipShare')">{{ rest.shareText }}</bdi>
            </span>
          </slot>
        </template>
      </MTooltip>
      <li
        v-else-if="rest || isEmpty"
        aria-hidden="true"
        :class="cls('rest')"
        :style="{ flexGrow: rest?.value ?? 1 }"
        :data-dim="active !== null ? '' : undefined"
      />
    </ul>

    <div v-if="ticks.length" aria-hidden="true" :class="cls('ticks')">
      <span
        v-for="tick in ticks"
        :key="tick.value"
        :class="cls('tick')"
        :style="tick.style"
        :data-edge="tick.edge"
      >{{ tick.text }}</span>
    </div>

    <p v-if="isEmpty && !props.loading" :class="cls('emptyText')">
      <slot name="empty">
        {{ props.emptyText }}
      </slot>
    </p>
    <!-- The bar says all of it to a screen reader. -->
    <ul v-else-if="props.legend && legendEntries.length" role="list" aria-hidden="true" :class="cls('legend')">
      <li
        v-for="part in legendEntries"
        :key="part.key"
        :class="cls('legendItem', part.item?.ui)"
        :data-dim="isDim(part.key) ? '' : undefined"
        @pointerenter="point(part.key)"
        @pointerleave="point(null)"
      >
        <span
          :class="cls('swatch', part.item?.ui, !part.css && 'bg-surface-container-highest')"
          :style="part.css ? { '--mz-series': part.css } : undefined"
        />
        <span :class="cls('legendName', part.item?.ui)">{{ part.label }}</span>
        <bdi v-if="legendText(part).value" :class="cls('legendValue', part.item?.ui)">{{ legendText(part).value }}</bdi>
        <bdi v-if="legendText(part).share" :class="cls('legendShare', part.item?.ui)">{{ legendText(part).share }}</bdi>
      </li>
    </ul>
  </div>
</template>
