<script setup lang="ts">
import { members } from './members'

const rows = members(10_000, 21)
const columns = [
  { key: 'id', label: '#' },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'country', label: 'Country' },
  { key: 'requests', label: 'Requests' },
]
</script>

<template>
  <MCard title="10,000 members" flush class="w-full">
    <MTable :rows="rows" :columns="columns" virtual :max-height="360" sortable selectable label="Members" />
  </MCard>
</template>
