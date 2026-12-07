<script setup lang="ts">
import { histogramInterval } from '@badelellc/ui'
import { computed, ref } from 'vue'

const range = ref<[string, string]>(['2026-12-04T00:00:00Z', '2026-12-05T00:00:00Z'])
// Yours would be counted by the server, in these steps.
const data = computed(() => {
  const [from, to] = range.value.map(Date.parse) as [number, number]
  const step = histogramInterval(range.value)
  const first = Math.floor(from / step) * step
  return Array.from({
    length: Math.ceil((to - first) / step),
  }, (_, index) => {
    const time = first + index * step
    return {
      time,
      count: Math.round((1.4 + Math.sin(time / 9e6) + Math.sin(time / 7e5) / 4) * step / 400),
    }
  })
})
</script>

<template>
  <div class="grid w-full gap-3">
    <MHistogram v-model:range="range" label="Requests" :data="data" series="count" min="2026-11-05T00:00:00Z" max="2026-12-05T00:00:00Z" />
    <code class="text-center text-[0.6875rem] text-on-surface-variant">{{ range.join('  →  ') }}</code>
  </div>
</template>
