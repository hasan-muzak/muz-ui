<script setup lang="ts">
import { ref } from 'vue'
import { members } from './members'

const rows = members(6)
const selected = ref<(string | number)[]>([2])
const columns = [
  { key: 'name', label: 'Member' },
  { key: 'role', label: 'Role' },
  { key: 'status', label: 'Status' },
  {
    key: 'storage',
    label: 'Storage',
    format: (gb: number) => `${gb.toFixed(1)} GB`,
  },
  { key: 'actions', label: 'Actions', align: 'end' as const },
]
const STATUS = { Active: 'success', Invited: 'info', Suspended: 'error' } as const
</script>

<template>
  <MCard title="Team" description="Who can open the projects of this account." flush class="w-full">
    <MTable v-model:selected="selected" :rows="rows" :columns="columns" selectable label="Team">
      <template #cell-name="{ row }">
        <div class="flex items-center gap-2.5">
          <MAvatar :name="row.name" size="sm" />
          <div class="flex min-w-0 flex-col">
            <span class="font-medium">{{ row.name }}</span>
            <span class="text-on-surface-variant">{{ row.email }}</span>
          </div>
        </div>
      </template>
      <template #cell-status="{ value }">
        <MBadge variant="outlined" dot :color="STATUS[value as keyof typeof STATUS]" :label="value" />
      </template>
      <template #cell-actions="{ row }">
        <MMenu>
          <template #trigger>
            <MButton variant="text" icon="more_horiz" size="sm" :aria-label="`Actions for ${row.name}`" />
          </template>
          <MListItem title="Change role" icon="badge" />
          <MListItem title="Remove" icon="person_remove" />
        </MMenu>
      </template>
      <template #footer="{ selected: keys }">
        <span>{{ keys.length }} selected</span>
      </template>
    </MTable>
  </MCard>
</template>
