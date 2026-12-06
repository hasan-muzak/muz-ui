<script setup lang="ts">
import type { FeatureItem } from '@muz/ui'

const items: FeatureItem[] = [
  { title: 'Listing optimization', description: 'Titles, bullets and images tested and rewritten to lift conversion rate.', colSpan: 3 },
  { title: 'Lifetime value', description: 'Repeat purchases measured for every product, so a click is priced for the customer.', colSpan: 3 },
  { title: 'Inventory', description: 'Stock tracked against the spend plan.', colSpan: 2 },
  { title: 'Deals', description: 'Promotions planned ahead, with the budget built around them.', colSpan: 2 },
  { title: 'Research', description: 'Who bids on your terms, week by week.', colSpan: 2 },
]
</script>

<template>
  <MFeatureGrid layout="bento" :columns="6" :items="items" media-placement="between" item-size="lg" bordered class="w-full">
    <template #media="{ index }">
      <div v-if="index < 2" class="pattern-dots mx-6 h-32 text-tone/50" />
    </template>
  </MFeatureGrid>
</template>
