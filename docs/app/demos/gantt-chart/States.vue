<script setup lang="ts">
import { release } from './data'

const loading = ref(true)
</script>

<template>
  <div class="grid w-full gap-6">
    <MSwitch v-model="loading" label="Loading" />
    <MCard title="Release plan" class="w-full">
      <MGanttChart :tasks="loading ? null : release" :loading="loading" label="Release plan" size="sm" />
    </MCard>
    <MCard title="Release plan" class="w-full">
      <MGanttChart
        :tasks="[]"
        label="Release plan"
        empty-text="Your plan will appear here"
        empty-description="Once you add tasks with their dates, you'll see them on a timeline, with what waits for what."
      />
    </MCard>
  </div>
</template>
