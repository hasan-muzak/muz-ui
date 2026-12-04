<script setup lang="ts" generic="T extends ListValue | ListValue[]">
import type { ListGroupProps, ListValue } from './list'
import { computed, provide, useId } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { LIST, provideSelection, useList } from './context'
import { listMaterial } from './list.material'
import { listNormal } from './list.normal'
import ListEntries from './ListEntries'

const _props = withDefaults(defineProps<ListGroupProps>(), { disableAnimation: undefined })
defineSlots<{
  /** `MListItem`s. Replaces `items`. */
  default?: () => unknown
  /** Replaces the heading. */
  label?: () => unknown
}>()
/** Value of the selected item, or a list of values with `multiple`. */
const model = defineModel<T>()

const props = useDefaults(_props, 'MListGroup')
const list = useList('MListGroup')
const isList = list.kind === 'list'
const id = useId()
const { motionAttr } = useMotionSetting(props)
provide(LIST, {
  ...list,
  still: computed(() => props.disableAnimation ?? list.still.value),
})
provideSelection(model, () => props.multiple)

const recipe = useThemeRecipe({ material: listMaterial, normal: listNormal })
const ui = computed(() => recipe.value({
  variant: list.look.value.variant,
  size: list.look.value.size,
  rail: list.rail.value,
  kind: list.kind,
}))
</script>

<template>
  <component :is="isList ? 'li' : 'div'" :class="ui.group({ class: [props.ui?.root, props.class] })" :data-mz-motion="motionAttr">
    <div v-if="$slots.label || props.label" :id="id" :class="ui.groupLabel({ class: props.ui?.label })">
      <slot name="label">
        {{ props.label }}
      </slot>
    </div>
    <component
      :is="isList ? 'ul' : 'div'"
      :role="isList ? 'list' : 'group'"
      :aria-labelledby="$slots.label || props.label ? id : undefined"
      :class="ui.groupItems({ class: props.ui?.items })"
    >
      <slot>
        <ListEntries :items="props.items" />
      </slot>
    </component>
  </component>
</template>
