<script setup lang="ts">
import type { ChoiceOption, ChoiceSlots, ChoiceValue } from '../choice/choice'
import type { CheckboxGroupProps } from './checkbox'
import { computed, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import ChoiceGroup from '../../internal/ChoiceGroup.vue'
import { ALL, CHECKBOX_GROUP, lookDefaults, useChoiceGroup } from '../../internal/useChoiceGroup'
import { forwardUi } from '../../utils/ui'
import MCheckbox from './Checkbox.vue'

defineOptions({ inheritAttrs: false })

// The look has no defaults here, so what is not set comes from `MCheckbox`.
const _props = withDefaults(defineProps<CheckboxGroupProps>(), {
  orientation: 'vertical',
  bordered: undefined,
  disableAnimation: undefined,
})
defineSlots<{
  /** `MCheckbox`es. Replaces `options`. */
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
/** The `value`s of the checked ones. */
const model = defineModel<ChoiceValue[]>({
  default: () => [],
})

const props = useDefaults(_props, 'MCheckboxGroup')
// The parts of each choice made from `options`, and of the one that selects all.
const optionUi = computed(() => forwardUi<ChoiceSlots>(props.ui, 'option'))
const allUi = computed(() => forwardUi<ChoiceSlots>(props.ui, 'all'))
const { motionAttr } = useMotionSetting(props)
const defaults = computed(() => lookDefaults('MCheckbox', props))
const root = useTemplateRef<InstanceType<typeof ChoiceGroup>>('root')

const { changed, isSpinning } = useChoiceGroup<ChoiceValue[]>({
  key: CHECKBOX_GROUP,
  props,
  model,
  root: () => root.value?.$el,
  needsName: false,
  has: (values, value) => values.includes(value as ChoiceValue),
  change: (values, value, checked) => checked
    ? [...values, value as ChoiceValue]
    : values.filter(item => item !== value),
  isEmpty: values => !values.length,
  isLocked: (values, value) => props.max !== undefined && values.length >= props.max && !values.includes(value as ChoiceValue),
})

/** The values "select all" is about: the rest cannot be changed. */
const selectable = computed(() => props.disabled
  ? []
  : (props.options ?? []).filter(option => !option.disabled).map(option => option.value))
const selected = computed(() => selectable.value.filter(value => model.value.includes(value)).length)
function setAll(checked: boolean): void {
  changed(ALL)
  const others = model.value.filter(value => !selectable.value.includes(value))
  model.value = checked
    ? [
        ...others,
        ...selectable.value,
      ]
    : others
}
</script>

<template>
  <ChoiceGroup
    v-bind="$attrs"
    ref="root"
    role="group"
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
      <MCheckbox
        v-if="props.selectAll && props.max === undefined"
        :label="props.selectAll"
        :ui="allUi"
        :disabled="!selectable.length"
        :loading="isSpinning(ALL)"
        :aria-disabled="props.loading ? 'true' : undefined"
        :model-value="selectable.length > 0 && selected === selectable.length"
        :indeterminate="selected > 0 && selected < selectable.length"
        @click="props.loading && $event.preventDefault()"
        @update:model-value="setAll($event as boolean)"
      />
      <MCheckbox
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
      </MCheckbox>
    </slot>
  </ChoiceGroup>
</template>
