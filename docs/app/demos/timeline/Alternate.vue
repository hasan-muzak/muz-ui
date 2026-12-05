<script setup lang="ts">
const items = [
  { title: 'The idea', description: 'Two people, one table and a lot of coffee.', time: '2021' },
  { title: 'The first customer', description: 'Still with us today.', time: '2022' },
  { title: 'A team of twelve', description: 'And an office with a door.', time: '2024' },
  { title: 'Open to everyone', time: '2026' },
]
</script>

<template>
  <MTimeline class="max-w-2xl" side="alternate" color="primary" :items="items" />
</template>
