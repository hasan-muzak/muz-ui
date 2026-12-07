<script setup lang="ts">
import { uptime } from './uptime'

const items = uptime(45)
</script>

<template>
  <div class="grid w-full max-w-xl gap-6">
    <MStatusTracker v-for="size in ['xs', 'sm', 'md', 'lg', 'xl'] as const" :key="size" :items="items" :size="size" :title="size" summary="99.9%" />
  </div>
</template>
