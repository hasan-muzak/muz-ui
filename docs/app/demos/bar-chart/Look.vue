<script setup lang="ts">
const data = [
  ['Mon', 12],
  ['Tue', 30],
  ['Wed', 22],
  ['Thu', 41],
  ['Fri', 38],
  ['Sat', 9],
  ['Sun', 14],
].map(([day, value]) => ({ day, value }))
</script>

<template>
  <div class="grid w-full gap-6 sm:grid-cols-3">
    <MBarChart :data="data" x="day" series="value" radius="full" :bar-width="12" label="Round" :height="160" />
    <MBarChart :data="data" x="day" series="value" radius="none" bar-width="100%" label="Wide" :height="160" />
    <MBarChart :data="data" x="day" :series="[{ key: 'value', color: 'tertiary' }]" :y-axis="false" :grid="false" label="Quiet" :height="160" />
  </div>
</template>
