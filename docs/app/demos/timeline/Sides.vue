<script setup lang="ts">
const items = [
  { title: 'Created' },
  { title: 'Reviewed' },
  { title: 'Published' },
]
</script>

<template>
  <div class="grid w-full max-w-xl grid-cols-2 gap-8">
    <MTimeline side="start" :items="items" />
    <MTimeline side="end" :items="items" />
  </div>
</template>
