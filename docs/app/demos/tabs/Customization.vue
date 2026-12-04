<script setup>
const items = [
  { label: 'Design' },
  { label: 'Build' },
  { label: 'Ship' },
]
</script>

<template>
  <MTabs
    :items="items"
    class="w-full max-w-md"
    :ui="{ tab: 'px-6 font-mono', indicator: 'h-1 rounded-full bg-tertiary' }"
    aria-label="Phases"
  />
</template>
