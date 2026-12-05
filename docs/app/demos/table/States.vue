<script setup lang="ts">
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'requests', label: 'Requests', align: 'end' as const },
]
</script>

<template>
  <div class="grid w-full gap-4 md:grid-cols-2">
    <MCard title="Loading" flush>
      <MTable :rows="null" :columns="columns" loading :page-size="4" label="Members" />
    </MCard>
    <MCard title="Empty" flush>
      <MTable :rows="[]" :columns="columns" label="Members" empty-text="No members yet" />
    </MCard>
  </div>
</template>
