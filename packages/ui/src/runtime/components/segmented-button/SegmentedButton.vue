<script setup lang="ts">
import type { ChoiceValue } from '../choice/choice'
import type { RippleSlots } from '../ripple/ripple'
import type { SegmentedButtonOption, SegmentedButtonProps, SegmentedButtonSegmentSlots } from './segmented-button'
import { RovingFocusGroup, RovingFocusItem } from 'reka-ui'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi, mergeUi } from '../../utils/ui'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'
import { segmentedButtonMaterial } from './segmented-button.material'
import { segmentedButtonNormal } from './segmented-button.normal'

type Model = ChoiceValue | ChoiceValue[] | undefined

const _props = withDefaults(defineProps<SegmentedButtonProps>(), {
  color: 'secondary',
  size: 'md',
  checkedIcon: 'check',
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the text of each segment. */
  optionLabel?: (props: { option: SegmentedButtonOption, index: number, selected: boolean }) => unknown
}>()
/** The `value` of the selected segment. With `multiple`, a list of them. */
const model = defineModel<Model>({ default: undefined })

const props = useDefaults(_props, 'MSegmentedButton')
const { motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: segmentedButtonMaterial, normal: segmentedButtonNormal })
const ui = computed(() => recipe.value({ variant: props.variant, size: props.size, block: props.block }))

const selected = computed<ChoiceValue[]>(() => Array.isArray(model.value)
  ? model.value
  : model.value === undefined || model.value === null
    ? []
    : [model.value])

function isSelected(option: SegmentedButtonOption): boolean {
  return selected.value.includes(option.value)
}
function isDisabled(option: SegmentedButtonOption): boolean {
  return !!(props.disabled || option.disabled)
}

function press(option: SegmentedButtonOption): void {
  if (isDisabled(option))
    return
  const on = isSelected(option)
  // With `required` the last selection stays.
  if (on && props.required && selected.value.length === 1)
    return
  if (props.multiple) {
    model.value = on
      ? selected.value.filter(value => value !== option.value)
      : [...selected.value, option.value]
  }
  else {
    model.value = on
      ? undefined
      : option.value
  }
}

/** The parts of every segment, then the option's own. */
function partsOf(option: SegmentedButtonOption): SegmentedButtonSegmentSlots | undefined {
  return mergeUi<SegmentedButtonSegmentSlots>(props.ui, option.ui)
}
function rippleOf(option: SegmentedButtonOption): RippleSlots | undefined {
  return forwardUi<RippleSlots>(partsOf(option), 'ripple')
}
/** The check mark takes the place of the icon, but not on a segment that is only an icon. */
function showsCheck(option: SegmentedButtonOption): boolean {
  return !!props.checkedIcon && isSelected(option) && (!!option.label || !option.icon)
}
</script>

<template>
  <RovingFocusGroup
    as="div"
    orientation="horizontal"
    loop
    :role="props.multiple ? 'group' : 'radiogroup'"
    :aria-disabled="props.disabled ? 'true' : undefined"
    :class="ui.root({ class: [TONE_CLASS[props.color ?? 'secondary'], props.radius && RADIUS_CLASS[props.radius], props.ui?.root, props.class] })"
    :data-mz-motion="motionAttr"
    :data-disabled="props.disabled ? '' : undefined"
  >
    <RovingFocusItem
      v-for="(option, index) in props.options"
      :key="String(option.value)"
      as-child
      :focusable="!isDisabled(option)"
      :active="isSelected(option)"
    >
      <button
        type="button"
        :class="ui.segment({ class: partsOf(option)?.segment })"
        :role="props.multiple ? undefined : 'radio'"
        :aria-checked="props.multiple ? undefined : isSelected(option)"
        :aria-pressed="props.multiple ? isSelected(option) : undefined"
        :aria-label="option.ariaLabel"
        :disabled="isDisabled(option)"
        :data-selected="isSelected(option) ? '' : undefined"
        :data-disabled="isDisabled(option) ? '' : undefined"
        @click="press(option)"
      >
        <MRipple :disable-animation="props.disableAnimation" :ui="rippleOf(option)" />
        <MIcon
          v-if="showsCheck(option)"
          :name="props.checkedIcon as string"
          :class="ui.check({ class: partsOf(option)?.check })"
        />
        <MIcon
          v-else-if="option.icon"
          :name="option.icon"
          :class="ui.icon({ class: partsOf(option)?.icon })"
        />
        <span v-if="option.label || $slots.optionLabel" :class="ui.label({ class: partsOf(option)?.label })">
          <slot name="optionLabel" :option="option" :index="index" :selected="isSelected(option)">{{ option.label }}</slot>
        </span>
      </button>
    </RovingFocusItem>
    <template v-if="props.name">
      <input
        v-for="value in selected"
        :key="String(value)"
        type="hidden"
        :name="props.name"
        :value="String(value)"
      >
    </template>
  </RovingFocusGroup>
</template>
