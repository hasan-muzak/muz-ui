<script setup lang="ts">
import { members } from './members'

const rows = members(6)
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'requests', label: 'Requests' },
]
</script>

<template>
  <MCard title="Members" flush class="w-full">
    <!-- `rowCheckbox*` reaches the checkbox of every row, `headerCheckbox*` the one that selects them all. -->
    <MTable
      :rows="rows"
      :columns="columns"
      :page-size="3"
      selectable
      searchable
      sortable
      label="Members"
      :ui="{
        th: 'text-[0.6875rem] font-medium tracking-wide uppercase',
        value: 'font-medium',
        rowCheckboxControl: 'rounded-pill',
        searchContainer: 'rounded-pill',
        paginationInfo: 'text-primary',
      }"
    />
  </MCard>
</template>
