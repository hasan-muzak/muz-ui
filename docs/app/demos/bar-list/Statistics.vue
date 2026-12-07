<script setup lang="ts">
import type { BarListItem } from '@badelellc/ui'

/** All requests of the day: each bar is a share of these. */
const total = 4_210

const cards: { title: string, info: string, items: BarListItem[] }[] = [
  {
    title: 'Source addresses',
    info: 'Addresses that sent the most requests.',
    items: [
      { label: '203.0.113.24', value: 1_532 },
      { label: '198.51.100.7', value: 806 },
      { label: '192.0.2.181', value: 97 },
    ],
  },
  {
    title: 'Device types',
    info: 'What the browser says it runs on.',
    items: [
      { label: 'Desktop', value: 3_388, icon: 'computer' },
      { label: 'Mobile', value: 795, icon: 'smartphone' },
      { label: 'Tablet', value: 27, icon: 'tablet' },
    ],
  },
  {
    title: 'Cache statuses',
    info: 'Whether the answer came from the cache.',
    items: [
      { label: 'Hit', value: 3_017 },
      { label: 'None', value: 1_104 },
      { label: 'Miss', value: 89 },
    ],
  },
  {
    title: 'Browsers',
    info: 'From the user agent of each request.',
    items: [
      { label: 'Chrome', value: 2_206 },
      { label: 'Unknown', value: 1_340 },
      { label: 'Safari', value: 512 },
    ],
  },
  {
    title: 'HTTP methods',
    info: 'How each request asked.',
    items: [
      { label: 'GET', value: 4_163 },
      { label: 'POST', value: 47 },
    ],
  },
  {
    title: 'HTTP versions',
    info: 'Of the connection to the edge.',
    items: [
      { label: 'HTTP/2', value: 2_611 },
      { label: 'HTTP/1.1', value: 1_420 },
      { label: 'HTTP/3', value: 179 },
    ],
  },
]
</script>

<template>
  <MCardGroup :min-width="256" :columns="3" class="w-full">
    <MCard v-for="card in cards" :key="card.title" :title="card.title" :info="card.info" title-variant="label">
      <MBarList :items="card.items" :total="total" />
    </MCard>
  </MCardGroup>
</template>
