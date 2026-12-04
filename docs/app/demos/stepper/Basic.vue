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
  <MStepper v-model="step" class="max-w-xl" :steps="steps" />
</template>
