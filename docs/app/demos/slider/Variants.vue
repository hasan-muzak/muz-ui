<script setup lang="ts">
import { ref } from 'vue'

const value = ref(40)
const range = ref<[number, number]>([25, 70])
</script>

<template>
  <div class="grid w-full max-w-sm gap-8">
    <MSlider v-model="value" aria-label="Line" />
    <MSlider v-model="value" variant="bar" aria-label="Bar" />
    <MSlider v-model="range" aria-label="Line" />
    <MSlider v-model="range" variant="bar" aria-label="Bar" />
  </div>
</template>
