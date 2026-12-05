<script setup lang="ts">
import { DAYS, deploys } from './traffic'

const data = deploys(26)
const weeks = Array.from({ length: 26 }, (_, week) => week)
const months = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' })
/** A week is named by the month it begins in, when it is the first of that month. */
function weekName(week: number, place: 'axis' | 'tooltip'): string {
  const date = data[week * 7]!.date
  if (place === 'tooltip')
    return `Week of ${new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(date)}`
  return date.getUTCDate() <= 7
    ? months.format(date)
    : ''
}
</script>

<template>
  <MCard title="Deploys" title-variant="label" class="w-full">
    <MHeatmapChart
      :data="data"
      x="week"
      y="weekday"
      value="deploys"
      name="Deploys"
      :x-values="weeks"
      :y-values="DAYS"
      :x-format="weekName"
      :y-format="(day: string, place: string) => place === 'tooltip' || ['Mon', 'Wed', 'Fri'].includes(day) ? day : ''"
      :ticks="26"
      :steps="4"
      color="success"
      label="Deploys a day"
    />
  </MCard>
</template>
