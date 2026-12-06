<script setup lang="ts">
import type { DemoLog } from './logs'
import { useIntervalFn } from '@vueuse/core'
import { ref } from 'vue'
import { makeLogs, nextLog } from './logs'

const entries = ref<DemoLog[]>(makeLogs(80))
const live = ref(true)

// Stands in for a stream: a few entries every half second, at the time they arrive.
useIntervalFn(() => {
  if (!live.value)
    return
  const now = Date.now()
  const added: DemoLog[] = []
  let last = entries.value.at(-1)!
  for (let count = Math.floor(Math.random() * 4); count > 0; count--) {
    last = nextLog(last, now)
    added.push(last)
  }
  if (added.length) {
    entries.value = [
      ...entries.value,
      ...added,
    ].slice(-5_000)
  }
}, 500)
</script>

<template>
  <MCard flush class="w-full">
    <MLogViewer v-model:live="live" :entries="entries" title="Live tail" time-zone="local" :height="360" />
  </MCard>
</template>
