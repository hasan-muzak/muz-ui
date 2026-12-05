<script setup lang="ts">
import type { Member } from './members'
import { ref } from 'vue'
import { members } from './members'

const rows = members(4, 17)
const opened = ref<Member>()
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'country', label: 'Country' },
]
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MCard title="Members" flush>
      <MTable :rows="rows" :columns="columns" label="Members" @row-click="row => opened = row" />
    </MCard>
    <span class="text-xs text-on-surface-variant">Opened: {{ opened?.name ?? 'nothing yet' }}</span>
  </div>
</template>
