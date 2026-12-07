<script setup lang="ts">
import { release } from './data'
</script>

<template>
  <MGanttChart
    :tasks="release"
    label="Release plan"
    today="2026-12-08"
    class="w-full"
    :ui="{
      bar: 'rounded-full inset-ring-0',
      progress: 'rounded-full',
      groupLabel: 'uppercase tracking-wide text-xs text-primary',
      today: 'border-error border-dashed',
      link: 'stroke-primary',
      arrow: 'border-s-primary',
    }"
  >
    <template #label="{ task }">
      <span class="truncate">{{ task.label }}</span>
      <span v-if="task.progress === 1" class="ms-auto text-success">✓</span>
    </template>
  </MGanttChart>
</template>
