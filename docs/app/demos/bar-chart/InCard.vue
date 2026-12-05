<script setup lang="ts">
import { computed, ref } from 'vue'

const active = ref<number | null>(null)
const data = Array.from({ length: 30 }, (_, day) => ({
  date: new Date(Date.UTC(2026, 10, 6 + day)).toISOString().slice(0, 10),
  requests: Math.round(9400 + 2600 * Math.sin(day / 3.2) + (day * 37 % 11) * 120),
}))
const chosen = computed(() => active.value === null
  ? undefined
  : data[active.value])
</script>

<template>
  <MCard class="w-full" title="Requests" title-variant="label">
    <div class="mb-4 text-2xl/8 font-semibold">
      {{ chosen ? chosen.requests.toLocaleString('en') : '284,310' }}
      <span class="text-xs font-normal text-on-surface-variant">{{ chosen ? chosen.date : 'last 30 days' }}</span>
    </div>
    <MBarChart v-model:active="active" :tooltip="false" :data="data" x="date" series="requests" label="Requests per day" :height="180" />
  </MCard>
</template>
