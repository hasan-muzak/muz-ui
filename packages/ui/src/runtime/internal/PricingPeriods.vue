<script setup lang="ts">
import type { PricingPeriod } from '../components/pricing/pricing'
import { useId } from 'vue'

/**
 * The switch of periods: native radio buttons, so it is a radio group for screen readers, works
 * with the arrow keys, and shows a press before the page has hydrated.
 */
const props = defineProps<{
  periods: PricingPeriod[]
  modelValue: string
  label: string
  /** The badge of each period, already written. */
  badges: (string | undefined)[]
  classes: { switch: string, option: string, badge: string }
}>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const name = useId()
</script>

<template>
  <fieldset :class="props.classes.switch">
    <legend class="sr-only">
      {{ props.label }}
    </legend>
    <label v-for="(period, index) in props.periods" :key="period.value" :class="props.classes.option">
      <input
        type="radio"
        class="sr-only"
        :name="name"
        :value="period.value"
        :checked="period.value === props.modelValue"
        @change="emit('update:modelValue', period.value)"
      >
      <span>{{ period.label }}</span>
      <span v-if="props.badges[index]" :class="props.classes.badge">{{ props.badges[index] }}</span>
    </label>
  </fieldset>
</template>
