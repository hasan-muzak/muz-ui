<script setup lang="ts">
import { ref } from 'vue'

const value = ref(40)
const range = ref<[number, number]>([20, 60])
</script>

<template>
  <div class="flex gap-12">
    <MSlider v-model="value" orientation="vertical" aria-label="Level" />
    <MSlider v-model="value" orientation="vertical" variant="bar" aria-label="Level" />
    <MSlider v-model="range" orientation="vertical" aria-label="Levels" :marks="[{ value: 0, label: 'Low' }, { value: 50, label: 'Mid' }, { value: 100, label: 'High' }]" />
  </div>
</template>
