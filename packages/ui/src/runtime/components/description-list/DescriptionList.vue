<script setup lang="ts">
import type { CopyButtonSlots } from '../copy-button/copy-button'
import type { SkeletonSlots } from '../skeleton/skeleton'
import type { DescriptionItem, DescriptionListProps } from './description-list'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { toLength } from '../../utils/length'
import { forwardUi } from '../../utils/ui'
import MCopyButton from '../copy-button/CopyButton.vue'
import MSkeleton from '../skeleton/Skeleton.vue'
import { descriptionListMaterial } from './description-list.material'
import { descriptionListNormal } from './description-list.normal'

const _props = withDefaults(defineProps<DescriptionListProps>(), {
  items: () => [],
  orientation: 'horizontal',
  columns: 1,
  labelWidth: 160,
  size: 'md',
  emptyText: 'Not set',
  copyLabel: 'Copy',
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the value of one item, such as `#value-status`. */
  [value: `value-${string}`]: ((props: { item: DescriptionItem }) => unknown) | undefined
  /** Replaces the label of one item, such as `#label-status`. */
  [label: `label-${string}`]: ((props: { item: DescriptionItem }) => unknown) | undefined
  /** Replaces every value that has no slot of its own. */
  value?: (props: { item: DescriptionItem }) => unknown
}>()

const props = useDefaults(_props, 'MDescriptionList')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: descriptionListMaterial, normal: descriptionListNormal })
const ui = computed(() => recipe.value({
  orientation: props.orientation,
  columns: props.columns,
  size: props.size,
  divided: !!props.divided,
}))
const part = (name: keyof NonNullable<DescriptionListProps['ui']>) => props.ui?.[name]
// The parts of the copy buttons and the skeletons. Their roots are this one's `copy` and `skeleton`, given as their class.
const copyUi = computed(() => ({
  ...forwardUi<CopyButtonSlots>(props.ui, 'copy'),
  root: undefined,
}))
const skeletonUi = computed(() => ({
  ...forwardUi<SkeletonSlots>(props.ui, 'skeleton'),
  root: undefined,
}))

/** What a `span` takes, from the width at which there are that many columns. */
const SPAN = {
  2: '@xl/dl:col-span-2',
  3: '@xl/dl:col-span-2 @4xl/dl:col-span-3',
  full: 'col-span-full',
} as const
/** Skeletons of different widths, so they do not look like a column of bricks. */
const SKELETON_WIDTHS = ['w-32', 'w-24', 'w-40', 'w-20', 'w-28']

const keyOf = (item: DescriptionItem): string => item.key ?? item.label
const isEmpty = (item: DescriptionItem): boolean => item.value === null || item.value === undefined || item.value === ''
function copyValue(item: DescriptionItem): string {
  return typeof item.copy === 'string'
    ? item.copy
    : String(item.value ?? '')
}
const style = computed(() => ({
  '--mz-dl-label': toLength(props.labelWidth),
}))
</script>

<template>
  <div :class="ui.root({ class: [part('root'), props.class] })" :style="style" :data-mz-motion="motionAttr">
    <dl :class="ui.list({ class: part('list') })">
      <div
        v-for="(item, index) in props.items"
        :key="keyOf(item)"
        :class="ui.item({ class: [item.span && SPAN[item.span], part('item')] })"
      >
        <dt :class="ui.label({ class: part('label') })">
          <slot :name="`label-${keyOf(item)}`" :item="item">
            {{ item.label }}
          </slot>
        </dt>
        <dd :class="ui.value({ class: part('value') })">
          <MSkeleton
            v-if="props.loading"
            :disable-animation="animationDisabled"
            :class="ui.skeleton({ class: [SKELETON_WIDTHS[index % SKELETON_WIDTHS.length], part('skeleton')] })"
            :ui="skeletonUi"
          />
          <template v-else-if="$slots[`value-${keyOf(item)}`] || $slots.value">
            <span :class="ui.text({ class: [item.mono && 'font-mono', part('text')] })">
              <slot :name="`value-${keyOf(item)}`" :item="item">
                <slot name="value" :item="item" />
              </slot>
            </span>
          </template>
          <span v-else-if="isEmpty(item)" :class="ui.empty({ class: part('empty') })">{{ props.emptyText }}</span>
          <span v-else :class="ui.text({ class: [item.mono && 'font-mono', part('text')] })">{{ item.value }}</span>
          <MCopyButton
            v-if="item.copy && !props.loading && (typeof item.copy === 'string' || !isEmpty(item))"
            :value="copyValue(item)"
            :label="`${props.copyLabel} ${item.label}`"
            :disable-animation="animationDisabled"
            :class="ui.copy({ class: part('copy') })"
            :ui="copyUi"
          />
        </dd>
      </div>
    </dl>
  </div>
</template>
