<script setup lang="ts">
import type { ChoiceOption, ChoiceSlots, ChoiceValue } from '../choice/choice'
import type { RadioGroupProps } from './radio'
import { computed, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import ChoiceGroup from '../../internal/ChoiceGroup.vue'
import { lookDefaults, RADIO_GROUP, useChoiceGroup } from '../../internal/useChoiceGroup'
import { forwardUi } from '../../utils/ui'
import MRadio from './Radio.vue'

defineOptions({ inheritAttrs: false })

// The look has no defaults here, so what is not set comes from `MRadio`.
const _props = withDefaults(defineProps<RadioGroupProps>(), {
  orientation: 'vertical',
  bordered: undefined,
  disableAnimation: undefined,
})
defineSlots<{
  /** `MRadio`s. Replaces `options`. */
  default?: () => unknown
  /** Replaces the group's `label`. */
  label?: () => unknown
  /** Replaces the group's `description`. */
  description?: () => unknown
  /** With `options`: replaces each label. */
  optionLabel?: (props: { option: ChoiceOption, index: number }) => unknown
  /** With `options`: replaces each badge. */
  optionBadge?: (props: { option: ChoiceOption, index: number }) => unknown
  /** With `options`: replaces each description. */
  optionDescription?: (props: { option: ChoiceOption, index: number }) => unknown
  /** With `options`: links and buttons below each text. */
  optionActions?: (props: { option: ChoiceOption, index: number }) => unknown
}>()
/** The `value` of the selected one. */
const model = defineModel<ChoiceValue | undefined>({ default: undefined })

const props = useDefaults(_props, 'MRadioGroup')
// The parts of each choice made from `options`.
const optionUi = computed(() => forwardUi<ChoiceSlots>(props.ui, 'option'))
const { motionAttr } = useMotionSetting(props)
const defaults = computed(() => lookDefaults('MRadio', props))
const root = useTemplateRef<InstanceType<typeof ChoiceGroup>>('root')

useChoiceGroup<ChoiceValue | undefined>({
  key: RADIO_GROUP,
  props,
  model,
  root: () => root.value?.$el,
  needsName: true,
  has: (selected, value) => selected !== undefined && selected === value,
  change: (selected, value, checked) => checked
    ? value
    : selected,
  isEmpty: selected => selected === undefined,
})
</script>

<template>
  <ChoiceGroup
    v-bind="$attrs"
    ref="root"
    role="radiogroup"
    :settings="props"
    :defaults="defaults"
    :motion-attr="motionAttr"
  >
    <template v-if="$slots.label" #label>
      <slot name="label" />
    </template>
    <template v-if="$slots.description" #description>
      <slot name="description" />
    </template>
    <slot>
      <MRadio
        v-for="(option, index) in props.options"
        :key="String(option.value)"
        :ui="optionUi"
        :value="option.value"
        :label="option.label"
        :sublabel="option.sublabel"
        :badge="option.badge"
        :description="option.description"
        :icon="option.icon"
        :loading="option.loading"
        :disabled="option.disabled"
      >
        <template v-if="$slots.optionLabel" #default>
          <slot name="optionLabel" :option="option" :index="index" />
        </template>
        <template v-if="$slots.optionBadge" #badge>
          <slot name="optionBadge" :option="option" :index="index" />
        </template>
        <template v-if="$slots.optionDescription" #description>
          <slot name="optionDescription" :option="option" :index="index" />
        </template>
        <template v-if="$slots.optionActions" #actions>
          <slot name="optionActions" :option="option" :index="index" />
        </template>
      </MRadio>
    </slot>
  </ChoiceGroup>
</template>
