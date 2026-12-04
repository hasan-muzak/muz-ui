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
  <div class="grid w-full max-w-2xl gap-8">
    <MStepper v-model="step" :steps="steps" />
    <MStepper v-model="step" stacked :steps="steps" />
    <MStepper v-model="step" variant="arrow" complete-color="success" :steps="steps" />
    <MStepper v-model="step" variant="tonal" :steps="steps" />
  </div>
</template>
