<script setup lang="ts">
import { members } from './members'

const rows = members(20, 5)
const columns = [
  {
    key: 'name',
    label: 'Name',
    fixed: 'start' as const,
    width: 160,
  },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'status', label: 'Status' },
  { key: 'country', label: 'Country' },
  { key: 'requests', label: 'Requests' },
  { key: 'storage', label: 'Storage (GB)' },
  { key: 'joined', label: 'Joined' },
  { key: 'id', label: 'ID', fixed: 'end' as const },
]
</script>

<template>
  <MCard title="Members" flush class="w-full max-w-xl">
    <MTable :rows="rows" :columns="columns" :max-height="320" selectable sortable :stack="false" label="Members" />
  </MCard>
</template>
