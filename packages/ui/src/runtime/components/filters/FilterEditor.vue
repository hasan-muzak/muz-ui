<script setup lang="ts">
import type { DateRange } from '../../utils/date'
import type { ChoiceGroupSlots, ChoiceSlots } from '../choice/choice'
import type { DateFieldSlots } from '../date-field/date-field'
import type { FieldSlots } from '../field/field'
import type { NumberFieldSlots } from '../number-field/number-field'
import type { SelectSlots } from '../select/select'
import type { FilterDefinition, FilterEditorSlots, FilterOptionValue, NumberRange } from './filters'
import { computed } from 'vue'
import { filterOptions } from '../../utils/filters'
import { tv } from '../../utils/tv'
import { forwardUi } from '../../utils/ui'
import MAutocomplete from '../autocomplete/Autocomplete.vue'
import MCheckboxGroup from '../checkbox/CheckboxGroup.vue'
import MDateRangeField from '../date-field/DateRangeField.vue'
import MNumberField from '../number-field/NumberField.vue'
import MRadioGroup from '../radio/RadioGroup.vue'
import MSelect from '../select/Select.vue'
import MSwitch from '../switch/Switch.vue'
import MTextField from '../text-field/TextField.vue'

/**
 * The control of one filter, the same in the panel and in the popover of its tag. It shows
 * what is chosen and says what changes; it keeps nothing of its own.
 */
const props = defineProps<{
  definition: FilterDefinition
  value: unknown
  rangeLabels: [string, string]
  disabled?: boolean
  disableAnimation?: boolean
  /** Extra classes per part. */
  ui?: FilterEditorSlots
}>()
const emit = defineEmits<{
  update: [value: unknown]
}>()

const recipe = tv({
  slots: {
    // The two fields of a number range, side by side.
    range: 'grid grid-cols-2 gap-2',
  },
})
const parts = recipe()
const radioUi = computed(() => forwardUi<ChoiceGroupSlots>(props.ui, 'radio'))
const checkboxUi = computed(() => forwardUi<ChoiceGroupSlots>(props.ui, 'checkbox'))
const selectUi = computed(() => forwardUi<SelectSlots>(props.ui, 'select'))
const searchUi = computed(() => forwardUi<SelectSlots>(props.ui, 'search'))
const datesUi = computed(() => forwardUi<DateFieldSlots>(props.ui, 'dates'))
const minUi = computed(() => forwardUi<NumberFieldSlots>(props.ui, 'min'))
const maxUi = computed(() => forwardUi<NumberFieldSlots>(props.ui, 'max'))
const switchUi = computed(() => forwardUi<ChoiceSlots>(props.ui, 'switch'))
const textUi = computed(() => forwardUi<FieldSlots>(props.ui, 'text'))

/** A few options are all in sight; more go in a list to search. */
const SHORT = 8

const options = computed(() => filterOptions(props.definition))
/** A count beside each option; none left means it cannot be chosen. */
const choices = computed(() => options.value.map(option => ({
  value: option.value,
  label: option.label ?? String(option.value),
  badge: option.count === undefined
    ? undefined
    : option.count.toLocaleString(),
  disabled: option.disabled || option.count === 0,
})))
const entries = computed(() => options.value.map(option => ({
  value: option.value,
  label: option.label ?? String(option.value),
  trailing: option.count?.toLocaleString(),
  disabled: option.disabled || option.count === 0,
})))
/** `list`, `select` or `search`: what the definition says, or what suits the number of options. */
const control = computed(() => props.definition.control ?? (options.value.length <= SHORT
  ? 'list'
  : 'search'))
const isMultiple = computed(() => props.definition.type === 'multiselect')

const one = computed(() => props.value as FilterOptionValue | undefined)
const many = computed(() => (props.value ?? []) as FilterOptionValue[])
const picked = computed(() => (props.value ?? (props.definition.type === 'multiselect'
  ? []
  : null)) as any)
const days = computed(() => (props.value ?? null) as DateRange | null)
const words = computed(() => (props.value ?? '') as string)
const range = computed(() => (props.value ?? {}) as NumberRange)
function setRange(end: 'min' | 'max', value: number | null | undefined): void {
  emit('update', { ...range.value, [end]: value ?? null })
}
</script>

<template>
  <MRadioGroup
    v-if="props.definition.type === 'select' && control === 'list'"
    :model-value="one"
    :options="choices"
    size="sm"
    :aria-label="props.definition.label"
    :disabled="props.disabled"
    :disable-animation="props.disableAnimation"
    :ui="radioUi"
    @update:model-value="emit('update', $event)"
  />
  <MCheckboxGroup
    v-else-if="props.definition.type === 'multiselect' && control === 'list'"
    :model-value="many"
    :options="choices"
    size="sm"
    :aria-label="props.definition.label"
    :disabled="props.disabled"
    :disable-animation="props.disableAnimation"
    :ui="checkboxUi"
    @update:model-value="emit('update', $event)"
  />
  <MSelect
    v-else-if="(props.definition.type === 'select' || isMultiple) && control === 'select'"
    :model-value="picked"
    :options="entries"
    :multiple="isMultiple"
    :placeholder="props.definition.placeholder"
    :aria-label="props.definition.label"
    :disabled="props.disabled"
    :disable-animation="props.disableAnimation"
    clearable
    :ui="selectUi"
    @update:model-value="emit('update', $event)"
  />
  <MAutocomplete
    v-else-if="props.definition.type === 'select' || isMultiple"
    :model-value="picked"
    :options="entries"
    :multiple="isMultiple"
    :placeholder="props.definition.placeholder"
    :aria-label="props.definition.label"
    :disabled="props.disabled"
    :disable-animation="props.disableAnimation"
    clearable
    :ui="searchUi"
    @update:model-value="emit('update', $event)"
  />
  <MDateRangeField
    v-else-if="props.definition.type === 'daterange'"
    :model-value="days"
    :aria-label="props.definition.label"
    :disabled="props.disabled"
    :disable-animation="props.disableAnimation"
    clearable
    :ui="datesUi"
    @update:model-value="emit('update', $event ?? undefined)"
  />
  <div v-else-if="props.definition.type === 'numberrange'" :class="parts.range({ class: props.ui?.range })">
    <MNumberField
      :model-value="range.min ?? null"
      :label="props.rangeLabels[0]"
      :prefix="props.definition.prefix"
      :suffix="props.definition.suffix"
      :min="props.definition.min"
      :max="props.definition.max"
      :step="props.definition.step"
      :disabled="props.disabled"
      :disable-animation="props.disableAnimation"
      :ui="minUi"
      @update:model-value="setRange('min', $event)"
    />
    <MNumberField
      :model-value="range.max ?? null"
      :label="props.rangeLabels[1]"
      :prefix="props.definition.prefix"
      :suffix="props.definition.suffix"
      :min="props.definition.min"
      :max="props.definition.max"
      :step="props.definition.step"
      :disabled="props.disabled"
      :disable-animation="props.disableAnimation"
      :ui="maxUi"
      @update:model-value="setRange('max', $event)"
    />
  </div>
  <MSwitch
    v-else-if="props.definition.type === 'boolean'"
    :model-value="props.value === true"
    :label="props.definition.placeholder ?? props.definition.label"
    :disabled="props.disabled"
    :disable-animation="props.disableAnimation"
    :ui="switchUi"
    @update:model-value="emit('update', $event || undefined)"
  />
  <MTextField
    v-else-if="props.definition.type === 'text'"
    :model-value="words"
    :placeholder="props.definition.placeholder"
    :aria-label="props.definition.label"
    :disabled="props.disabled"
    :disable-animation="props.disableAnimation"
    clearable
    :ui="textUi"
    @update:model-value="emit('update', $event || undefined)"
  />
</template>
