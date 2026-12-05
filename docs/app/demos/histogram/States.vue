<script setup lang="ts">
const range: [string, string] = ['2026-12-05T14:00:00Z', '2026-12-05T15:00:00Z']
</script>

<template>
  <div class="grid w-full gap-8">
    <MHistogram label="Loading" :data="null" :range="range" loading />
    <MHistogram label="Empty" :data="[]" :range="range" empty-text="No logs in this hour" />
  </div>
</template>
