<script setup lang="ts">
import type { ChoiceValue } from '../choice/choice'
import type { CheckboxProps } from './checkbox'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import Choice from '../../internal/Choice.vue'
import { useChoice, useGroupOf } from '../../internal/useChoice'
import { CHECKBOX_GROUP } from '../../internal/useChoiceGroup'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<CheckboxProps>(), {
  variant: 'plain',
  color: 'primary',
  size: 'md',
  controlPosition: 'start',
  bordered: undefined,
  disableAnimation: undefined,
  // Would otherwise be `false` when absent.
  value: undefined,
})
defineSlots<{
  /** Label. */
  default?: () => unknown
  /** Replaces `sublabel`. */
  sublabel?: () => unknown
  /** Replaces `badge`, for an `MBadge` of your own. */
  badge?: () => unknown
  /** Replaces `description`. Links in it work. */
  description?: () => unknown
  /** Links and buttons below the text. They do not change the selection. */
  actions?: () => unknown
}>()
/** Whether it is checked, or a list that its `value` is added to and removed from. Not used inside a group. */
const model = defineModel<boolean | ChoiceValue[]>({ default: false })
/** Shows a dash, for "some of them". A click makes it checked. */
const indeterminate = defineModel<boolean>('indeterminate', { default: false })

const props = useDefaults(_props, 'MCheckbox')
const { animationDisabled, motionAttr } = useMotionSetting(props)

const group = useGroupOf(CHECKBOX_GROUP)
const initial = model.value

const state = useChoice({
  props,
  group,
  checked: () => group
    ? group.isChecked(props.value)
    : Array.isArray(model.value)
      ? model.value.includes(props.value as ChoiceValue)
      : !!model.value,
  indeterminate: () => indeterminate.value,
  change(checked) {
    indeterminate.value = false
    if (group)
      group.toggle(props.value, checked)
    else if (!Array.isArray(model.value))
      model.value = checked
    else if (checked)
      model.value = [...model.value, props.value as ChoiceValue]
    else
      model.value = model.value.filter(value => value !== props.value)
  },
  reset() {
    model.value = initial
  },
})
</script>

<template>
  <Choice
    v-bind="$attrs"
    type="checkbox"
    :settings="props"
    :state="state"
    :value="props.value"
    :indeterminate="indeterminate"
    :still="animationDisabled"
    :motion-attr="motionAttr"
  >
    <template v-if="$slots.default" #default>
      <slot />
    </template>
    <template v-if="$slots.sublabel" #sublabel>
      <slot name="sublabel" />
    </template>
    <template v-if="$slots.badge" #badge>
      <slot name="badge" />
    </template>
    <template v-if="$slots.description" #description>
      <slot name="description" />
    </template>
    <template v-if="$slots.actions" #actions>
      <slot name="actions" />
    </template>
  </Choice>
</template>
