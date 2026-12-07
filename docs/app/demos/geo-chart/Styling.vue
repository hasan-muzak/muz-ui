<script setup lang="ts">
import { world } from '@badelellc/ui/geo'
import { visitors } from './visitors'
</script>

<template>
  <MGeoChart
    :geo="world"
    :data="visitors"
    data-key="country"
    value="visitors"
    name="Visitors"
    scale="log"
    label="Visitors by country"
    :ui="{
      region: '[stroke-width:1.5px]',
      regionMark: 'stroke-primary',
      legend: 'justify-start',
      ramp: 'h-1.5 w-48',
      tooltipValue: 'text-primary',
    }"
  />
</template>
