<script setup lang="ts">
import { ref } from 'vue'

const colors = [
  'primary',
  'error',
  'success',
  'warning',
  'info',
] as const
const outlined = ref<string[]>(['error', 'success'])
const tonal = ref<string[]>(['error', 'success'])
</script>

<template>
  <MChipGroup v-model="outlined" multiple aria-label="Outlined">
    <MChip v-for="color in colors" :key="color" :value="color" :color="color" :label="color" />
  </MChipGroup>
  <MChipGroup v-model="tonal" multiple variant="tonal" aria-label="Tonal">
    <MChip v-for="color in colors" :key="color" :value="color" :color="color" :label="color" />
  </MChipGroup>
</template>
