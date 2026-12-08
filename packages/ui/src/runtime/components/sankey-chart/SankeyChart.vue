<script setup lang="ts">
import type { ChartTooltipScope } from '../chart/chart'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { SankeyChartLink, SankeyChartNode, SankeyChartProps, SankeyChartSelection, SankeyChartSlots } from './sankey-chart'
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
import { sankeyLayout, sankeyPath } from '../../utils/sankey'
import { forwardUi } from '../../utils/ui'
import { CARD } from '../card/context'
import { chartMaterial } from '../chart/chart.material'
import { chartNormal } from '../chart/chart.normal'
import MSkeleton from '../skeleton/Skeleton.vue'
import { sankeyChartMaterial } from './sankey-chart.material'
import { sankeyChartNormal } from './sankey-chart.normal'

const _props = withDefaults(defineProps<SankeyChartProps>(), {
  linkColor: 'source',
  showValues: true,
  height: 320,
  nodeWidth: 12,
  nodeGap: 12,
  tooltip: true,
  toLabel: 'to',
  emptyText: 'No flows yet',
  emptyDescription: 'When something moves from one step to the next, its path will appear here.',
  // Would otherwise be `false` when absent.
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A node or a link was clicked, or chosen with Enter. */
  select: [selection: SankeyChartSelection]
}>()
defineSlots<{
  /** Replaces the name and value beside a node. */
  label?: (props: { node: SankeyChartNode, value: number, text: string }) => unknown
  /** Replaces what is in the tooltip. Receives `index`, `row` (the node or link), `title`, `items` and `total`. */
  tooltip?: (props: ChartTooltipScope) => unknown
  /** Replaces `emptyText` and `emptyDescription`. */
  empty?: () => unknown
}>()
/** What is pointed at: the key of a node, or `source→target` for a link. The rest steps back. */
const active = defineModel<string | number | null>('active', { default: null })

const props = useDefaults(_props, 'MSankeyChart')
const { locale } = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)
const card = inject(CARD, undefined)
const recipe = useThemeRecipe({ material: sankeyChartMaterial, normal: sankeyChartNormal })
const look = computed(() => recipe.value({
  size: props.size ?? card?.size.value ?? 'md',
  linkColor: props.linkColor,
}))
const skeletonUi = computed(() => ({
  ...forwardUi<SkeletonSlots>(props.ui, 'skeleton'),
  root: undefined,
}))
/** The tooltip is the one of the other charts, with its parts. */
const chartRecipe = useThemeRecipe({ material: chartMaterial, normal: chartNormal })
const chartUi = computed(() => withParts(chartRecipe.value({ type: 'bar', animated: !animationDisabled.value }), props.ui))

type Part = keyof SankeyChartSlots & keyof ReturnType<typeof sankeyChartMaterial>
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

/* ── Layout ── */

const plot = useTemplateRef<HTMLElement>('plot')
// Until it is measured, as wide as a usual card and as high as asked: the server's guess too.
const measured = useElementSize(plot)
const width = computed(() => measured.width.value || 640)
const height = computed(() => measured.height.value || (typeof props.height === 'number'
  ? props.height
  : 320))

const given = computed(() => new Map((props.nodes ?? []).map(node => [node.key, node])))
const layout = computed(() => sankeyLayout(props.links ?? [], {
  keys: props.nodes?.map(node => node.key),
  width: width.value,
  height: height.value,
  nodeWidth: props.nodeWidth,
  gap: props.nodeGap,
}))
const linkKey = (link: { source: string | number, target: string | number }): string => `${link.source}→${link.target}`

const nodes = computed(() => layout.value.nodes.map((box) => {
  const node = given.value.get(box.key) ?? { key: box.key }
  const isLast = box.column === layout.value.columns - 1 && layout.value.columns > 1
  const gap = 6
  return {
    box,
    node,
    key: box.key,
    name: node.label ?? String(box.key),
    css: chartColor(node.color, box.order, false),
    text: write(box.value, 'axis'),
    labelStyle: {
      top: `${(box.y + box.h / 2) / height.value * 100}%`,
      ...(isLast
        ? { right: `${(width.value - box.x + gap) / width.value * 100}%`, textAlign: 'end' as const, alignItems: 'flex-end' }
        : { left: `${(box.x + props.nodeWidth + gap) / width.value * 100}%` }),
    },
  }
}))
const nodeIndex = computed(() => new Map(nodes.value.map((entry, at) => [entry.key, at])))
const links = computed(() => layout.value.links.map((box) => {
  const link = (props.links ?? [])[box.index]!
  const ends = [nodes.value[nodeIndex.value.get(box.source.key)!]!, nodes.value[nodeIndex.value.get(box.target.key)!]!] as const
  return {
    box,
    link,
    key: linkKey(link),
    from: ends[0],
    to: ends[1],
    path: sankeyPath(box, props.nodeWidth),
    css: props.linkColor === 'target'
      ? ends[1].css
      : ends[0].css,
    share: box.source.value > 0
      ? box.value / box.source.value
      : 0,
  }
}))
const isEmpty = computed(() => !nodes.value.length)

/* ── Without links ── */

// Ids of this chart's own gradients, so that two charts on a page do not share them.
const id = useId()
const gradient = {
  fade: `${id}-fade`,
  front: `${id}-front`,
  back: `${id}-back`,
  node: `${id}-node`,
}

/** Made-up flows while it loads, between the columns of made-up nodes, in a box 100 wide and high. */
const LOADING_FLOWS = [
  [16, 22, 36, 26],
  [16, 50, 36, 56],
  [16, 78, 36, 70],
  [52, 24, 72, 30],
  [52, 52, 72, 50],
  [52, 78, 72, 76],
].map(([x0, y0, x1, y1]) => {
  const w = 9
  const xm = (x0! + x1!) / 2
  return `M${x0} ${y0! - w / 2}C${xm} ${y0! - w / 2} ${xm} ${y1! - w / 2} ${x1} ${y1! - w / 2}L${x1} ${y1! + w / 2}C${xm} ${y1! + w / 2} ${xm} ${y0! + w / 2} ${x0} ${y0! + w / 2}Z`
})

/**
 * The drawing without links, in a box 320 by 200: a source, and three ribbons that leave it
 * one above the other, turn over on the way and reach three nodes. Each is two faces: the
 * one it leaves with, and the one it shows after it turns.
 */
const ART = (() => {
  const source = { x: 14, y: 58, w: 18, h: 84 }
  const node = { x: 254, w: 54, h: 40 }
  const ends = [40, 100, 160]
  const starts = [77, 100, 123]
  const turns = [0.58, 0.72, 0.45]
  const START = 24
  const END = 30
  /** Half its width where it turns: seen from the side. */
  const PINCH = 1.5
  const x0 = source.x + source.w - 2
  const x1 = node.x + 1
  const ribbons = ends.map((y1, at) => {
    const y0 = starts[at]!
    const xp = x0 + (x1 - x0) * turns[at]!
    const yp = y0 + (y1 - y0) * 0.6
    const a = (xp - x0) / 2
    const b = (x1 - xp) / 2
    const front = `M${x0} ${y0 - START / 2}C${x0 + a} ${y0 - START / 2} ${xp - a / 4} ${yp - PINCH} ${xp} ${yp - PINCH}L${xp} ${yp + PINCH}C${xp - a / 4} ${yp + PINCH} ${x0 + a} ${y0 + START / 2} ${x0} ${y0 + START / 2}Z`
    const back = `M${xp} ${yp - PINCH}C${xp + b / 4} ${yp - PINCH} ${x1 - b} ${y1 - END / 2} ${x1} ${y1 - END / 2}L${x1} ${y1 + END / 2}C${x1 - b} ${y1 + END / 2} ${xp + b / 4} ${yp + PINCH} ${xp} ${yp + PINCH}Z`
    return { front, back }
  })
  return {
    source,
    ribbons,
    nodes: ends.map(y => ({
      x: node.x,
      y: y - node.h / 2,
      w: node.w,
      h: node.h,
    })),
  }
})()

const rootStyle = computed(() => ({
  height: toLength(props.height),
}))

/* ── Pointing at it ── */

/** Nodes first, then links: what the keys walk along. */
const count = computed(() => nodes.value.length + links.value.length)
function keyAt(at: number): string | number | undefined {
  return at < nodes.value.length
    ? nodes.value[at]?.key
    : links.value[at - nodes.value.length]?.key
}
const index = computed({
  get: () => {
    if (active.value === null)
      return null
    const node = nodes.value.findIndex(entry => entry.key === active.value)
    if (node >= 0)
      return node
    const link = links.value.findIndex(entry => entry.key === active.value)
    return link < 0
      ? null
      : nodes.value.length + link
  },
  set: (at) => {
    active.value = at === null
      ? null
      : keyAt(at) ?? null
  },
})
function scopeOf(at: number): ChartTooltipScope {
  if (at < nodes.value.length) {
    const entry = nodes.value[at]!
    return {
      index: at,
      row: entry.node as unknown as ChartTooltipScope['row'],
      title: '',
      items: [
        {
          key: String(entry.key),
          name: entry.name,
          color: entry.css,
          value: entry.box.value,
          text: write(entry.box.value, 'tooltip'),
        },
      ],
    }
  }
  const entry = links.value[at - nodes.value.length]!
  return {
    index: at,
    row: entry.link as unknown as ChartTooltipScope['row'],
    title: entry.from.name,
    items: [
      {
        key: entry.key,
        name: `${props.toLabel} ${entry.to.name}`,
        color: entry.css,
        value: entry.box.value,
        text: write(entry.box.value, 'tooltip'),
        share: entry.share,
      },
    ],
  }
}
const { isHere, pointer, current, attributes, listeners } = useChartPointer({
  plot,
  active: index,
  count: () => count.value,
  enabled: () => !isEmpty.value,
  isRound: true,
  indexAt(event) {
    const mark = (event.target as Element | null)?.closest?.('[data-index]')
    return mark && plot.value?.contains(mark)
      ? Number(mark.getAttribute('data-index'))
      : undefined
  },
  placeOf(at, event) {
    if (event?.pointerType === 'mouse')
      return { x: event.clientX, y: event.clientY }
    const box = plot.value!.getBoundingClientRect()
    const sx = box.width / width.value
    const sy = box.height / height.value
    if (at < nodes.value.length) {
      const node = nodes.value[at]!.box
      return { x: box.left + (node.x + props.nodeWidth) * sx, y: box.top + (node.y + node.h / 2) * sy }
    }
    const link = links.value[at - nodes.value.length]!.box
    return {
      x: box.left + (link.source.x + props.nodeWidth + link.target.x) / 2 * sx,
      y: box.top + ((link.sy + link.ty) / 2 + link.w / 2) * sy,
    }
  },
  spoken: (at) => {
    if (at < nodes.value.length) {
      const entry = nodes.value[at]!
      return `${entry.name}: ${write(entry.box.value, 'tooltip')}`
    }
    const entry = links.value[at - nodes.value.length]!
    return `${entry.from.name} ${props.toLabel} ${entry.to.name}: ${write(entry.box.value, 'tooltip')}, ${writeShare(entry.share)}`
  },
  choose: (at) => {
    emit('select', at < nodes.value.length
      ? { node: nodes.value[at]!.node }
      : { link: links.value[at - nodes.value.length]!.link as SankeyChartLink })
  },
})
const scope = computed(() => current.value === undefined
  ? undefined
  : scopeOf(current.value))

/** What is lit by what is pointed at: a node and its links, or a link and its nodes. */
const lit = computed(() => {
  const at = current.value
  if (at === undefined)
    return undefined
  const keys = new Set<string | number>()
  if (at < nodes.value.length) {
    const key = nodes.value[at]!.key
    keys.add(key)
    for (const entry of links.value) {
      if (entry.from.key === key || entry.to.key === key)
        keys.add(entry.key)
    }
  }
  else {
    const entry = links.value[at - nodes.value.length]!
    keys.add(entry.key).add(entry.from.key).add(entry.to.key)
  }
  return keys
})
function stateOf(key: string | number): Record<string, string | undefined> {
  return {
    'data-lit': lit.value?.has(key)
      ? ''
      : undefined,
    'data-dim': lit.value && !lit.value.has(key)
      ? ''
      : undefined,
  }
}
function swatchOf(key: string): Record<string, string> {
  return {
    '--mz-series': nodes.value.find(entry => String(entry.key) === key)?.css ?? links.value.find(entry => entry.key === key)?.css ?? '',
  }
}
</script>

<template>
  <figure
    :class="look.root({ class: [props.ui?.root, props.class] })"
    :style="rootStyle"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
    :data-empty="isEmpty && !props.loading ? '' : undefined"
  >
    <!-- While it loads: columns of made-up nodes, with faint flows between them. -->
    <div v-if="isEmpty && props.loading" aria-hidden="true" :class="cls('loading')">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" :class="cls('loadingFlows')">
        <defs>
          <linearGradient :id="gradient.fade">
            <stop offset="0" style="stop-color: var(--mz-color-on-surface); stop-opacity: 0" />
            <stop offset="0.45" style="stop-color: var(--mz-color-on-surface); stop-opacity: 0.09" />
            <stop offset="1" style="stop-color: var(--mz-color-on-surface); stop-opacity: 0" />
          </linearGradient>
        </defs>
        <path v-for="(path, at) in LOADING_FLOWS" :key="at" :d="path" :fill="`url(#${gradient.fade})`" :class="cls('loadingFlow')" />
      </svg>
      <div v-for="column in 3" :key="column" :class="cls('loadingColumn')">
        <div v-for="node in 3" :key="node" :class="cls('loadingNode')">
          <MSkeleton shape="box" animation="wave" :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="[cls('skeleton'), cls('loadingTile')]" />
          <div :class="cls('loadingLines')">
            <MSkeleton shape="box" animation="wave" :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="[cls('skeleton'), cls('loadingLine')]" />
            <MSkeleton shape="box" animation="wave" :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="[cls('skeleton'), cls('loadingLine')]" />
          </div>
        </div>
      </div>
    </div>

    <!-- Without links: a drawing of a flow, and what will be here. -->
    <div v-else-if="isEmpty" :class="cls('empty')">
      <div aria-hidden="true" :class="cls('emptyArt')">
        <svg viewBox="0 0 320 200" :class="cls('emptyDrawing')">
          <defs>
            <linearGradient :id="gradient.front">
              <stop offset="0" style="stop-color: var(--mz-color-primary); stop-opacity: 0.75" />
              <stop offset="0.55" style="stop-color: var(--mz-color-on-surface-variant); stop-opacity: 0.45" />
              <stop offset="1" style="stop-color: var(--mz-color-on-surface); stop-opacity: 0.85" />
            </linearGradient>
            <linearGradient :id="gradient.back">
              <stop offset="0" style="stop-color: var(--mz-color-on-surface); stop-opacity: 0.8" />
              <stop offset="0.35" style="stop-color: var(--mz-color-primary); stop-opacity: 0.35" />
              <stop offset="1" style="stop-color: var(--mz-color-on-surface-variant); stop-opacity: 0.3" />
            </linearGradient>
            <linearGradient :id="gradient.node" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style="stop-color: var(--mz-color-on-surface); stop-opacity: 0.3" />
              <stop offset="1" style="stop-color: var(--mz-color-on-surface); stop-opacity: 0.14" />
            </linearGradient>
          </defs>
          <g v-for="(ribbon, at) in ART.ribbons" :key="at">
            <path :d="ribbon.front" :fill="`url(#${gradient.front})`" :class="cls('emptyRibbon')" />
            <path :d="ribbon.back" :fill="`url(#${gradient.back})`" :class="cls('emptyRibbonBack')" />
          </g>
          <rect :x="ART.source.x" :y="ART.source.y" :width="ART.source.w" :height="ART.source.h" :rx="ART.source.w / 2" :class="cls('emptySource')" />
          <rect v-for="(node, at) in ART.nodes" :key="at" :x="node.x" :y="node.y" :width="node.w" :height="node.h" rx="9" :fill="`url(#${gradient.node})`" :class="cls('emptyNode')" />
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
      <svg aria-hidden="true" :viewBox="`0 0 ${width} ${height}`" preserveAspectRatio="none" :class="cls('svg')">
        <path
          v-for="(entry, at) in links"
          :key="entry.key"
          :d="entry.path"
          :data-index="nodes.length + at"
          v-bind="stateOf(entry.key)"
          :style="{ '--mz-series': entry.css }"
          :class="cls('link')"
        />
        <rect
          v-for="(entry, at) in nodes"
          :key="entry.key"
          :x="entry.box.x"
          :y="entry.box.y"
          :width="props.nodeWidth"
          :height="Math.max(1, entry.box.h)"
          :data-index="at"
          v-bind="stateOf(entry.key)"
          :style="{ '--mz-series': entry.css }"
          :class="cls('node')"
        />
      </svg>
      <div
        v-for="entry in nodes"
        :key="entry.key"
        aria-hidden="true"
        v-bind="stateOf(entry.key)"
        :class="cls('label')"
        :style="entry.labelStyle"
      >
        <slot name="label" :node="entry.node" :value="entry.box.value" :text="entry.text">
          <span :class="cls('labelName')">{{ entry.name }}</span>
          <bdi v-if="props.showValues" :class="cls('labelValue')">{{ entry.text }}</bdi>
        </slot>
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
