<script setup lang="ts">
import { DAYS, HOURS } from './traffic'
</script>

<template>
  <MCardGroup :columns="{ base: 1, lg: 2 }" class="w-full">
    <MCard title="Loading" title-variant="label">
      <MHeatmapChart :data="null" x="hour" y="day" loading label="Requests by hour and day" />
    </MCard>
    <MCard title="Empty" title-variant="label">
      <MHeatmapChart :data="[]" x="hour" y="day" :x-values="HOURS" :y-values="DAYS" empty-text="No requests this week" label="Requests by hour and day" />
    </MCard>
  </MCardGroup>
</template>
