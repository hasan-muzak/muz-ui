<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import { makeLogs, START } from './logs'

const logs = makeLogs(4_000, START, 1_200)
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
// The histogram counts by these three.
const counted = logs.map(log => ({
  ...log,
  level: [
    'error',
    'critical',
    'alert',
    'emergency',
  ].includes(log.severity)
    ? 'error'
    : log.severity === 'warning'
      ? 'warning'
      : 'info',
}))
const end = logs.at(-1)!.time
const range = ref<[number, number]>([end - 3_600_000, end])
const found = computed(() => logs.filter(({ time }) => time >= range.value[0] && time <= range.value[1]))
const viewing = ref<[number, number] | null>(null)
const viewer = useTemplateRef('viewer')
</script>

<template>
  <MCard flush class="w-full" title="Logs Explorer" title-variant="label" divided>
    <MCardSection>
      <MHistogram
        v-model:range="range"
        label="Entries over time"
        :data="counted"
        :series="series"
        by="level"
        :min="START"
        :max="end"
        :viewing="viewing"
        @select="viewer?.scrollToTime($event.from)"
      />
    </MCardSection>
    <MLogViewer ref="viewer" :entries="found" title="Query results" searchable :height="380" @viewing="viewing = $event" />
  </MCard>
</template>
