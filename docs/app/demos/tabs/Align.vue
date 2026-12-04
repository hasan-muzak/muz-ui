<script setup>
const items = [
  { label: 'Code' },
  { label: 'Preview' },
]
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-6">
    <MTabs :items="items" aria-label="Start" />
    <MTabs :items="items" align="center" aria-label="Center" />
    <MTabs :items="items" align="end" aria-label="End" />
    <MTabs :items="items" stretch aria-label="Stretch" />
    <MTabs :items="items" stretch variant="segmented" aria-label="Segmented" />
  </div>
</template>
