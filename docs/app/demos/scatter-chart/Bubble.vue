<script setup lang="ts">
import { services } from './services'
</script>

<template>
  <!-- The area of a bubble grows with `calls`. -->
  <MScatterChart
    label="Latency, errors and calls by service"
    :data="services"
    x="latency"
    y="errors"
    size="calls"
    name="name"
    group-by="team"
    x-label="Latency (ms)"
    y-label="Errors (%)"
    size-label="Calls"
    :min-radius="4"
    :max-radius="28"
    :height="320"
  />
</template>
