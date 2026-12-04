<script setup>
const items = [
  { label: 'Today', content: '1,204 visitors' },
  { label: 'This week', content: '8,930 visitors' },
  { label: 'This year', content: '412,077 visitors' },
]
</script>

<template>
  <MTabs manual :items="items" class="w-full max-w-md" aria-label="Visitors" />
</template>
