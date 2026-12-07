<script setup lang="ts">
import { commits } from './commits'

const data = commits('2026-12-07', 180)
</script>

<template>
  <MContributionGraph
    :data="data"
    from="2026-06-10"
    cell-size="1rem"
    label="Commits since June"
    :ui="{
      tile: 'rounded-full',
      legendTile: 'rounded-full',
      xAxis: 'font-medium text-on-surface',
      tooltip: 'bg-inverse-surface text-inverse-on-surface',
      tooltipName: 'text-inverse-on-surface/70',
    }"
  />
</template>
