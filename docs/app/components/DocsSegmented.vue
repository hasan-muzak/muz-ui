<script setup lang="ts" generic="T extends string | number | boolean">
/** A compact single choice: the library's segmented button with one segment per option. */
const props = withDefaults(defineProps<{
  options: readonly T[]
  label: string
  size?: 'xs' | 'sm'
}>(), { size: 'xs' })
const model = defineModel<T>()

const segments = computed(() => props.options.map(option => ({
  value: option,
  label: String(option),
})))
</script>

<template>
  <MSegmentedButton
    :model-value="model"
    :options="segments"
    :size="props.size"
    :aria-label="props.label"
    required
    :checked-icon="false"
    @update:model-value="model = $event as T"
  />
</template>
