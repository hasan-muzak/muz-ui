<script setup lang="ts" generic="T extends SelectValue | SelectValue[] | null">
import type { PickerModel } from '../../internal/usePicker'
import type { ComboboxProps, SelectOption, SelectValue } from '../select/select'
import { computed, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import Picker from '../../internal/Picker.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ComboboxProps>(), {
  variant: 'outlined',
  color: 'primary',
  size: 'md',
  // Would otherwise be `false` when absent.
  icon: undefined,
  closeOnSelect: undefined,
  clearLabel: 'Clear',
  removeLabel: 'Remove',
  emptyText: 'No results',
  loadingText: 'Loading…',
  filter: undefined,
  toggleLabel: 'Show options',
  addLabel: 'Add “{text}”',
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** An option was chosen, or with `multiple` taken away again. */
  select: [option: SelectOption]
  /** The clear button was pressed. */
  clear: []
}>()
defineSlots<{
  /** Replaces the label text. */
  label?: () => unknown
  /** Replaces the icon before the value. A floating label on the line then stays up. */
  leading?: () => unknown
  /** Before the arrow, in place of `trailingIcon`. Buttons in it default to a size that fits. */
  trailing?: () => unknown
  /** Replaces `description`. Links in it work. */
  description?: () => unknown
  /** Replaces the text of each option. `search` is what was typed, for `MHighlight`. */
  option?: (props: { option: SelectOption, selected: boolean, active: boolean, search: string }) => unknown
  /** Replaces `emptyText`. */
  empty?: (props: { search: string }) => unknown
  /** Stays above the options when they scroll. Buttons in it are only for the pointer: focus stays in the field. */
  header?: () => unknown
  /** Stays below the options when they scroll. */
  footer?: () => unknown
}>()
/** Value of the selected option, or the text when it is none of them. `null` when empty, and with `multiple` a list. */
const model = defineModel<T>()
/** Whether the list is shown. Works without `v-model` too. */
const open = defineModel<boolean>('open', { default: false })
/** What was typed since the field has focus. Empty again when something was chosen and when it is left. */
const search = defineModel<string>('search', { default: '' })

const props = useDefaults(_props, 'MCombobox')
const picker = useTemplateRef<{ control: HTMLElement | undefined, focus: () => void }>('picker')

defineExpose({
  /** The native element with focus. */
  input: computed(() => picker.value?.control),
  focus: () => picker.value?.focus(),
})
</script>

<template>
  <Picker
    v-bind="$attrs"
    ref="picker"
    v-model="(model as PickerModel)"
    v-model:open="open"
    v-model:search="search"
    kind="combobox"
    :settings="props"
    @select="emit('select', $event)"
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
    <template v-if="$slots.option" #option="scope">
      <slot name="option" v-bind="scope" />
    </template>
    <template v-if="$slots.empty" #empty="scope">
      <slot name="empty" v-bind="scope" />
    </template>
    <template v-if="$slots.header" #header>
      <slot name="header" />
    </template>
    <template v-if="$slots.footer" #footer>
      <slot name="footer" />
    </template>
  </Picker>
</template>
