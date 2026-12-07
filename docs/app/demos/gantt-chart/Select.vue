<script setup lang="ts">
import type { GanttChartSelection } from '@badelellc/ui'
import { release } from './data'

const active = ref<string | number | null>(null)
const chosen = ref<GanttChartSelection>()
</script>

<template>
  <div class="grid w-full gap-3">
    <MGanttChart v-model:active="active" :tasks="release" label="Release plan" size="sm" @select="chosen = $event" />
    <p class="text-sm text-on-surface-variant">
      Pointed at: <strong class="text-on-surface">{{ active ?? 'nothing' }}</strong>
      · Chosen: <strong class="text-on-surface">{{ chosen?.task.label ?? 'nothing' }}</strong>
    </p>
  </div>
</template>
