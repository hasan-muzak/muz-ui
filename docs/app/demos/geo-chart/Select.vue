<script setup lang="ts">
import type { GeoChartPoint } from '@badelellc/ui'
import { world } from '@badelellc/ui/geo'
import { visitors } from './visitors'

const picked = ref<GeoChartPoint>()
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MGeoChart
      :geo="world"
      :data="visitors"
      data-key="country"
      value="visitors"
      name="Visitors"
      scale="log"
      :selected="picked?.key"
      :legend="false"
      label="Visitors by country"
      @select="picked = picked?.key === $event.key ? undefined : $event"
    />
    <p class="text-sm text-on-surface-variant">
      {{ picked ? `Filtered to ${picked.name}: ${picked.value ?? 0} visitors` : 'Choose a country to filter the dashboard.' }}
    </p>
  </div>
</template>
