<script setup lang="ts">
import { services } from './services'
</script>

<template>
  <MScatterChart
    label="Latency and errors by team"
    :data="services"
    x="latency"
    y="errors"
    size="calls"
    name="name"
    group-by="team"
    x-label="Latency (ms)"
    y-label="Errors (%)"
    :ui="{
      point: 'border-2 bg-(--mz-series)/20',
      grid: 'border-dashed border-on-surface/10',
      axisTitle: 'text-primary',
      legendItem: 'font-medium',
      legendRippleWave: 'opacity-0',
      tooltipTitle: 'text-xs font-medium text-on-surface',
      tooltipValue: 'text-primary',
    }"
  />
</template>
