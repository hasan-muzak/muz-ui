<script setup lang="ts">
import { services } from './services'
</script>

<template>
  <!-- Each value has its format, the axes their ends, and lines mark the limits. -->
  <MScatterChart
    label="Services against their limits"
    :data="services"
    x="latency"
    y="errors"
    size="calls"
    name="name"
    x-label="Latency"
    y-label="Errors"
    size-label="Calls"
    :x-format="{ style: 'unit', unit: 'millisecond' }"
    :format="(value, place) => place === 'axis' ? `${value}%` : `${value.toFixed(1)} %`"
    :size-format="{ notation: 'compact' }"
    :x-min="0"
    :min="0"
    :references="[{ x: 300, label: 'Latency limit', color: 'error' }, { y: 2, label: 'Error budget', color: 'warning' }]"
  />
</template>
