<script setup lang="ts">
import { release } from './data'
</script>

<template>
  <MGanttChart :tasks="release" label="Release plan" today="2026-12-08" class="w-full" />
</template>
