<script setup lang="ts">
import { members } from './members'

const rows = members(4, 2)
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'requests', label: 'Requests' },
]
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <MCard v-for="size in ['xs', 'sm', 'md', 'lg', 'xl'] as const" :key="size" :title="size" flush :size="size">
      <MTable :rows="rows" :columns="columns" striped label="Members" />
    </MCard>
  </div>
</template>
