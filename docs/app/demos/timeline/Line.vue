<script setup lang="ts">
const items = [
  { title: 'Created' },
  { title: 'Reviewed' },
  { title: 'Published' },
]
</script>

<template>
  <div class="grid w-full max-w-3xl grid-cols-2 gap-8 sm:grid-cols-4">
    <MTimeline line="dashed" :items="items" />
    <MTimeline :line-inset="0" dot-variant="filled" :items="items" />
    <MTimeline line-color="primary" color="primary" :items="items" />
    <MTimeline extend="both" :items="items" />
  </div>
</template>
