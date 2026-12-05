<script setup lang="ts">
import { members } from './members'

const rows = members(4, 13)
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'country', label: 'Country' },
  { key: 'requests', label: 'Requests' },
  { key: 'joined', label: 'Joined', hideInCard: true },
]
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <MCard title="Narrow" flush class="max-w-sm">
      <MTable :rows="rows" :columns="columns" sortable selectable label="Members">
        <template #expanded="{ row }">
          {{ row.email }}
        </template>
      </MTable>
    </MCard>
    <MCard title="Wide" flush>
      <MTable :rows="rows" :columns="columns" sortable selectable label="Members">
        <template #expanded="{ row }">
          {{ row.email }}
        </template>
      </MTable>
    </MCard>
  </div>
</template>
