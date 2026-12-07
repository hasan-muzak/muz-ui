<script setup lang="ts">
import type { HeatmapPoint } from '@badelellc/ui'
import { DAYS, HOURS, requests } from './traffic'

const data = requests()
const picked = ref<HeatmapPoint>()
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MHeatmapChart
      :data="data"
      x="hour"
      y="day"
      value="requests"
      :x-values="HOURS"
      :y-values="DAYS"
      :ticks="8"
      :legend="false"
      label="Requests by hour and day"
      @select="picked = $event"
    />
    <p class="text-sm text-on-surface-variant">
      {{ picked ? `Logs of ${picked.y} at ${picked.x}:00, ${picked.value} requests` : 'Choose an hour to see its logs.' }}
    </p>
  </div>
</template>
