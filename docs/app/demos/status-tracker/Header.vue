<script setup lang="ts">
import { uptime } from './uptime'

const services = [
  {
    name: 'API',
    items: uptime(60),
    uptime: '99.95%',
  },
  {
    name: 'Dashboard',
    items: uptime(60, {}),
    uptime: '100%',
  },
  {
    name: 'Webhooks',
    items: uptime(60, { 12: 'down', 13: 'down', 40: 'degraded' }),
    uptime: '99.21%',
  },
]
</script>

<template>
  <MCard title="Status" class="w-full max-w-2xl">
    <div class="grid gap-6">
      <MStatusTracker v-for="service in services" :key="service.name" :items="service.items" start="60 days ago" end="Today">
        <template #title>
          <MStatusDot :status="service.items.at(-1)!.status" :label="service.name" />
        </template>
        <template #summary>
          <strong class="font-medium text-on-surface">{{ service.uptime }}</strong> uptime
        </template>
      </MStatusTracker>
    </div>
  </MCard>
</template>
