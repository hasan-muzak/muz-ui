<script setup lang="ts">
import { useIntervalFn } from '@vueuse/core'
import { onMounted, ref, shallowRef, useTemplateRef } from 'vue'

interface Log {
  time: number
  severity: string
}
const series = [
  { key: 'error', name: 'Error', color: 'error' },
  {
    key: 'info',
    name: 'Info',
    color: 'primary',
    tonal: true,
  },
]
const histogram = useTemplateRef('histogram')
const range = ref<[number, number]>([0, 120_000])
const live = ref(false)
const logs = shallowRef<Log[]>([])

function some(time: number): Log[] {
  const count = Math.round((2 + 2 * Math.sin(time / 9000)) * Math.random() * 3)
  return Array.from({ length: count }, () => ({
    time: time + Math.random() * 500,
    severity: Math.random() < 0.12
      ? 'error'
      : 'info',
  }))
}
onMounted(() => {
  const now = Date.now()
  logs.value = Array.from({ length: 1200 }, (_, index) => some(now - (1200 - index) * 500)).flat()
  range.value = [now - 120_000, now]
  live.value = true
})
// Yours would come from a socket. Add many at a time, not one by one.
useIntervalFn(() => {
  if (logs.value.length) {
    logs.value = [
      ...logs.value.slice(-20_000),
      ...some(Date.now() - 500),
    ]
  }
}, 500)
</script>

<template>
  <MCard class="w-full" title="Requests" title-variant="label">
    <template #actions>
      <MHistogramControls :for="histogram" />
    </template>
    <MHistogram
      ref="histogram"
      v-model:range="range"
      v-model:live="live"
      label="Requests"
      :data="logs"
      :series="series"
      by="severity"
      :controls="false"
      :loading="!logs.length"
    />
  </MCard>
</template>
