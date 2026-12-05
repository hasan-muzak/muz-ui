<script setup lang="ts">
import { ref } from 'vue'
import { members } from './members'

const rows = members(48)
const page = ref(1)
const pageSize = ref(5)
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'country', label: 'Country' },
  { key: 'requests', label: 'Requests' },
]
</script>

<template>
  <MCard title="Members" flush class="w-full">
    <MTable v-model:page="page" v-model:page-size="pageSize" :rows="rows" :columns="columns" :page-sizes="[5, 10, 25]" sortable label="Members" />
  </MCard>
</template>
