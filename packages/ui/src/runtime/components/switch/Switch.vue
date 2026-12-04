<script setup lang="ts">
import type { SwitchProps } from './switch'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import Choice from '../../internal/Choice.vue'
import { useChoice } from '../../internal/useChoice'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<SwitchProps>(), {
  variant: 'plain',
  track: 'inset',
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
  /** Replaces the icons on the thumb. */
  thumb?: (props: { checked: boolean }) => unknown
}>()
/** Whether it is on. */
const model = defineModel<boolean>({ default: false })

const props = useDefaults(_props, 'MSwitch')
const { animationDisabled, motionAttr } = useMotionSetting(props)

const initial = model.value

const state = useChoice({
  props,
  checked: () => model.value,
  change(checked) {
    model.value = checked
  },
  reset() {
    model.value = initial
  },
})
</script>

<template>
  <Choice
    v-bind="$attrs"
    type="switch"
    :settings="props"
    :state="state"
    :value="props.value"
    :thumb="props"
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
    <template v-if="$slots.thumb" #thumb>
      <slot name="thumb" :checked="model" />
    </template>
  </Choice>
</template>
