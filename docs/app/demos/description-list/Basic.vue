<script setup lang="ts">
const items = [
  {
    key: 'id',
    label: 'Invoice ID',
    value: 'in_1Pq8Xb2eZvKYlo2C',
    mono: true,
    copy: true,
  },
  { key: 'status', label: 'Status', value: 'Paid' },
  { label: 'Customer', value: 'Acme Corporation' },
  { label: 'Amount', value: '$1,280.00' },
  { label: 'Paid on', value: '3 December 2026' },
  { label: 'Reference', value: null },
]
</script>

<template>
  <MCard title="Invoice" class="w-full max-w-lg">
    <MDescriptionList :items="items" divided>
      <template #value-status="{ item }">
        <MBadge :label="String(item.value)" color="success" />
      </template>
    </MDescriptionList>
  </MCard>
</template>
