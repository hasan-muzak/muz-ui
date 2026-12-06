<script setup lang="ts">
// A made-up product screen for the landing examples: a window with a sidebar, numbers and a chart.
withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })
const bars = [
  38,
  52,
  44,
  61,
  57,
  72,
  66,
  81,
  75,
  90,
  84,
  96,
]
</script>

<template>
  <div class="flex flex-col bg-surface text-start text-on-surface" aria-label="A screen of the Acme dashboard" role="img">
    <div class="flex h-9 items-center gap-1.5 border-b border-outline-variant px-3">
      <span class="size-2.5 rounded-full bg-surface-container-highest" />
      <span class="size-2.5 rounded-full bg-surface-container-highest" />
      <span class="size-2.5 rounded-full bg-surface-container-highest" />
      <span class="mx-auto h-5 w-56 max-w-[50%] rounded-sm bg-surface-container text-center text-[0.6875rem]/5 text-on-surface-variant">app.acme.dev</span>
    </div>
    <div class="flex min-h-0">
      <div v-if="!compact" class="hidden w-44 shrink-0 flex-col gap-1 border-e border-outline-variant p-3 sm:flex">
        <span class="mb-2 text-xs font-medium">Acme</span>
        <span v-for="(item, i) in ['Overview', 'Deployments', 'Logs', 'Usage', 'Settings']" :key="item" class="rounded-sm px-2 py-1 text-xs" :class="i === 0 ? 'bg-row-selected font-medium' : 'text-on-surface-variant'">{{ item }}</span>
      </div>
      <div class="flex min-w-0 grow flex-col gap-4 p-4 sm:p-5">
        <div class="grid grid-cols-3 gap-3">
          <div v-for="[label, value] in [['Requests', '1.2M'], ['P95 latency', '84 ms'], ['Errors', '0.02%']]" :key="label" class="flex flex-col gap-1 rounded-md border border-outline-variant p-3">
            <span class="text-[0.6875rem] text-on-surface-variant">{{ label }}</span>
            <span class="text-lg font-medium tracking-tight">{{ value }}</span>
          </div>
        </div>
        <div class="flex h-36 items-end gap-1.5 rounded-md border border-outline-variant p-3 sm:h-44">
          <span v-for="(bar, i) in bars" :key="i" class="grow rounded-t-xs bg-primary/80" :style="{ height: `${bar}%` }" />
        </div>
      </div>
    </div>
  </div>
</template>
