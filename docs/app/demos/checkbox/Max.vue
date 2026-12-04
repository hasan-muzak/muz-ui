<script setup lang="ts">
import { ref } from 'vue'

const regions = ref(['fra'])
const options = [
  { value: 'fra', label: 'Frankfurt' },
  { value: 'iad', label: 'Virginia' },
  { value: 'sin', label: 'Singapore' },
  { value: 'syd', label: 'Sydney' },
]
</script>

<template>
  <MCheckboxGroup v-model="regions" label="Regions" :description="`${regions.length} of 2 chosen`" :max="2" orientation="horizontal" :options="options" />
</template>
