<script setup lang="ts">
import { members } from './members'

const rows = members(8)
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'country', label: 'Country' },
  { key: 'requests', label: 'Requests' },
  { key: 'joined', label: 'Joined' },
]
</script>

<template>
  <MCard title="Members" flush class="w-full">
    <MTable :rows="rows" :columns="columns" sortable label="Members" />
  </MCard>
</template>
