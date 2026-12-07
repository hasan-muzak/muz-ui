<script setup lang="ts">
import { bundle } from './data'
</script>

<template>
  <MTreemap
    :data="bundle"
    label="Bundle size"
    :height="280"
    class="w-full"
    :ui="{
      group: 'p-0.5',
      groupHeader: 'uppercase tracking-wide',
      tileBox: 'bg-(--mz-series) text-white inset-ring-0',
      tileValue: 'text-white/80',
      tooltip: 'px-4 py-3',
    }"
  >
    <template #tile="{ item, share }">
      <span class="truncate font-medium">{{ item.label }}</span>
      <span class="text-white/80">{{ Math.round(share * 100) }}%</span>
    </template>
  </MTreemap>
</template>
