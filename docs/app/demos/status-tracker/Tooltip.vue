<script setup lang="ts">
import { uptime } from './uptime'

const items = uptime(30, { 9: 'down', 21: 'degraded' })
</script>

<template>
  <MStatusTracker :items="items" class="max-w-md">
    <template #tooltip="{ item, text }">
      <span class="block font-medium">{{ text }}</span>
      <span v-if="item.status !== 'operational'" class="block opacity-80">See the incident report</span>
    </template>
  </MStatusTracker>
</template>
