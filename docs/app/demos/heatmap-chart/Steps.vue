<script setup lang="ts">
import { DAYS, HOURS, requests } from './traffic'

const data = requests()
const steps = ref('5')
</script>

<template>
  <MCard title="Requests by hour" title-variant="label" class="w-full">
    <template #actions>
      <MChipGroup v-model="steps" required size="sm" aria-label="Colours">
        <MChip value="0" label="Smooth" />
        <MChip value="3" label="3 steps" />
        <MChip value="5" label="5 steps" />
      </MChipGroup>
    </template>
    <MHeatmapChart
      :data="data"
      x="hour"
      y="day"
      value="requests"
      :x-values="HOURS"
      :y-values="DAYS"
      :steps="Number(steps) || undefined"
      :ticks="6"
      color="tertiary"
      label="Requests by hour and day"
    />
  </MCard>
</template>
