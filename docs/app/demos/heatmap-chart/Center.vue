<script setup lang="ts">
import { change, DAYS } from './traffic'

const data = change()
</script>

<template>
  <MCard title="Change against last week" title-variant="label" class="w-full">
    <MHeatmapChart
      :data="data"
      x="hour"
      y="day"
      value="change"
      name="Change"
      :y-values="DAYS"
      :x-format="(hour: number) => `${hour}h`"
      :center="0"
      color="success"
      color-below="error"
      :format="(value: number) => `${value > 0 ? '+' : ''}${value.toFixed(1)}%`"
      label="Change against last week by hour and day"
    />
  </MCard>
</template>
