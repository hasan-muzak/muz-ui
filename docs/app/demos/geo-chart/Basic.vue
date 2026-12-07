<script setup lang="ts">
import { world } from '@badelellc/ui/geo'
import { visitors } from './visitors'
</script>

<template>
  <MCard title="Visitors by country" title-variant="label" class="w-full">
    <MGeoChart
      :geo="world"
      :data="visitors"
      data-key="country"
      value="visitors"
      name="Visitors"
      scale="log"
      label="Visitors by country"
    />
  </MCard>
</template>
