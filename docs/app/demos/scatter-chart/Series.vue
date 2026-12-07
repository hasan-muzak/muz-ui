<script setup lang="ts">
import { services } from './services'
</script>

<template>
  <!-- Each team is a series. `series` names and colours the ones that need it. -->
  <MScatterChart
    label="Latency and errors by team"
    :data="services"
    x="latency"
    y="errors"
    name="name"
    group-by="team"
    :series="[{ key: 'Payments', color: 'warning' }]"
    x-label="Latency (ms)"
    y-label="Errors (%)"
  />
</template>
