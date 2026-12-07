<script setup lang="ts">
import { release, roadmap } from './data'
</script>

<template>
  <div class="grid w-full gap-8">
    <MGanttChart :tasks="roadmap" label="Roadmap" today="2026-12-08" label-width="9rem" />
    <MGanttChart :tasks="release" label="Release plan by week" scale="week" :first-day="1" :show-links="false" size="sm" />
  </div>
</template>
