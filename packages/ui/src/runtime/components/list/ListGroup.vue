<script setup lang="ts" generic="T extends ListValue | ListValue[]">
import type { ListGroupProps, ListValue } from './list'
import { createReusableTemplate } from '@vueuse/core'
import { CollapsibleContent, CollapsibleRoot, CollapsibleTrigger } from 'reka-ui'
import { computed, inject, provide, useId } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { mergeUi } from '../../utils/ui'
import MIcon from '../icon/Icon.vue'
import { containsActive, LIST, LIST_SELECTION, provideSelection, useList } from './context'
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
/** With `collapsible`: its rows are shown. Works without `v-model:open` too. */
const open = defineModel<boolean>('open', { default: true })

const props = useDefaults(_props, 'MListGroup')
const list = useList('MListGroup')
/** What the list gives every group (`groupTitle` and so on), then its own `ui`. */
const parts = computed(() => mergeUi(list.ui?.value.group, props.ui))
const isList = list.kind === 'list'
const id = useId()
const { motionAttr } = useMotionSetting(props)
provide(LIST, {
  ...list,
  still: computed(() => props.disableAnimation ?? list.still.value),
})
const outer = inject(LIST_SELECTION, undefined)
provideSelection(model, () => props.multiple)

const [DefineRows, Rows] = createReusableTemplate()
/** In a rail the heading is a line, and in a menu there is nothing to fold. */
const folds = computed(() => !!props.collapsible && isList && !list.rail.value)
// The current page is not hidden at first.
if (props.collapsible && !open.value && containsActive(props.items, outer))
  open.value = true

const recipe = useThemeRecipe({ material: listMaterial, normal: listNormal })
const ui = computed(() => recipe.value({
  variant: list.look.value.variant,
  size: list.look.value.size,
  rail: list.rail.value,
  kind: list.kind,
}))
</script>

<template>
  <component
    :is="folds ? CollapsibleRoot : isList ? 'li' : 'div'"
    v-bind="folds ? { 'as': 'li', 'unmountOnHide': false, 'open': open, 'onUpdate:open': (value: boolean) => { open = value } } : {}"
    :class="ui.group({ class: [folds && 'group/fold', parts?.root, props.class] })"
    :data-mz-motion="motionAttr"
  >
    <CollapsibleTrigger v-if="folds && ($slots.label || props.label)" :id="id" :class="ui.groupLabel({ class: [ui.groupToggle(), parts?.label] })">
      <slot name="label">
        {{ props.label }}
      </slot>
      <MIcon name="arrow_drop_down" :class="ui.groupArrow({ class: parts?.arrow })" />
    </CollapsibleTrigger>
    <div v-else-if="$slots.label || props.label" :id="id" :class="ui.groupLabel({ class: parts?.label })">
      <slot name="label">
        {{ props.label }}
      </slot>
    </div>
    <DefineRows>
      <component
        :is="isList ? 'ul' : 'div'"
        :role="isList ? 'list' : 'group'"
        :aria-labelledby="$slots.label || props.label ? id : undefined"
        :class="ui.groupItems({ class: parts?.items })"
      >
        <slot>
          <ListEntries :items="props.items" />
        </slot>
      </component>
    </DefineRows>
    <CollapsibleContent v-if="folds" :class="ui.panel({ animated: !list.still.value, class: parts?.panel })">
      <Rows />
    </CollapsibleContent>
    <Rows v-else />
  </component>
</template>
