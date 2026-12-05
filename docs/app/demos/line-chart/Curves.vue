<script setup lang="ts">
const curves = ['smooth', 'linear', 'step'] as const
const data = [
  ['Mon', 12],
  ['Tue', 30],
  ['Wed', 22],
  ['Thu', 41],
  ['Fri', 38],
  ['Sat', 9],
  ['Sun', 14],
].map(([name, value]) => ({ name, value }))
</script>

<template>
  <div class="grid w-full gap-6 sm:grid-cols-3">
    <div v-for="curve in curves" :key="curve">
      <MLineChart :curve="curve" points :data="data" x="name" series="value" :label="curve" :height="140" :y-axis="false" />
      <p class="mt-2 text-center text-xs text-on-surface-variant">
        {{ curve }}
      </p>
    </div>
  </div>
</template>
