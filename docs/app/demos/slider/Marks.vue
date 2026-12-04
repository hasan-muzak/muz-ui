<script setup lang="ts">
import { ref } from 'vue'

const step = ref(30)
const temperature = ref(37)
const plan = ref(10)
</script>

<template>
  <div class="grid w-full max-w-sm gap-8">
    <MSlider v-model="step" aria-label="Steps" :step="10" marks />
    <MSlider
      v-model="temperature"
      aria-label="Temperature"
      :marks="[{ value: 0, label: '0 °C' }, { value: 20, label: '20 °C' }, { value: 37, label: '37 °C' }, { value: 100, label: '100 °C' }]"
    />
    <MSlider
      v-model="plan"
      label="Seats"
      step="marks"
      variant="bar"
      :max="50"
      :marks="[{ value: 1, label: '1' }, { value: 5, label: '5' }, { value: 10, label: '10' }, { value: 25, label: '25' }, { value: 50, label: '50' }]"
    />
  </div>
</template>
