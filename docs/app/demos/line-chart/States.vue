<script setup lang="ts">
const data = Array.from({ length: 30 }, (_, day) => ({
  date: new Date(Date.UTC(2026, 10, 6 + day)).toISOString().slice(0, 10),
  value: 20 + day * 17 % 23,
}))
</script>

<template>
  <div class="grid w-full gap-6 sm:grid-cols-3">
    <MLineChart :data="[]" x="date" series="value" label="Nothing" :height="160" />
    <MLineChart loading :data="null" x="date" series="value" label="On its way" :height="160" />
    <MLineChart loading :data="data" x="date" series="value" label="Newer values on their way" :height="160" />
  </div>
</template>
