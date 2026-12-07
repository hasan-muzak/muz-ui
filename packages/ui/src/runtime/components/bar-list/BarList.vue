<script setup lang="ts">
import type { RippleSlots } from '../ripple/ripple'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { BarListItem, BarListProps } from './bar-list'
import { computed, getCurrentInstance, inject } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useLinkResolver } from '../../internal/useLink'
import { withParts } from '../../utils/chart-parts'
import { metricText } from '../../utils/metric'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import { CARD } from '../card/context'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'
import MSkeleton from '../skeleton/Skeleton.vue'
import { barListMaterial } from './bar-list.material'
import { barListNormal } from './bar-list.normal'

const _props = withDefaults(defineProps<BarListProps>(), {
  color: 'primary',
  placeholderRows: 3,
  emptyText: 'No data',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A row was pressed. With a listener every row is a button. */
  select: [item: BarListItem, event: MouseEvent]
}>()
defineSlots<{
  /** Replaces the label of a row. */
  label?: (props: { item: BarListItem, index: number }) => unknown
  /** Replaces the value of a row. Receives it written as `text`. */
  value?: (props: { item: BarListItem, index: number, text: string }) => unknown
  /** Replaces `emptyText`. */
  empty?: () => unknown
}>()

/** The key of the row that is pointed at. Give an `MGeoChart` the same one and they point together. */
const active = defineModel<string | number | null>('active', { default: null })

const props = useDefaults(_props, 'MBarList')
const { motionAttr } = useMotionSetting(props)
const { locale } = useMuzContext()
const card = inject(CARD, undefined)
const recipe = useThemeRecipe({ material: barListMaterial, normal: barListNormal })
/** Every part with what `ui` adds to it. */
const ui = computed(() => withParts(recipe.value({ size: props.size ?? card?.size.value ?? 'md' }), props.ui))
/** The skeletons while loading, whose own part is `skeleton`. */
const skeletonUi = computed(() => ({
  ...forwardUi<SkeletonSlots>(props.ui, 'skeleton'),
  root: undefined,
}))

const instance = getCurrentInstance()
const linkTo = useLinkResolver()
const write = computed(() => metricText(props.format, locale.value))

const rows = computed(() => {
  const items = props.items ?? []
  const whole = props.total ?? Math.max(0, ...items.map(item => item.value))
  const isPressable = !!instance?.vnode.props?.onSelect
  return items.map((item, index) => {
    // A share is never below nothing or past the end, also when `total` is smaller than a value.
    const share = whole > 0
      ? Math.min(1, Math.max(0, item.value / whole))
      : 0
    const link = linkTo(item.to, item.href)
    return {
      item,
      index,
      key: item.key ?? item.label,
      share,
      text: write.value(item.value),
      is: link?.is ?? (isPressable
        ? 'button'
        : 'div'),
      attrs: link?.attrs ?? (isPressable
        ? { type: 'button' }
        : {}),
      pressable: !!link || isPressable,
    }
  })
})

const SKELETON_WIDTHS = [
  'w-[70%]',
  'w-[50%]',
  'w-[60%]',
  'w-[40%]',
]
/** Of the made-up bars: falling, as a real list does. */
const GHOST_SHARES = [
  'w-[80%]',
  'w-[45%]',
  'w-[25%]',
  'w-[12%]',
]
const isSkeleton = computed(() => props.loading && !rows.value.length)

function onClick(event: MouseEvent, item: BarListItem): void {
  emit('select', item, event)
}

/** Only with `v-model:active`: a list alone has no reason to mark rows that are not buttons. */
const isPointing = computed(() => 'onUpdate:active' in (instance?.vnode.props ?? {}))
function point(key: string | number | null): void {
  if (isPointing.value)
    active.value = key
}
/** The ripple of a row that can be pressed. */
const rowRippleUi = computed(() => forwardUi<RippleSlots>(props.ui, 'rowRipple'))
</script>

<template>
  <ul
    role="list"
    :class="ui.root({ class: props.class })"
    :aria-busy="props.loading ? 'true' : undefined"
    :data-mz-motion="motionAttr"
  >
    <template v-if="isSkeleton">
      <li v-for="line in props.placeholderRows" :key="line" :class="ui.row()">
        <MSkeleton :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="ui.skeleton({ class: SKELETON_WIDTHS[(line - 1) % SKELETON_WIDTHS.length] })" />
        <span :class="ui.track()" />
        <MSkeleton :disable-animation="props.disableAnimation" :ui="skeletonUi" :class="ui.skeleton({ class: 'w-6 justify-self-end' })" />
      </li>
    </template>
    <li v-else-if="!rows.length" :class="ui.empty()">
      <div v-for="line in props.placeholderRows" :key="line" aria-hidden="true" :class="ui.row()">
        <!-- A line of text high, as a real row. -->
        <span :class="ui.ghostLabel()">
          <span :class="ui.ghost({ class: SKELETON_WIDTHS[(line - 1) % SKELETON_WIDTHS.length] })" />
        </span>
        <span :class="ui.track()">
          <span :class="ui.ghost({ class: ['h-full', GHOST_SHARES[(line - 1) % GHOST_SHARES.length]] })" />
        </span>
        <span :class="ui.ghost({ class: 'w-6 justify-self-end' })" />
      </div>
      <div :class="ui.emptyLabel()">
        <span :class="ui.emptyText()">
          <slot name="empty">
            {{ props.emptyText }}
          </slot>
        </span>
      </div>
    </li>
    <li v-for="row in rows" v-else :key="row.key" :class="ui.item()">
      <component
        :is="row.is"
        v-bind="row.attrs"
        :class="ui.row()"
        :data-pressable="row.pressable ? '' : undefined"
        :data-active="active !== null && active === row.key ? '' : undefined"
        @click="row.is === 'div' ? undefined : onClick($event, row.item)"
        @pointerenter="point(row.key)"
        @pointerleave="point(null)"
        @focus="point(row.key)"
        @blur="point(null)"
      >
        <MRipple v-if="row.pressable" :disable-animation="props.disableAnimation" :ui="rowRippleUi" />
        <span :class="ui.label()">
          <MIcon v-if="row.item.icon" :name="row.item.icon" :class="ui.icon()" />
          <slot name="label" :item="row.item" :index="row.index">{{ row.item.label }}</slot>
        </span>
        <span aria-hidden="true" :class="ui.track()">
          <span :class="ui.bar({ class: [TONE_CLASS[row.item.color ?? props.color]] })" :style="{ width: `${row.share * 100}%` }" />
        </span>
        <bdi :class="ui.value()">
          <slot name="value" :item="row.item" :index="row.index" :text="row.text">{{ row.text }}</slot>
        </bdi>
      </component>
    </li>
  </ul>
</template>
