<script setup lang="ts">
import { DAYS, HOURS, requests } from './traffic'

const data = requests()
const hour = (value: number): string => `${String(value).padStart(2, '0')}:00`
</script>

<template>
  <MCard title="Requests by hour" title-variant="label" class="w-full">
    <MHeatmapChart
      :data="data"
      x="hour"
      y="day"
      value="requests"
      name="Requests"
      :x-values="HOURS"
      :y-values="DAYS"
      :x-format="hour"
      :ticks="8"
      label="Requests by hour and day"
    />
  </MCard>
</template>
