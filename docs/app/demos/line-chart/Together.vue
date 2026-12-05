<script setup lang="ts">
import { ref } from 'vue'

const active = ref<number | null>(null)
const data = Array.from({ length: 30 }, (_, day) => ({
  date: new Date(Date.UTC(2026, 10, 6 + day)).toISOString().slice(0, 10),
  requests: Math.round(21_000 + 6000 * Math.sin(day / 3.2) + (day * 37 % 11) * 420),
  errors: Math.round(14 + 9 * Math.cos(day / 2.1) + (day * 53 % 13)),
}))
</script>

<template>
  <div class="grid w-full gap-6">
    <MLineChart v-model:active="active" :data="data" x="date" series="requests" label="Requests" :height="140" :ui="{ yAxis: 'min-w-12' }" />
    <MLineChart v-model:active="active" :data="data" x="date" :series="[{ key: 'errors', color: 'error' }]" label="Errors" :height="140" :ui="{ yAxis: 'min-w-12' }" />
  </div>
</template>
