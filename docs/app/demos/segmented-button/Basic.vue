<script setup lang="ts">
import { ref } from 'vue'

const range = ref('week')
</script>

<template>
  <MSegmentedButton
    v-model="range"
    required
    aria-label="Range"
    :options="[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }]"
  />
</template>
