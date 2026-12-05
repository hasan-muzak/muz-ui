<script setup lang="ts">
import type { DateFooter } from '../date-field/date-field'
import type { TimeFieldProps } from './time-field'
import { computed, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import DateInput from '../../internal/DateInput.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TimeFieldProps>(), {
  variant: 'outlined',
  color: 'primary',
  size: 'md',
  clock: 'columns',
  picker: true,
  pickerLabel: 'Choose a time',
  clearLabel: 'Clear',
  cancelLabel: 'Cancel',
  applyLabel: 'Apply',
  // Would otherwise be `false` when absent.
  icon: undefined,
  hour12: undefined,
  openOnPress: undefined,
  confirm: undefined,
  summary: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** The panel closed with something chosen, also when it is what was there. */
  select: [value: string | null]
  /** The clear button was pressed. */
  clear: []
}>()
defineSlots<{
  /** Replaces the label text. */
  label?: () => unknown
  /** Replaces the icon before the text. A floating label on the line then stays up. */
  leading?: () => unknown
  /** Before the button that opens the panel, in place of `trailingIcon`. Buttons in it default to a size that fits. */
  trailing?: () => unknown
  /** Replaces `description`. Links in it work. */
  description?: () => unknown
  /** Everything at the bottom of the panel. Receives `value`, `text`, `changed`, `apply`, `cancel` and `clear`. */
  footer?: (props: DateFooter<string | null>) => unknown
  /** Replaces the text of `summary`. Receives the same. */
  summary?: (props: DateFooter<string | null>) => unknown
  /** Replaces the buttons of `confirm`. Receives the same. */
  actions?: (props: DateFooter<string | null>) => unknown
}>()
/** `14:30`, with `seconds` `14:30:00`. `null` while it is empty or something is missing. */
const model = defineModel<string | null>()
/** Whether the panel is shown. Works without `v-model` too. */
const open = defineModel<boolean>('open', { default: false })

const props = useDefaults(_props, 'MTimeField')
const field = useTemplateRef<{ inputs: (HTMLInputElement | undefined)[], focus: () => void }>('field')

defineExpose({
  /** The native input. */
  input: computed(() => field.value?.inputs[0]),
  focus: () => field.value?.focus(),
})
</script>

<template>
  <DateInput
    v-bind="$attrs"
    ref="field"
    v-model="model"
    v-model:open="open"
    kind="time"
    :settings="props"
    @select="emit('select', $event as string | null)"
    @clear="emit('clear')"
  >
    <template v-if="$slots.label" #label>
      <slot name="label" />
    </template>
    <template v-if="$slots.leading" #leading>
      <slot name="leading" />
    </template>
    <template v-if="$slots.trailing" #trailing>
      <slot name="trailing" />
    </template>
    <template v-if="$slots.description" #description>
      <slot name="description" />
    </template>
    <template v-if="$slots.footer" #footer="scope">
      <slot name="footer" v-bind="scope" />
    </template>
    <template v-if="$slots.summary" #summary="scope">
      <slot name="summary" v-bind="scope" />
    </template>
    <template v-if="$slots.actions" #actions="scope">
      <slot name="actions" v-bind="scope" />
    </template>
  </DateInput>
</template>
