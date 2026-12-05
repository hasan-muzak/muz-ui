<script setup lang="ts">
import { ref } from 'vue'
import { members } from './members'

const rows = members(5, 11)
const expanded = ref<(string | number)[]>([1])
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'requests', label: 'Requests' },
]
</script>

<template>
  <MCard title="Members" flush class="w-full">
    <MTable v-model:expanded="expanded" :rows="rows" :columns="columns" label="Members">
      <template #expanded="{ row }">
        <dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-xs">
          <dt class="text-on-surface-variant">
            Email
          </dt>
          <dd>{{ row.email }}</dd>
          <dt class="text-on-surface-variant">
            Country
          </dt>
          <dd>{{ row.country }}</dd>
          <dt class="text-on-surface-variant">
            Storage
          </dt>
          <dd>{{ row.storage }} GB</dd>
        </dl>
      </template>
    </MTable>
  </MCard>
</template>
