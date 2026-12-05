<script setup lang="ts">
const widths = [1, 2, 4]
const data = Array.from({ length: 30 }, (_, day) => ({
  date: new Date(Date.UTC(2026, 10, 6 + day)).toISOString().slice(0, 10),
  now: Math.round(60 + 18 * Math.sin(day / 3) + day * 37 % 11),
  before: Math.round(44 + 12 * Math.sin(day / 3.4) + day * 23 % 7),
}))
</script>

<template>
  <div class="grid w-full gap-6">
    <div class="grid gap-6 sm:grid-cols-3">
      <MLineChart v-for="width in widths" :key="width" :line-width="width" :data="data" x="date" series="now" :label="`${width} pixels`" :height="140" :y-axis="false" />
    </div>
    <MLineChart
      label="This month and the last"
      :data="data"
      x="date"
      :series="[
        { key: 'now', name: 'This month', width: 3 },
        { key: 'before', name: 'Last month', color: 'neutral', width: 1.5, dashed: true },
      ]"
      :height="180"
    />
  </div>
</template>
