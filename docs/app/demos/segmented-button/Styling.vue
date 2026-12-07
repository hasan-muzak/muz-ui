<script setup lang="ts">
import { ref } from 'vue'

const chart = ref('area')
const options = [
  { value: 'area', label: 'Area', icon: 'area_chart' },
  { value: 'bar', label: 'Bar', icon: 'bar_chart' },
  {
    value: 'line',
    label: 'Line',
    icon: 'show_chart',
    ui: { label: 'italic' },
  },
]
</script>

<template>
  <!-- An option's own `ui` comes after the component's. -->
  <MSegmentedButton
    v-model="chart"
    required
    aria-label="Chart"
    :options="options"
    :ui="{
      root: 'border-2 border-primary',
      segment: 'border-primary data-selected:bg-primary data-selected:text-on-primary',
      check: 'text-on-primary',
      icon: 'text-primary',
      label: 'tracking-wide uppercase',
      rippleWave: 'opacity-0',
    }"
  />
</template>
