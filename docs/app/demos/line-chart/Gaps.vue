<script setup lang="ts">
const values = [
  12,
  18,
  16,
  null,
  null,
  24,
  31,
  null,
  22,
  null,
  27,
  25,
  33,
  30,
]
const data = values.map((value, hour) => ({ hour: `2026-12-05T${String(hour + 6).padStart(2, '0')}:00`, value }))
</script>

<template>
  <div class="grid w-full gap-6 sm:grid-cols-2">
    <MLineChart :data="data" x="hour" series="value" label="With gaps" :height="160" />
    <MLineChart connect :data="data" x="hour" series="value" label="Connected" :height="160" />
  </div>
</template>
