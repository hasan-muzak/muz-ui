<script setup lang="ts">
import { ref } from 'vue'

const unit = ref('c')
const options = [
  { value: 'c', label: '°C' },
  { value: 'f', label: '°F' },
  { value: 'k', label: 'K' },
]
</script>

<template>
  <div class="grid justify-items-start gap-3">
    <MSegmentedButton v-model="unit" radius="none" aria-label="Unit" :options="options" />
    <MSegmentedButton v-model="unit" radius="md" aria-label="Unit" :options="options" />
    <MSegmentedButton v-model="unit" radius="full" aria-label="Unit" :options="options" />
  </div>
</template>
