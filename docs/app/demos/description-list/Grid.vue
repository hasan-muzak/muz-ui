<script setup lang="ts">
const items = [
  { label: 'Plan', value: 'Business' },
  { label: 'Seats', value: '24 of 30' },
  { label: 'Renews on', value: '1 March 2027' },
  { label: 'Owner', value: 'Grace Hopper' },
  { label: 'Region', value: 'Europe (Frankfurt)' },
  { label: 'Created', value: '12 May 2024' },
  {
    key: 'key',
    label: 'API key',
    value: 'sk_live_51Hx9Q2eZvKYlo2C4kQ',
    mono: true,
    copy: true,
    span: 'full' as const,
  },
]
</script>

<template>
  <MDescriptionList :items="items" orientation="vertical" :columns="3" class="w-full" />
</template>
