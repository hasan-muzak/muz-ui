<script setup lang="ts">
import { ref } from 'vue'
import { members } from './members'

const rows = members(6, 9)
const order = ref<string[]>()
const widths = ref<Record<string, number>>({})
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'country', label: 'Country' },
  { key: 'requests', label: 'Requests' },
]
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MCard title="Members" flush>
      <MTable v-model:order="order" v-model:widths="widths" :rows="rows" :columns="columns" reorderable resizable sortable label="Members" />
    </MCard>
    <code class="text-xs">order: {{ order ?? 'as given' }} · widths: {{ widths }}</code>
  </div>
</template>
