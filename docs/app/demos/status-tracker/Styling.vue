<script setup lang="ts">
import { uptime } from './uptime'

const items = uptime(40, { 8: 'down', 25: 'degraded' }).map((item, index) => index === 8
  ? {
      ...item,
      ui: { bar: 'ring-2 ring-error ring-offset-2 ring-offset-surface', tooltip: 'font-bold' },
    }
  : item)
</script>

<template>
  <MStatusTracker
    :items="items"
    title="Checkout"
    summary="99.2%"
    start="40 days ago"
    end="Today"
    class="max-w-xl"
    :ui="{
      title: 'uppercase tracking-wide text-on-surface-variant',
      summary: 'font-mono text-primary',
      bars: 'h-12 gap-1',
      bar: 'rounded-pill',
      footer: 'italic',
      detailDate: 'uppercase',
      dotLabel: 'font-medium',
    }"
  />
</template>
