<script setup lang="ts">
import type { ChoiceValue } from '../choice/choice'
import type { RadioProps } from './radio'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import Choice from '../../internal/Choice.vue'
import { useChoice, useGroupOf } from '../../internal/useChoice'
import { RADIO_GROUP } from '../../internal/useChoiceGroup'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<RadioProps>(), {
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
/** The selected `value`. Not used inside a group. */
const model = defineModel<ChoiceValue | undefined>({ default: undefined })

const props = useDefaults(_props, 'MRadio')
const { animationDisabled, motionAttr } = useMotionSetting(props)

const group = useGroupOf(RADIO_GROUP)
const initial = model.value

const state = useChoice({
  props,
  group,
  checked: () => group
    ? group.isChecked(props.value)
    : model.value !== undefined && model.value === props.value,
  change(checked) {
    if (group)
      group.toggle(props.value, checked)
    else if (checked)
      model.value = props.value
  },
  reset() {
    model.value = initial
  },
})
</script>

<template>
  <Choice
    v-bind="$attrs"
    type="radio"
    :settings="props"
    :state="state"
    :value="props.value"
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
