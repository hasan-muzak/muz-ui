<script setup lang="ts">
import type { TreemapBox } from '../../utils/treemap'
import type { ChartTooltipScope } from '../chart/chart'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { TreemapItem, TreemapProps, TreemapSelection, TreemapSlots } from './treemap'
import { useElementSize } from '@vueuse/core'
import { computed, inject, useId, useTemplateRef } from 'vue'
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
import { squarify } from '../../utils/treemap'
import { forwardUi } from '../../utils/ui'
import { CARD } from '../card/context'
import { chartMaterial } from '../chart/chart.material'
import { chartNormal } from '../chart/chart.normal'
import MSkeleton from '../skeleton/Skeleton.vue'
import { treemapMaterial } from './treemap.material'
import { treemapNormal } from './treemap.normal'

const _props = withDefaults(defineProps<TreemapProps>(), {
  height: 320,
  radius: 'xs',
  showValues: true,
  tooltip: true,
  emptyText: 'Nothing to show yet',
  emptyDescription: 'Once there is something to measure, each part will be a box as large as its share.',
  // Would otherwise be `false` when absent.
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A box was clicked, or chosen with Enter. */
  select: [selection: TreemapSelection]
}>()
defineSlots<{
  /** Replaces the name and value in a box. */
  tile?: (props: { item: TreemapItem, group?: TreemapItem, value: number, text: string, share: number }) => unknown
  /** Replaces what is in the tooltip. Receives `index`, `row` (the item), `title` (its group), `items` and `total`. */
  tooltip?: (props: ChartTooltipScope) => unknown
  /** Replaces `emptyText` and `emptyDescription`. */
  empty?: () => unknown
}>()
/** The key of the box that is pointed at. The others step back. */
const active = defineModel<string | number | null>('active', { default: null })

const props = useDefaults(_props, 'MTreemap')
const { locale } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const card = inject(CARD, undefined)
const recipe = useThemeRecipe({ material: treemapMaterial, normal: treemapNormal })
const look = computed(() => recipe.value({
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

type Part = keyof TreemapSlots & keyof ReturnType<typeof treemapMaterial>
function cls(name: Part, extra?: string | false): string {
  return look.value[name]({
    class: [extra, props.ui?.[name]],
  })
}

function write(value: number, place: 'axis' | 'tooltip'): string {
  return plainSpaces(typeof props.format === 'function'
    ? props.format(value, place)
    : new Intl.NumberFormat(locale.value, props.format).format(value))
}
function writeShare(share: number): string {
  return plainSpaces(new Intl.NumberFormat(locale.value, {
    style: 'percent',
    maximumFractionDigits: share && share < 0.01
      ? 1
      : 0,
  }).format(share))
}

/** What an item adds up to: its own value, or that of its children. */
function valueOf(item: TreemapItem): number {
  return item.children?.length
    ? item.children.reduce((sum, child) => sum + valueOf(child), 0)
    : Math.max(0, Number(item.value) || 0)
}
const keyOf = (item: TreemapItem): string | number => item.key ?? item.label

/* ── Layout ── */

const plot = useTemplateRef<HTMLElement>('plot')
// Until it is measured, as wide as a usual card and as high as asked: the server's guess too.
const measured = useElementSize(plot)
const width = computed(() => measured.width.value || 640)
const plotHeight = computed(() => measured.height.value || (typeof props.height === 'number'
  ? props.height
  : 320))
/** The line with a group's name, in pixels. */
const HEADER = 22
/** A box needs this much to write its name, and this much more height for its value. */
const LABEL_ROOM = { w: 40, h: 22 }
const VALUE_ROOM = 38

function percent(box: TreemapBox, w: number, h: number): Record<string, string> {
  return {
    left: `${box.x / w * 100}%`,
    top: `${box.y / h * 100}%`,
    width: `${box.w / w * 100}%`,
    height: `${box.h / h * 100}%`,
  }
}

interface Leaf {
  index: number
  item: TreemapItem
  group?: TreemapItem
  key: string | number
  value: number
  share: number
  css: string
  style: Record<string, string>
  text: string
  hasLabel: boolean
  hasValue: boolean
}
interface Group {
  item: TreemapItem
  key: string | number
  css: string
  style: Record<string, string>
  text: string
  hasHeader: boolean
  leaves: Leaf[]
}

const layout = computed(() => {
  const items = props.data ?? []
  const values = items.map(valueOf)
  const total = values.reduce((sum, value) => sum + value, 0)
  const W = width.value
  const H = plotHeight.value
  const boxes = squarify(values, W, H)
  const groups: Group[] = []
  const leaves: Leaf[] = []
  function leaf(item: TreemapItem, value: number, css: string, box: TreemapBox, w: number, h: number, group?: TreemapItem): Leaf {
    // The boxes are in pixels, to know whether there is room to write in them.
    const across = box.w
    const down = box.h
    const made: Leaf = {
      index: leaves.length,
      item,
      group,
      key: keyOf(item),
      value,
      share: total > 0
        ? value / total
        : 0,
      css: item.color === undefined
        ? css
        : chartColor(item.color, 0, false),
      style: percent(box, w, h),
      text: write(value, 'axis'),
      hasLabel: across >= LABEL_ROOM.w && down >= LABEL_ROOM.h,
      hasValue: props.showValues && across >= LABEL_ROOM.w && down >= VALUE_ROOM,
    }
    leaves.push(made)
    return made
  }
  items.forEach((item, at) => {
    const value = values[at]!
    const box = boxes[at]!
    if (!(value > 0))
      return
    const css = chartColor(item.color, at, false)
    const children = item.children?.filter(child => valueOf(child) > 0) ?? []
    if (!children.length) {
      leaf(item, value, css, box, W, H)
      return
    }
    const hasHeader = box.w >= LABEL_ROOM.w * 1.5 && box.h >= HEADER * 2
    const bodyW = box.w
    const bodyH = Math.max(1, box.h - (hasHeader
      ? HEADER
      : 0))
    const inner = squarify(children.map(valueOf), bodyW, bodyH)
    groups.push({
      item,
      key: keyOf(item),
      css,
      style: percent(box, W, H),
      text: write(value, 'axis'),
      hasHeader,
      leaves: children.map((child, index) => leaf(child, valueOf(child), css, inner[index]!, bodyW, bodyH, item)),
    })
  })
  // Items without children stand alone, outside any group.
  const alone = leaves.filter(entry => !entry.group)
  return { groups, alone, leaves, total }
})
const leaves = computed(() => layout.value.leaves)
const isEmpty = computed(() => !(layout.value.total > 0))

/** Made-up boxes while it loads: a few large and some small, as a real treemap has. Lines in those with room. */
const ghosts = computed(() => {
  const values = [8, 5, 4, 3, 2, 2, 1.5, 1]
  const H = plotHeight.value
  const W = width.value
  return squarify(values, W, H).map(box => ({
    style: percent(box, W, H),
    hasLines: box.w >= 96 && box.h >= 56,
  }))
})

// Ids of this chart's own gradients, so that two charts on a page do not share them.
const id = useId()
const gradient = { accent: `${id}-accent`, box: `${id}-box` }
/** The drawing without items, in a box 300 by 200: boxes with a gap, the largest first. */
const ART = (() => {
  const GAP = 6
  return squarify([9, 5, 4, 3, 2.5, 1.5], 300, 200).map((box, at) => ({
    x: box.x + GAP / 2,
    y: box.y + GAP / 2,
    w: box.w - GAP,
    h: box.h - GAP,
    isAccent: at === 0,
    hasLines: box.w >= 70 && box.h >= 50,
  }))
})()

const rootStyle = computed(() => ({
  '--mz-box-radius': props.radius === 'none'
    ? '0px'
    : `var(--mz-shape-${props.radius})`,
  'height': toLength(props.height),
}))

/* ── Pointing at it ── */

const index = computed({
  get: () => {
    const at = leaves.value.findIndex(entry => entry.key === active.value)
    return at < 0
      ? null
      : at
  },
  set: (at) => {
    active.value = at === null
      ? null
      : leaves.value[at]?.key ?? null
  },
})
function scopeOf(at: number): ChartTooltipScope {
  const entry = leaves.value[at]!
  return {
    index: at,
    row: entry.item as unknown as ChartTooltipScope['row'],
    title: entry.group?.label ?? '',
    items: [
      {
        key: String(entry.key),
        name: entry.item.label,
        color: entry.css,
        value: entry.value,
        text: write(entry.value, 'tooltip'),
        share: entry.share,
      },
    ],
  }
}
const { isHere, pointer, current, attributes, listeners } = useChartPointer({
  plot,
  active: index,
  count: () => leaves.value.length,
  enabled: () => !isEmpty.value,
  isRound: true,
  indexAt(event) {
    const tile = (event.target as Element | null)?.closest?.('[data-leaf]')
    return tile && plot.value?.contains(tile)
      ? Number(tile.getAttribute('data-leaf'))
      : undefined
  },
  placeOf(at, event) {
    if (event?.pointerType === 'mouse')
      return { x: event.clientX, y: event.clientY }
    const box = plot.value!.querySelector(`[data-leaf="${at}"]`)!.getBoundingClientRect()
    return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
  },
  spoken: (at) => {
    const entry = leaves.value[at]!
    const name = entry.group
      ? `${entry.group.label}, ${entry.item.label}`
      : entry.item.label
    return `${name}: ${write(entry.value, 'tooltip')}, ${writeShare(entry.share)}`
  },
  choose: (at) => {
    const entry = leaves.value[at]!
    emit('select', { item: entry.item, group: entry.group })
  },
})
const scope = computed(() => current.value === undefined
  ? undefined
  : scopeOf(current.value))
const isDim = (at: number): boolean => current.value !== undefined && current.value !== at
const swatchOf = (key: string): Record<string, string> => ({ '--mz-series': leaves.value.find(entry => String(entry.key) === key)?.css ?? '' })
</script>

<template>
  <figure
    :class="look.root({ class: [props.ui?.root, props.class] })"
    :style="rootStyle"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
    :data-empty="isEmpty && !props.loading ? '' : undefined"
  >
    <!-- While it loads: made-up boxes, with made-up lines in those with room. -->
    <div v-if="isEmpty && props.loading" aria-hidden="true" :class="cls('loading')">
      <div v-for="(ghost, at) in ghosts" :key="at" :class="cls('loadingBox')" :style="ghost.style">
        <MSkeleton shape="box" animation="wave" :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="[cls('skeleton'), cls('loadingTile')]" />
        <div v-if="ghost.hasLines" :class="cls('loadingLines')">
          <MSkeleton shape="box" animation="wave" :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="[cls('skeleton'), cls('loadingLine')]" />
          <MSkeleton shape="box" animation="wave" :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="[cls('skeleton'), cls('loadingLine')]" />
        </div>
      </div>
    </div>

    <!-- Without items: a drawing of boxes, and what will be here. -->
    <div v-else-if="isEmpty" :class="cls('empty')">
      <div aria-hidden="true" :class="cls('emptyArt')">
        <svg viewBox="0 0 300 200" :class="cls('emptyDrawing')">
          <defs>
            <linearGradient :id="gradient.accent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" style="stop-color: var(--mz-color-primary); stop-opacity: 0.85" />
              <stop offset="1" style="stop-color: var(--mz-color-primary); stop-opacity: 0.45" />
            </linearGradient>
            <linearGradient :id="gradient.box" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style="stop-color: var(--mz-color-on-surface); stop-opacity: 0.26" />
              <stop offset="1" style="stop-color: var(--mz-color-on-surface); stop-opacity: 0.1" />
            </linearGradient>
          </defs>
          <g v-for="(box, at) in ART" :key="at">
            <rect :x="box.x" :y="box.y" :width="box.w" :height="box.h" rx="10" :fill="`url(#${box.isAccent ? gradient.accent : gradient.box})`" :class="cls(box.isAccent ? 'emptyAccent' : 'emptyBox')" />
            <template v-if="box.hasLines">
              <rect :x="box.x + 12" :y="box.y + 14" :width="Math.min(56, box.w * 0.5)" height="6" rx="3" :class="cls('emptyLine')" />
              <rect :x="box.x + 12" :y="box.y + 26" :width="Math.min(32, box.w * 0.3)" height="6" rx="3" :class="cls('emptyLine')" />
            </template>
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

    <div
      v-else
      ref="plot"
      :class="cls('plot')"
      :aria-label="props.label"
      v-bind="attributes"
      v-on="listeners"
    >
      <template v-for="entry in layout.alone" :key="entry.key">
        <div
          :data-leaf="entry.index"
          :data-active="current === entry.index ? '' : undefined"
          :data-dim="isDim(entry.index) ? '' : undefined"
          :class="cls('tile')"
          :style="{ ...entry.style, '--mz-series': entry.css }"
        >
          <div :class="cls('tileBox')">
            <slot name="tile" :item="entry.item" :value="entry.value" :text="entry.text" :share="entry.share">
              <span v-if="entry.hasLabel" :class="cls('tileLabel')">{{ entry.item.label }}</span>
              <bdi v-if="entry.hasValue" :class="cls('tileValue')">{{ entry.text }}</bdi>
            </slot>
          </div>
        </div>
      </template>
      <div
        v-for="group in layout.groups"
        :key="group.key"
        :class="cls('group')"
        :style="{ ...group.style, '--mz-series': group.css }"
      >
        <div v-if="group.hasHeader" :class="cls('groupHeader')">
          <span :class="cls('groupLabel')">{{ group.item.label }}</span>
          <bdi v-if="props.showValues" :class="cls('groupValue')">{{ group.text }}</bdi>
        </div>
        <div :class="cls('groupBody')">
          <div
            v-for="entry in group.leaves"
            :key="entry.key"
            :data-leaf="entry.index"
            :data-active="current === entry.index ? '' : undefined"
            :data-dim="isDim(entry.index) ? '' : undefined"
            :class="cls('tile')"
            :style="{ ...entry.style, '--mz-series': entry.css }"
          >
            <div :class="cls('tileBox')">
              <slot name="tile" :item="entry.item" :group="group.item" :value="entry.value" :text="entry.text" :share="entry.share">
                <span v-if="entry.hasLabel" :class="cls('tileLabel')">{{ entry.item.label }}</span>
                <bdi v-if="entry.hasValue" :class="cls('tileValue')">{{ entry.text }}</bdi>
              </slot>
            </div>
          </div>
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
      :share="writeShare"
    >
      <slot v-if="$slots.tooltip" name="tooltip" v-bind="scope" />
    </ChartTooltip>
  </figure>
</template>
