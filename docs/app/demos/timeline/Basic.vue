<script setup lang="ts">
const items = [
  {
    title: 'Order delivered',
    description: 'Signed by the front desk',
    time: '14:20',
    color: 'success' as const,
  },
  { title: 'Out for delivery', time: '08:05' },
  { title: 'Arrived in Istanbul', description: 'Sorting centre', time: 'Yesterday' },
  { title: 'Order placed', time: '2 December' },
]
</script>

<template>
  <MTimeline class="max-w-md" :items="items" />
</template>
