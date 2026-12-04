<script setup lang="ts">
import type { DividerProps } from './divider'
import { computed, inject } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { LIST } from '../list/context'
import { dividerMaterial } from './divider.material'
import { dividerNormal } from './divider.normal'

const _props = withDefaults(defineProps<DividerProps>(), {
  orientation: 'horizontal',
  align: 'center',
})
const slots = defineSlots<{
  /** Replaces `label`. */
  default?: () => unknown
}>()

const props = useDefaults(_props, 'MDivider')
/** In a list it has to be one of its items. */
const list = inject(LIST, undefined)

const recipe = useThemeRecipe({ material: dividerMaterial, normal: dividerNormal })
const labelled = computed(() => !!(slots.default || props.label))
const ui = computed(() => recipe.value({
  orientation: props.orientation,
  align: props.align,
  labelled: labelled.value,
  inList: !!list,
}))
</script>

<template>
  <component
    :is="list?.kind === 'list' ? 'li' : 'div'"
    role="separator"
    :aria-orientation="props.orientation === 'vertical' ? 'vertical' : undefined"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    :style="props.opacity === undefined ? undefined : { '--mz-divider-opacity': props.opacity }"
  >
    <span v-if="labelled" :class="ui.label({ class: props.ui?.label })"><slot>{{ props.label }}</slot></span>
  </component>
</template>
