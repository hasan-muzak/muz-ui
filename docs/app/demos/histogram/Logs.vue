<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'

const DAY = Date.parse('2026-12-05T00:00:00Z')
const MESSAGES = [
  { severity: 'info', text: 'GET /api/projects 200' },
  { severity: 'info', text: 'GET /api/usage 200' },
  { severity: 'info', text: 'Job “digest” finished' },
  { severity: 'info', text: 'GET /healthz 200' },
  { severity: 'warning', text: 'POST /api/deploy took 2.4s' },
  { severity: 'error', text: 'POST /api/webhooks 502' },
]
/** Looks like chance, and is the same for everyone. */
const chance = (seed: number) => Math.abs(Math.sin(seed * 12.9898) * 43758.5453) % 1
const logs = Array.from({ length: 1440 }, (_, minute) => Array.from(
  {
    length: Math.round(chance(minute) * (5 + 4 * Math.sin(minute / 17))),
  },
  (_, index) => {
    const seed = minute * 20 + index
    const isBad = minute % 360 > 180 && minute % 360 < 196
    return {
      id: seed,
      time: DAY + minute * 60_000 + Math.round(chance(seed + 0.5) * 59_000),
      ...MESSAGES[Math.floor(chance(seed + 0.1) ** (isBad
        ? 0.4
        : 1.6) * 6)]!,
    }
  },
).sort((a, b) => a.time - b.time)).flat()
const series = [
  { key: 'error', name: 'Error', color: 'error' },
  { key: 'warning', name: 'Warning', color: 'warning' },
  {
    key: 'info',
    name: 'Info',
    color: 'primary',
    tonal: true,
  },
]
const DOTS: Record<string, string> = { error: 'bg-error', warning: 'bg-warning', info: 'bg-outline-variant' }

const histogram = useTemplateRef('histogram')
const range = ref<[number, number]>([DAY + 14.7 * 3_600_000, DAY + 15.7 * 3_600_000])
const found = computed(() => logs.filter(({ time }) => time >= range.value[0] && time < range.value[1]).reverse())

const ROW = 28
const top = ref(0)
const seen = computed(() => found.value.slice(Math.floor(top.value / ROW), Math.ceil((top.value + 168) / ROW)))
const viewing = computed<[number, number] | null>(() => seen.value.length
  ? [seen.value.at(-1)!.time, seen.value[0]!.time]
  : null)
const list = useTemplateRef('list')
function goTo(end: number) {
  list.value!.scrollTop = found.value.findIndex(({ time }) => time < end) * ROW
}
</script>

<template>
  <MCard class="w-full" title="Timeline" title-variant="label" collapsible divided>
    <template #actions>
      <MHistogramControls :for="histogram" />
    </template>
    <MCardSection>
      <MHistogram
        ref="histogram"
        v-model:range="range"
        label="Logs"
        :data="logs"
        :series="series"
        by="severity"
        :min="DAY"
        :max="DAY + 86_400_000"
        :viewing="viewing"
        :controls="false"
        resizable
        @select="goTo($event.to as number)"
      />
    </MCardSection>
    <MCardSection :title="`${found.length.toLocaleString('en')} results`" flush>
      <div ref="list" class="relative h-42 overflow-y-auto font-mono text-[0.6875rem]/4" tabindex="0" role="region" aria-label="Logs" @scroll="top = list!.scrollTop">
        <div v-for="log in found.slice(0, 600)" :key="log.id" class="flex h-7 items-center gap-3 border-b border-outline-variant/50 px-4">
          <span class="size-1.5 shrink-0 rounded-full" :class="DOTS[log.severity]" />
          <span class="shrink-0 text-on-surface-variant">{{ new Date(log.time).toISOString().slice(11, 19) }}</span>
          <span class="truncate">{{ log.text }}</span>
        </div>
      </div>
    </MCardSection>
  </MCard>
</template>
