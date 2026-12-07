<script setup lang="ts">
import { ref } from 'vue'

const steps = ref([
  { id: 1, title: 'Write the brief' },
  { id: 2, title: 'Sketch the screens' },
  { id: 3, title: 'Build the prototype' },
  { id: 4, title: 'Test with five people' },
  { id: 5, title: 'Ship it' },
])
</script>

<template>
  <div class="flex max-w-sm flex-col gap-3">
    <MSortableList v-model="steps" label="Steps" />
    <p class="text-sm text-on-surface-variant">
      {{ steps.map(step => step.id).join(' → ') }}
    </p>
  </div>
</template>
