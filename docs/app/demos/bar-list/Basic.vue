<script setup lang="ts">
const countries = [
  { label: 'Germany', value: 1840 },
  { label: 'Türkiye', value: 1213 },
  { label: 'United States', value: 652 },
  { label: 'Japan', value: 211 },
  { label: 'Brazil', value: 48 },
]
</script>

<template>
  <MCard title="Countries" info="Where the requests came from, by the address of the visitor." class="w-full max-w-sm">
    <MBarList :items="countries" />
  </MCard>
</template>
