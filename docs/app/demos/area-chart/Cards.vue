<script setup lang="ts">
const metrics = [
  ['Visitors', '12,480'],
  ['Page views', '48,102'],
  ['Sign-ups', '391'],
].map(([title, value], metric) => ({
  title,
  value,
  data: Array.from({ length: 21 }, (_, day) => ({
    date: new Date(Date.UTC(2026, 10, 15 + day)).toISOString().slice(0, 10),
    value: Math.round(80 + 24 * Math.sin(day / (2 + metric)) + day * 3 + day * 43 % 19),
  })),
}))
</script>

<template>
  <MCardGroup title-variant="label" class="w-full" :columns="3" :min-width="200">
    <MCard v-for="metric in metrics" :key="metric.title" :title="metric.title" media-placement="bottom">
      <div class="text-xl/6 font-semibold">
        {{ metric.value }}
      </div>
      <template #media>
        <MAreaChart sparkline :data="metric.data" x="date" :series="[{ key: 'value', name: metric.title }]" :label="metric.title" :height="56" />
      </template>
    </MCard>
  </MCardGroup>
</template>
