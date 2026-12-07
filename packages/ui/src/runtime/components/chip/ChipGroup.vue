<script setup lang="ts">
import type { ChoiceValue } from '../choice/choice'
import type { ChipGroupProps, ChipOption, ChipSlots } from './chip'
import { computed, provide, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import ChoiceGroup from '../../internal/ChoiceGroup.vue'
import { CHIP_GROUP, CHIP_GROUP_KIND, lookDefaults, useChoiceGroup } from '../../internal/useChoiceGroup'
import { forwardUi } from '../../utils/ui'
import { CHIP_UI } from './chip'
import MChip from './Chip.vue'

type Model = ChoiceValue | ChoiceValue[] | undefined

defineOptions({ inheritAttrs: false })

// The look has no defaults here, so what is not set comes from `MChip`.
const _props = withDefaults(defineProps<ChipGroupProps>(), {
  layout: 'wrap',
  checkedIcon: undefined,
  disableAnimation: undefined,
})
defineSlots<{
  /** `MChip`s with a `value`. Replaces `options`. */
  default?: () => unknown
  /** Replaces the group's `label`. */
  label?: () => unknown
  /** Replaces the group's `description`. */
  description?: () => unknown
  /** With `options`: replaces the text of each chip. */
  optionLabel?: (props: { option: ChipOption, index: number }) => unknown
  /** With `options`: goes after the text of each chip. */
  optionTrailing?: (props: { option: ChipOption, index: number }) => unknown
}>()
/** The `value` of the selected chip. With `multiple`, a list of them. */
const model = defineModel<Model>({ default: undefined })

const props = useDefaults(_props, 'MChipGroup')
const { motionAttr } = useMotionSetting(props)
const defaults = computed(() => lookDefaults('MChip', props, [
  'variant',
  'color',
  'size',
  'radius',
  'checkedIcon',
]))
const root = useTemplateRef<InstanceType<typeof ChoiceGroup>>('root')

function list(selected: Model): ChoiceValue[] {
  return Array.isArray(selected)
    ? selected
    : selected === undefined || selected === null
      ? []
      : [selected]
}

// Every chip in it, also those of the default slot, takes the `chip*` parts first.
provide(CHIP_UI, computed(() => forwardUi<ChipSlots>(props.ui, 'chip')))
provide(CHIP_GROUP_KIND, {
  multiple: () => !!props.multiple,
  clearable: () => !props.required,
})
useChoiceGroup<Model>({
  key: CHIP_GROUP,
  props,
  model,
  root: () => root.value?.$el,
  needsName: true,
  has: (selected, value) => list(selected).includes(value as ChoiceValue),
  change(selected, value, checked) {
    const others = list(selected).filter(item => item !== value)
    if (props.multiple) {
      return checked
        ? [...others, value as ChoiceValue]
        : others
    }
    return checked
      ? value
      : undefined
  },
  isEmpty: selected => !list(selected).length,
  isLocked: (selected, value) => !!props.multiple && props.max !== undefined && list(selected).length >= props.max && !list(selected).includes(value as ChoiceValue),
})

/** The browser is content with a part of the focused chip. */
function reveal(event: FocusEvent): void {
  if (props.layout === 'scroll')
    (event.target as Element).scrollIntoView({ block: 'nearest', inline: 'nearest' })
}
</script>

<template>
  <ChoiceGroup
    v-bind="$attrs"
    ref="root"
    :role="props.multiple ? 'group' : 'radiogroup'"
    :settings="props"
    :chips="props.layout ?? 'wrap'"
    :defaults="defaults"
    :motion-attr="motionAttr"
    @focusin="reveal"
  >
    <template v-if="$slots.label" #label>
      <slot name="label" />
    </template>
    <template v-if="$slots.description" #description>
      <slot name="description" />
    </template>
    <slot>
      <MChip
        v-for="(option, index) in props.options"
        :key="String(option.value)"
        :value="option.value"
        :label="option.label"
        :icon="option.icon"
        :avatar="option.avatar"
        :loading="option.loading"
        :disabled="option.disabled"
        :ui="option.ui"
      >
        <template v-if="$slots.optionLabel" #default>
          <slot name="optionLabel" :option="option" :index="index" />
        </template>
        <template v-if="$slots.optionTrailing" #trailing>
          <slot name="optionTrailing" :option="option" :index="index" />
        </template>
      </MChip>
    </slot>
  </ChoiceGroup>
</template>
