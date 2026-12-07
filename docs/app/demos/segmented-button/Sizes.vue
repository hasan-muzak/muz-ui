<script setup lang="ts">
import { ref } from 'vue'

const range = ref('7d')
const options = [
  { value: '24h', label: '24h' },
  { value: '7d', label: '7d' },
  { value: '30d', label: '30d' },
]
</script>

<template>
  <div class="grid justify-items-start gap-3">
    <MSegmentedButton v-model="range" size="xs" aria-label="Range" :options="options" />
    <MSegmentedButton v-model="range" size="sm" aria-label="Range" :options="options" />
    <MSegmentedButton v-model="range" size="md" aria-label="Range" :options="options" />
    <MSegmentedButton v-model="range" size="lg" aria-label="Range" :options="options" />
    <MSegmentedButton v-model="range" size="xl" aria-label="Range" :options="options" />
  </div>
</template>
