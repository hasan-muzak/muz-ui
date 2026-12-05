<script setup lang="ts">
const items = [
  { label: 'Requests', value: '1.2M' },
  { label: 'Cached', value: '84%' },
  { label: 'Errors', value: '0.02%' },
]
</script>

<template>
  <div class="grid w-full gap-6 sm:grid-cols-2">
    <MDescriptionList :items="items" size="sm" :label-width="96" />
    <MDescriptionList :items="items" divided :label-width="96" />
  </div>
</template>
