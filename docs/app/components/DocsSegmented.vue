<script setup lang="ts" generic="T extends string | number | boolean">
/** A compact single-choice control built from library buttons. */
const props = defineProps<{ options: readonly T[], label: string }>()
const model = defineModel<T>()
</script>

<template>
  <div role="group" :aria-label="props.label" class="inline-flex flex-wrap gap-0.5 rounded-pill border border-outline-variant p-0.5">
    <MButton
      v-for="option in props.options"
      :key="String(option)"
      size="sm"
      color="secondary"
      :variant="model === option ? 'tonal' : 'text'"
      :aria-pressed="model === option"
      :ui="{ root: 'h-6 px-2.5' }"
      @click="model = option"
    >
      {{ option }}
    </MButton>
  </div>
</template>
