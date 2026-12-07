<script setup lang="ts">
const items = [
  { label: 'Direct', value: 4120 },
  { label: 'Search', value: 2870 },
  { label: 'Social', value: 1340 },
  { label: 'Referral', value: 610 },
]
</script>

<template>
  <MCategoryBar :items="items" label="Traffic by source" class="w-full max-w-sm" />
</template>
