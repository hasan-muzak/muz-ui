<script setup lang="ts">
const cursors = ['line', 'band'] as const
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
  <div class="grid w-full gap-6 sm:grid-cols-2">
    <MBarChart v-for="cursor in cursors" :key="cursor" :cursor="cursor" :data="data" x="day" series="value" show-values :label="cursor" :height="180" />
  </div>
</template>
