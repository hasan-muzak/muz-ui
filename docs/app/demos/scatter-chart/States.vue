<script setup lang="ts">
import { services } from './services'
</script>

<template>
  <div class="grid w-full gap-6 sm:grid-cols-3">
    <MScatterChart :data="[]" x="latency" y="errors" label="Nothing" :height="200" />
    <MScatterChart loading :data="null" x="latency" y="errors" label="On its way" :height="200" />
    <MScatterChart loading :data="services" x="latency" y="errors" label="Newer values on their way" :height="200" />
  </div>
</template>
