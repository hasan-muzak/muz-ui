<script setup lang="ts">
import { release } from './data'

const loading = ref(true)
</script>

<template>
  <div class="grid w-full gap-6">
    <MSwitch v-model="loading" label="Loading" />
    <MGanttChart :tasks="loading ? null : release" :loading="loading" label="Release plan" size="sm" />
    <MGanttChart :tasks="[]" label="No plan" empty-text="Nothing planned yet" :placeholder-rows="3" />
  </div>
</template>
