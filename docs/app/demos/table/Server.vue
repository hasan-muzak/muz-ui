<script setup lang="ts">
import type { TableSort } from '@badelellc/ui'
import type { Member } from './members'
import { onMounted, ref, watch } from 'vue'
import { members } from './members'

// Stands in for an API: it sorts and pages on the "server" and takes a while.
const everyone = members(1_234, 3)
async function fetchMembers(query: { page: number, pageSize: number, sort: TableSort[] }): Promise<{ rows: Member[], total: number }> {
  await new Promise(done => setTimeout(done, 600))
  const [by] = query.sort
  const sorted = by
    ? [...everyone].sort((a, b) => (a[by.key as keyof Member] > b[by.key as keyof Member]
        ? 1
        : -1) * (by.direction === 'asc'
        ? 1
        : -1))
    : everyone
  const start = (query.page - 1) * query.pageSize
  return {
    rows: sorted.slice(start, start + query.pageSize),
    total: everyone.length,
  }
}

const rows = ref<Member[] | null>(null)
const total = ref(0)
const loading = ref(false)
const page = ref(1)
const pageSize = ref(10)
const sort = ref<TableSort[]>([
  { key: 'requests', direction: 'desc' },
])

async function load(): Promise<void> {
  loading.value = true
  const result = await fetchMembers({ page: page.value, pageSize: pageSize.value, sort: sort.value })
  rows.value = result.rows
  total.value = result.total
  loading.value = false
}
onMounted(load)
watch([page, pageSize, sort], load)

const columns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email' },
  { key: 'requests', label: 'Requests', sortable: true },
  { key: 'joined', label: 'Joined', sortable: true },
]
</script>

<template>
  <MCard title="Members" flush class="w-full">
    <MTable
      v-model:page="page"
      v-model:page-size="pageSize"
      v-model:sort="sort"
      server
      :total="total"
      :rows="rows"
      :columns="columns"
      :loading="loading"
      :page-sizes="[10, 25, 50]"
      must-sort
      label="Members"
    />
  </MCard>
</template>
