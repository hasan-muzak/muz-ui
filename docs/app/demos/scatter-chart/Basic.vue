<script setup lang="ts">
import { services } from './services'
</script>

<template>
  <MScatterChart
    label="Latency and errors by service"
    :data="services"
    x="latency"
    y="errors"
    name="name"
    x-label="Latency"
    y-label="Errors"
    :x-format="{ style: 'unit', unit: 'millisecond' }"
    :format="{ style: 'unit', unit: 'percent' }"
  />
</template>
