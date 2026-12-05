<script setup lang="ts">
const placements = ['end', 'opposite', 'top', 'bottom'] as const
const items = [
  { title: 'Stand-up', description: 'With the whole team', time: '09:30' },
  { title: 'Design review', time: '11:00' },
  { title: 'Lunch', time: '12:30' },
]
</script>

<template>
  <div class="grid w-full max-w-3xl gap-8 sm:grid-cols-2">
    <div v-for="placement in placements" :key="placement">
      <div class="mb-3 text-[0.6875rem] text-on-surface-variant">
        {{ placement }}
      </div>
      <MTimeline :time-placement="placement" :items="items" />
    </div>
  </div>
</template>
