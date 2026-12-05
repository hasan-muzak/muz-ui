<script setup lang="ts">
const items = [
  { title: 'Research', description: 'Talk to twenty customers', time: 'January' },
  { title: 'Design', description: 'Screens and words', time: 'February' },
  { title: 'Build', description: 'Six weeks', time: 'March' },
  { title: 'Launch', time: 'May' },
]
</script>

<template>
  <div class="grid w-full max-w-3xl gap-10">
    <MTimeline orientation="horizontal" color="primary" :items="items" />
    <MTimeline orientation="horizontal" align="center" side="alternate" color="primary" dot-variant="filled" :items="items" />
  </div>
</template>
