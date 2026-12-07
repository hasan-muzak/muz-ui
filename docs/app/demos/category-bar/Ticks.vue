<script setup lang="ts">
const items = [
  { label: 'Draft', value: 12 },
  { label: 'Review', value: 8 },
  { label: 'Done', value: 20 },
]
</script>

<template>
  <div class="grid w-full max-w-sm gap-6">
    <MCategoryBar :items="items" label="Tasks" ticks />
    <MCategoryBar :items="items" :max="60" label="Tasks" :ticks="[0, 20, 40, 60]" />
  </div>
</template>
