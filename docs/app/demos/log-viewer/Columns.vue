<script setup lang="ts">
import type { LogColumn } from '@badelellc/ui'
import type { DemoLog } from './logs'
import { ref } from 'vue'
import { makeLogs } from './logs'

const entries = makeLogs(400).filter(log => log.source === 'api')
const columns: LogColumn<DemoLog>[] = [
  {
    key: 'status',
    label: 'Status',
    field: 'payload.httpRequest.status',
    width: '3.5rem',
    align: 'end',
  },
  {
    key: 'region',
    label: 'Region',
    field: 'payload.labels.region',
    width: '5.5rem',
  },
]
const expanded = ref([entries.at(-2)!.id])
const hidden = ref<string[]>(['source'])
</script>

<template>
  <MCard flush class="w-full">
    <MLogViewer
      v-model:expanded="expanded"
      v-model:hidden-columns="hidden"
      :entries="entries"
      :columns="columns"
      :detail="entry => entry.payload"
      title="Requests"
      :height="440"
    >
      <template #cell-status="{ value }">
        <span :class="Number(value) >= 500 ? 'text-error' : Number(value) >= 400 ? 'text-warning' : 'text-on-surface-variant'">{{ value }}</span>
      </template>
      <template #entry-actions="{ entry }">
        <MButton variant="text" size="sm" icon="filter_alt">
          Show {{ entry.payload.labels.region }} only
        </MButton>
      </template>
      <template #footer>
        <span>To see more, widen the time range.</span>
        <span class="ms-auto">Extend by</span>
        <MButton variant="outlined" size="sm">
          1 hour
        </MButton>
        <MButton variant="text" size="sm" icon="edit_calendar">
          Edit time
        </MButton>
      </template>
    </MLogViewer>
  </MCard>
</template>
