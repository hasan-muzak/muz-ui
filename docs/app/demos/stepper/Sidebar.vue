<script setup lang="ts">
import { ref } from 'vue'

const step = ref('role')
const steps = [
  { value: 'personal', label: 'Personal' },
  { value: 'role', label: 'Role' },
  { value: 'position', label: 'Position' },
  { value: 'summary', label: 'Summary' },
]
</script>

<template>
  <MStepper v-model="step" class="max-w-2xl" orientation="vertical" variant="tonal" complete-color="success" :steps="steps">
    <template #panel="{ step: shown }">
      <div class="rounded-lg border border-outline-variant p-6 text-sm">
        {{ shown.label }}
      </div>
    </template>
  </MStepper>
</template>
