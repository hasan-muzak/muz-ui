<script setup lang="ts">
const items = [
  { title: 'Order placed', time: '09:12', icon: 'shopping_cart' },
  {
    title: 'Paid',
    time: '09:13',
    avatar: { name: 'Ada Lovelace' },
  },
  {
    title: 'Shipped',
    time: '14:40',
    icon: 'local_shipping',
    // One event's own parts come after those of the timeline.
    ui: { title: 'text-primary' },
  },
]
</script>

<template>
  <MTimeline
    :items="items"
    :ui="{
      itemTitle: 'font-semibold',
      itemTime: 'text-primary',
      itemIcon: '[--mz-icon-size:1rem]',
      itemAvatarInitials: 'font-bold',
    }"
  />
</template>
